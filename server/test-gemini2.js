// Enhanced test script for Gemini API - Updated for 2025/2026
// ⚠️ Using only currently available models in Google AI Studio
const { GoogleGenerativeAI } = require("@google/generative-ai");
require('dotenv').config();

async function testGemini() {
    console.log('\n=== Gemini API Test (2025/2026 Models) ===\n');
    console.log('API Key:', process.env.GEMINI_API_KEY ? `${process.env.GEMINI_API_KEY.substring(0, 15)}...` : 'Missing');
    
    if (!process.env.GEMINI_API_KEY) {
        console.log('❌ ERROR: GEMINI_API_KEY is not set in .env file');
        return;
    }
    
    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    
    console.log('\n📋 Testing currently available Gemini models (2025)...\n');
    
    // Updated model names for 2025/2026 - using -latest suffix for stability
    const models = [
        "gemini-1.5-flash-latest",
        "gemini-1.5-pro-latest",
        "gemini-1.5-flash-8b-latest",
        "gemini-1.5-flash",
        "gemini-1.5-pro",
    ];
    
    for (const modelName of models) {
        try {
            console.log(`🧪 Testing: ${modelName}`);
            const model = genAI.getGenerativeModel({ model: modelName });
            
            // Simple prompt for testing
            const result = await model.generateContent("Hello! Respond with just 'Hi'");
            const response = await result.response;
            const text = response.text();
            
            console.log(`✅ ✅ ✅ SUCCESS! Model "${modelName}" is WORKING!`);
            console.log(`   Response: ${text}`);
            console.log(`\n🎉 WORKING MODEL FOUND: "${modelName}"`);
            console.log(`   Update your aiController.js to use this model.\n`);
            
            // Test with a longer prompt to verify it really works
            console.log('🔍 Testing with longer prompt...');
            const result2 = await model.generateContent("Explain what AI is in one sentence.");
            const response2 = await result2.response;
            const text2 = response2.text();
            console.log(`   Extended test response: ${text2.substring(0, 100)}...\n`);
            
            return modelName;
        } catch (error) {
            const status = error.status || 'unknown';
            const message = error.message ? error.message.substring(0, 120) : 'Unknown error';
            
            if (status === 429) {
                console.log(`   ⚠️ Rate Limited (429) - API is working but quota exceeded`);
                console.log(`   This means the model EXISTS but you've hit the free tier limit.`);
                console.log(`   Wait 60 seconds and try again, or the model is working!\n`);
                return modelName; // Model exists!
            } else if (status === 404) {
                console.log(`   ❌ Not Found (404) - Model doesn't exist or API not enabled\n`);
            } else if (status === 403 || status === 401) {
                console.log(`   ❌ Authentication Failed (${status}) - Check API key\n`);
                break; // No point trying other models
            } else if (status === 400) {
                console.log(`   ⚠️ Bad Request (400) - Model exists but request format issue\n`);
            } else {
                console.log(`   ❌ Error (${status}): ${message}\n`);
            }
        }
    }
    
    console.log('\n❌ No working model found.\n');
    console.log('📋 Troubleshooting Steps:\n');
    console.log('1. Verify API Key is for "Google AI Studio" (not Vertex AI)');
    console.log('   Visit: https://aistudio.google.com/app/apikey\n');
    console.log('2. Check if "Generative Language API" is enabled:');
    console.log('   https://console.cloud.google.com/apis/library/generativelanguage.googleapis.com\n');
    console.log('3. If using OLD API key, create a NEW one in a NEW project');
    console.log('4. Make sure you select "Create API key in new project"\n');
    console.log('=== End Test ===\n');
}

testGemini().catch(error => {
    console.error('\n❌ Fatal Error:', error.message);
    console.log('\n💡 This usually means SDK installation issue or network problem.');
});
