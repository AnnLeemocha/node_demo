const http = require('node:http');

const PORT = 3000;

const server = http.createServer((req, res) => {
  res.statusCode = 200; // 回傳 HTTP 狀態碼
  res.setHeader("Content-Type", "text/plain"); // 設定回應類型
  if (IS_DEV_MODE) {
    res.end("Hello World (dev mode)\n"); // 寫出回應
  } else {
    res.end("Hello World\n"); // 寫出回應
  }
});


server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}/`);
});
