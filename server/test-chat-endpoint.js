// Simple local smoke test for the chatbot API endpoint.
// Run: node test-chat-endpoint.js

require('dotenv').config();

const http = require('http');

const port = Number(process.env.PORT || 5000);

const payload = JSON.stringify({
  prompt: 'Hello! What is EduManage and how can I help a high-risk student?',
});

const req = http.request(
  {
    hostname: 'localhost',
    port,
    path: '/api/teacher/chat',
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Content-Length': Buffer.byteLength(payload),
    },
  },
  (res) => {
    let data = '';
    res.setEncoding('utf8');
    res.on('data', (chunk) => (data += chunk));
    res.on('end', () => {
      console.log('Status:', res.statusCode);
      console.log('Body:', data);
    });
  }
);

req.on('error', (err) => {
  console.error('Request error:', err.message || err);
  process.exitCode = 1;
});

req.write(payload);
req.end();
