// Direct API test bypassing the SDK
const https = require('https');
require('dotenv').config();

function testDirectAPI() {
    const apiKey = process.env.GEMINI_API_KEY;
    console.log('\n=== Direct Gemini API Test (Bypass SDK) ===\n');
    console.log('API Key:', apiKey ? `${apiKey.substring(0, 15)}...` : 'Missing');
    
    const models = [
        'gemini-1.5-flash',
        'gemini-1.5-pro',
        'gemini-pro'
    ];
    
    async function tryModel(modelName) {
        return new Promise((resolve, reject) => {
            const url = `https://generativelanguage.googleapis.com/v1/models/${modelName}:generateContent?key=${apiKey}`;
            
            const postData = JSON.stringify({
                contents: [{
                    parts: [{ text: "Say hello" }]
                }]
            });
            
            const urlObj = new URL(url);
            const options = {
                hostname: urlObj.hostname,
                path: urlObj.pathname + urlObj.search,
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Content-Length': Buffer.byteLength(postData)
                }
            };
            
            const req = https.request(options, (res) => {
                let data = '';
                res.on('data', chunk => data += chunk);
                res.on('end', () => {
                    if (res.statusCode === 200) {
                        resolve({ success: true, model: modelName, data: JSON.parse(data) });
                    } else {
                        resolve({ success: false, model: modelName, status: res.statusCode, data });
                    }
                });
            });
            
            req.on('error', (error) => {
                resolve({ success: false, model: modelName, error: error.message });
            });
            
            req.write(postData);
            req.end();
        });
    }
    
    async function testAll() {
        console.log('🔍 Testing direct API calls...\n');
        
        for (const model of models) {
            console.log(`Testing: ${model}`);
            const result = await tryModel(model);
            
            if (result.success) {
                console.log(`✅ ✅ ✅ SUCCESS with ${model}!`);
                console.log(`Response: ${JSON.stringify(result.data).substring(0, 100)}\n`);
                console.log(`\n🎉 WORKING MODEL: ${model}`);
                console.log(`This model works! The issue is with the SDK, not the API key.\n`);
                return model;
            } else {
                console.log(`❌ Failed (Status: ${result.status})`);
                if (result.status) {
                    console.log(`   Response: ${result.data.substring(0, 100)}\n`);
                }
            }
        }
        
        console.log('\n❌ All models failed. Issue might be with API key or project configuration.');
        console.log('\nNext steps:');
        console.log('1. Go to: https://aistudio.google.com/app/apikey');
        console.log('2. DELETE this API key');
        console.log('3. CREATE a completely NEW API key in a NEW project');
        console.log('4. Make sure it says "Gemini API" (not Vertex AI)');
    }
    
    testAll().catch(console.error);
}

testDirectAPI();
