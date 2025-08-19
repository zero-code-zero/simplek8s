// app.js
const http = require('http');

const hostname = '0.0.0.0';
const port = 8080;

const server = http.createServer((req, res) => {
  // 요청 로그
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url} - ${req.headers['user-agent'] || 'Unknown'}`);
  
  res.statusCode = 200;
  res.setHeader('Content-Type', 'text/plain; charset=utf-8');
  res.end('안녕하세요, Minikube에 오신 것을 환영합니다! V5');
  
  // 응답 로그
  console.log(`[${new Date().toISOString()}] Response sent - Status: ${res.statusCode}`);
});

server.listen(port, hostname, () => {
  console.log(`[${new Date().toISOString()}] Server started successfully`);
  console.log(`[${new Date().toISOString()}] Server running at http://${hostname}:${port}/`);
  console.log(`[${new Date().toISOString()}] Ready to accept connections`);
});

// 에러 핸들링
server.on('error', (err) => {
  console.error(`[${new Date().toISOString()}] Server error:`, err);
});

// 프로세스 종료 시 로그
process.on('SIGTERM', () => {
  console.log(`[${new Date().toISOString()}] SIGTERM received, shutting down gracefully`);
  server.close(() => {
    console.log(`[${new Date().toISOString()}] Server closed`);
    process.exit(0);
  });
});