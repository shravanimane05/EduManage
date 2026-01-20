const { GoogleGenAI } = require('@google/genai');
const Student = require('../models/Student');
const Query = require('../models/Query');

const responseCache = new Map();
let geminiCooldownUntilMs = 0;

function getCacheKey(prompt) {
    return String(prompt || '').trim().toLowerCase();
}

function getCachedResponse(prompt) {
    const ttlMs = Number(process.env.CHAT_CACHE_TTL_MS || 300_000); // 5 minutes
    const key = getCacheKey(prompt);
    const entry = responseCache.get(key);
    if (!entry) return null;
    if (Date.now() - entry.createdAt > ttlMs) {
        responseCache.delete(key);
        return null;
    }
    return entry;
}

function setCachedResponse(prompt, value) {
    const maxEntries = Number(process.env.CHAT_CACHE_MAX || 200);
    const key = getCacheKey(prompt);
    if (responseCache.size >= maxEntries && !responseCache.has(key)) {
        const oldestKey = responseCache.keys().next().value;
        responseCache.delete(oldestKey);
    }
    responseCache.set(key, { ...value, createdAt: Date.now() });
}

function parseGeminiError(err) {
    const message = err?.message || '';
    const jsonStart = message.indexOf('{');
    if (jsonStart === -1) return null;
    try {
        const parsed = JSON.parse(message.slice(jsonStart));
        const retryDelay = parsed?.error?.details?.find((d) => d['@type']?.includes('RetryInfo'))?.retryDelay;
        const match = typeof retryDelay === 'string' ? retryDelay.match(/(\d+)s/) : null;
        const retryAfterSeconds = match ? Number(match[1]) : null;
        return {
            code: parsed?.error?.code,
            status: parsed?.error?.status,
            retryAfterSeconds,
        };
    } catch {
        return null;
    }
}

function getGeminiClient() {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
        const err = new Error('GEMINI_API_KEY is not set');
        err.status = 500;
        throw err;
    }
    return new GoogleGenAI({ apiKey });
}

async function getDbStats() {
    const [studentCount, pendingQueries, highRiskStudents] = await Promise.all([
        Student.countDocuments(),
        Query.countDocuments({ status: { $in: ['Pending', 'pending'] } }),
        Student.countDocuments({ riskScore: { $gt: 70 } }),
    ]);
    return { studentCount, pendingQueries, highRiskStudents };
}

async function generateWithGemini(prompt, dbStats) {
    const now = Date.now();
    if (geminiCooldownUntilMs && now < geminiCooldownUntilMs) {
        const retryAfterSeconds = Math.max(1, Math.ceil((geminiCooldownUntilMs - now) / 1000));
        const err = new Error(`Gemini is cooling down. Retry after ${retryAfterSeconds}s.`);
        err.status = 429;
        err.retryAfterSeconds = retryAfterSeconds;
        throw err;
    }

    const ai = getGeminiClient();

    const system = [
        'You are EduManage, an assistant for a student performance management system.',
        'Be concise and practical. Ask at most one clarifying question when needed.',
        'Do not invent personal student data. You may only reference the provided aggregate counts.',
    ].join(' ');

    const snapshot = `Current stats: ${dbStats.studentCount} students, ${dbStats.highRiskStudents} high-risk, ${dbStats.pendingQueries} pending queries.`;

    const modelCandidates = [
        process.env.GEMINI_MODEL,
        'gemini-2.0-flash',
        'gemini-1.5-flash',
        'gemini-1.5-pro',
    ].filter(Boolean);

    let lastErr;
    for (const model of modelCandidates) {
        try {
            const result = await ai.models.generateContent({
                model,
                contents: [
                    {
                        role: 'user',
                        parts: [
                            {
                                text: `${system}\n${snapshot}\n\nUser: ${prompt}`,
                            },
                        ],
                    },
                ],
            });

            const text =
                result?.text ??
                result?.candidates?.[0]?.content?.parts?.map((p) => p.text).join('') ??
                '';

            if (!text || !text.trim()) {
                const err = new Error('Gemini returned an empty response');
                err.status = 502;
                throw err;
            }

            return { text, model };
        } catch (err) {
            lastErr = err;
            const status = err?.status ?? err?.code;
            if (status === 404) {
                continue;
            }

            if (status === 429) {
                const parsed = parseGeminiError(err);
                const retryAfterSeconds = parsed?.retryAfterSeconds || 30;
                geminiCooldownUntilMs = Date.now() + retryAfterSeconds * 1000;
                err.status = 429;
                err.retryAfterSeconds = retryAfterSeconds;
            }
            throw err;
        }
    }

    throw lastErr || new Error('No Gemini model succeeded');
}

exports.checkGeminiHealth = async (req, res) => {
    try {
        const stats = await getDbStats();

        res.json({
            status: 'healthy',
            geminiEnabled: Boolean(process.env.GEMINI_API_KEY),
            modelOverride: process.env.GEMINI_MODEL || null,
            currentStats: {
                students: stats.studentCount,
                pendingQueries: stats.pendingQueries,
                highRiskStudents: stats.highRiskStudents,
            },
        });
    } catch (error) {
        console.error("Health Check Error:", error.message);
        res.status(500).json({
            status: 'error',
            message: 'Health check failed',
            error: error?.message || String(error),
        });
    }
};

exports.getGeminiResponse = async (req, res) => {
    const { prompt } = req.body;
    
    // Input validation
    if (!prompt || prompt.trim() === '') {
        return res.status(400).json({ 
            message: 'Please provide a valid question or prompt.' 
        });
    }

    try {
        const cached = getCachedResponse(prompt);
        if (cached) {
            return res.json({
                text: cached.text,
                source: 'gemini-cache',
                model: cached.model,
                stats: cached.stats,
            });
        }

        const dbStats = await getDbStats();
        const { text, model } = await generateWithGemini(prompt, dbStats);

        setCachedResponse(prompt, { text, model, stats: dbStats });

        return res.json({
            text,
            source: 'gemini',
            model,
            stats: dbStats,
        });
        
    } catch (error) {
        console.error('Gemini Error:', error);
        const status = error?.status ?? 502;
        if (status === 429) {
            const retryAfterSeconds = error?.retryAfterSeconds || 30;
            res.set('Retry-After', String(retryAfterSeconds));
            return res.status(429).json({
                message: 'Gemini rate/quota limit reached. Please wait and retry.',
                retryAfterSeconds,
                error: error?.message || String(error),
            });
        }
        return res.status(status).json({
            message: 'Gemini chat failed',
            error: error?.message || String(error),
        });
    }
};