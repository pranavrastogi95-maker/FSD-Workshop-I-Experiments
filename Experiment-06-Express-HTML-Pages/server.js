import express from "express";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const app = express();
const PORT = Number(process.env.PORT) || 3000;

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PUBLIC_DIR = path.join(__dirname, "public");

const PAGE_ROUTES = {
  "/": "index.html",
  "/about": "about.html",
  "/contact": "contact.html"
};

/**
 * Reads an HTML file from the public directory and sends it as an HTML response.
 */
async function serveHtmlPage(fileName, res) {
  const fullPath = path.join(PUBLIC_DIR, fileName);
  try {
    const htmlContent = await readFile(fullPath, "utf8");
    res.status(200).type("text/html; charset=utf-8").send(htmlContent);
  } catch (err) {
    console.error(`Failed to read ${fileName}:`, err.message);
    res.status(500).type("text/plain").send("Internal Server Error");
  }
}

for (const [routePath, fileName] of Object.entries(PAGE_ROUTES)) {
  app.get(routePath, (req, res) => serveHtmlPage(fileName, res));
}

app.use((req, res) => {
  res.status(404).type("text/plain").send("Page not found");
});

app.listen(PORT, () => {
  console.log(`Express HTML server running at http://localhost:${PORT}`);
});
