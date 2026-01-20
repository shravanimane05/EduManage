// Minimal Gemini test using the newer official SDK (@google/genai)
// Run: node test-genai.js

require('dotenv').config();

async function main() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error('GEMINI_API_KEY missing in .env');
  }

  // Lazy-require so install errors are obvious
  const { GoogleGenAI } = require('@google/genai');

  const ai = new GoogleGenAI({ apiKey });

  // Try a couple of common stable models; stop on first success.
  const candidates = [
    'gemini-2.0-flash',
    'gemini-1.5-flash',
    'gemini-1.5-pro',
  ];

  for (const model of candidates) {
    try {
      console.log(`\nTesting model: ${model}`);
      const result = await ai.models.generateContent({
        model,
        contents: [{ role: 'user', parts: [{ text: 'Say hi in one word.' }] }],
      });

      // The SDK returns a structured response; print something human.
      const text = result?.text ?? result?.candidates?.[0]?.content?.parts?.map(p => p.text).join('') ?? '';
      console.log('SUCCESS');
      console.log('Text:', text);
      return;
    } catch (err) {
      const status = err?.status ?? err?.code;
      console.log(`FAILED (${status ?? 'unknown'}): ${err?.message ?? String(err)}`);
    }
  }

  console.log('\nNo candidate model succeeded.');
}

main().catch((e) => {
  console.error('Fatal:', e?.message ?? e);
  process.exitCode = 1;
});
