const http = require("http");

const server = http.createServer((req, res) => {
  res.writeHead(200, {
    "Content-Type": "text/plain; charset=utf-8",
    "X-Workshop": "FSD Workshop-I"
  });

  res.end("Hello World");
});

const PORT = process.env.PORT || 3000;

server.listen(PORT, () => {
  console.log(`HTTP server running at http://localhost:${PORT}`);
});
