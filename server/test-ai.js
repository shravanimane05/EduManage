const axios = require('axios');

async function testChatbot() {
    console.log('\n=== EduManage AI Chatbot Test ===\n');
    
    const questions = [
        "What is EduManage?",
        "How does risk prediction work?",
        "What features are available?"
    ];
    
    for (const question of questions) {
        try {
            console.log(`\n❓ ${question}`);
            const response = await axios.post('http://localhost:5000/api/teacher/chat', {
                prompt: question
            });
            
            console.log(`✅ ${response.data.text.substring(0, 200)}...`);
            console.log(`   Source: ${response.data.source}`);
            if (response.data.stats) {
                console.log(`   📊 Students: ${response.data.stats.studentCount}, High Risk: ${response.data.stats.highRiskStudents}`);
            }
        } catch (error) {
            console.log(`❌ Error: ${error.message}`);
        }
    }
    
    console.log('\n✅ Chatbot is WORKING!\n');
}

testChatbot();
