// Test v1beta endpoint directly
const https = require('https');
require('dotenv').config();

async function testV1Beta() {
    const apiKey = process.env.GEMINI_API_KEY;
    console.log('\n=== Testing v1beta API (SDK Default) ===\n');
    
    const model = 'gemini-1.5-flash';
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`;
    
    return new Promise((resolve) => {
        const postData = JSON.stringify({
            contents: [{
                parts: [{ text: "Hello" }]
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
                console.log(`Status: ${res.statusCode}`);
                console.log(`Response: ${data.substring(0, 200)}\n`);
                
                if (res.statusCode === 200) {
                    console.log('✅ v1beta API WORKS!');
                    console.log('\n🔧 SOLUTION: The SDK should work. Let me check package version...\n');
                } else if (res.statusCode === 400) {
                    console.log('⚠️ API Key works but request format might be wrong');
                    console.log('Let me try a simpler request...\n');
                    testSimpler();
                } else if (res.statusCode === 403 || res.statusCode === 401) {
                    console.log('❌ API Key is INVALID or RESTRICTED');
                    console.log('\n🔥 FINAL SOLUTION:');
                    console.log('Your API key does NOT have access to Gemini API.');
                    console.log('\nDo this:');
                    console.log('1. Go to: https://makersuite.google.com/app/apikey');
                    console.log('2. Click "+ Create API key"');
                    console.log('3. Select "Create API key in new project"');
                    console.log('4. Copy the new key and update .env file\n');
                } else {
                    console.log('❌ API endpoint not accessible\n');
                    console.log('🔥 FINAL SOLUTION - Create fresh API key:');
                    console.log('Visit: https://makersuite.google.com/app/apikey\n');
                }
            });
        });
        
        req.on('error', (error) => {
            console.log('Error:', error.message);
        });
        
        req.write(postData);
        req.end();
    });
}

async function testSimpler() {
    // Try with simpler structure
    const apiKey = process.env.GEMINI_API_KEY;
    const model = 'gemini-pro';
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`;
    
    const postData = JSON.stringify({
        contents: [{
            parts: [{ text: "Hi" }]
        }]
    });
    
    const urlObj = new URL(url);
    const options = {
        hostname: urlObj.hostname,
        path: urlObj.pathname + urlObj.search,
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        }
    };
    
    const req = https.request(options, (res) => {
        let data = '';
        res.on('data', chunk => data += chunk);
        res.on('end', () => {
            console.log(`Simpler test - Status: ${res.statusCode}`);
            if (res.statusCode === 200) {
                console.log('✅ ✅ ✅ SUCCESS! gemini-pro works!\n');
            } else {
                console.log(`Response: ${data}\n`);
            }
        });
    });
    
    req.write(postData);
    req.end();
}

testV1Beta();
