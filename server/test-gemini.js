// Test script to list available Gemini models
const { GoogleGenerativeAI } = require("@google/generative-ai");
require('dotenv').config();

async function testGemini() {
    console.log('\n=== Gemini API Diagnostics ===\n');
    console.log('API Key:', process.env.GEMINI_API_KEY ? `${process.env.GEMINI_API_KEY.substring(0, 10)}...` : 'Missing');
    
    if (!process.env.GEMINI_API_KEY) {
        console.log('❌ ERROR: GEMINI_API_KEY is not set in .env file');
        return;
    }
    
    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    
    // Try to list available models
    console.log('\n📋 Attempting to list available models...\n');
    try {
        const { GoogleGenerativeAI } = require("@google/generative-ai");
        const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
        
        // Try a simple API call to check if key is valid
        const model = genAI.getGenerativeModel({ model: "gemini-1.5-pro-latest" });
        const result = await model.generateContent("test");
        console.log('✅ API Key is valid!');
    } catch (error) {
        if (error.status === 400) {
            console.log('⚠️ API Key format is valid but model name might be wrong');
        } else if (error.status === 401 || error.status === 403) {
            console.log('❌ API Key is INVALID or EXPIRED');
            console.log('   Please generate a new key at: https://aistudio.google.com/app/apikey');
        } else if (error.status === 404) {
            console.log('⚠️ Model not found. Your API key might be for a different API version.');
            console.log('   The key appears valid but models are not accessible.');
            console.log('\n💡 SOLUTION:');
            console.log('   1. Go to: https://aistudio.google.com/app/apikey');
            console.log('   2. Delete the old API key');
            console.log('   3. Create a NEW API key');
            console.log('   4. Update the GEMINI_API_KEY in your .env file');
        } else {
            console.log(`❌ Error: ${error.message}`);
        }
    }
    
    console.log('\n=== End Diagnostics ===\n');
}

testGemini().catch(console.error);
