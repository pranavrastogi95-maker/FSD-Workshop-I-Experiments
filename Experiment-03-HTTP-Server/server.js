const http = require("node:http");

const PORT = Number(process.env.PORT) || 3000;

/**
 * Sends a plain-text HTTP 200 response with custom workshop headers.
 */
function handleHttpRequest(req, res) {
  res.writeHead(200, {
    "Content-Type": "text/plain; charset=utf-8",
    "X-Workshop": "FSD-Workshop-I",
    "X-Experiment": "03-HTTP-Server"
  });
  res.end("Hello World");
}

const server = http.createServer(handleHttpRequest);

server.on("error", (err) => {
  console.error("HTTP server error:", err.message);
  process.exit(1);
});

server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
