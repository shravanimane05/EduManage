const { GoogleGenerativeAI } = require("@google/generative-ai");

exports.getGeminiResponse = async (req, res) => {
    const { prompt } = req.body;
    
    try {
        const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
        const model = genAI.getGenerativeModel({ model: "gemini-pro" });

        const result = await model.generateContent(prompt);
        const response = await result.response;
        const text = response.text();

        res.json({ text });
    } catch (error) {
        console.error("Gemini Error:", error);
        res.status(500).json({ message: "AI Assistant is temporarily unavailable." });
    }
};