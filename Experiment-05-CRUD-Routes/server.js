const http = require("node:http");

const PORT = Number(process.env.PORT) || 3000;

const studentStore = [
  { id: 1, name: "Aarav", age: 20 }
];

function writeJson(res, statusCode, payload) {
  res.writeHead(statusCode, { "Content-Type": "application/json; charset=utf-8" });
  res.end(JSON.stringify(payload));
}

function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    req.on("data", (chunk) => chunks.push(chunk));
    req.on("end", () => {
      const raw = Buffer.concat(chunks).toString("utf8").trim();
      if (!raw) {
        return reject(new Error("Request body cannot be empty"));
      }
      try {
        resolve(JSON.parse(raw));
      } catch {
        reject(new Error("Malformed JSON payload"));
      }
    });
    req.on("error", reject);
  });
}

function validateStudentFields(body, requireAll) {
  const errors = [];
  const hasName = Object.prototype.hasOwnProperty.call(body, "name");
  const hasAge = Object.prototype.hasOwnProperty.call(body, "age");

  if (!requireAll && !hasName && !hasAge) {
    errors.push("At least one field (name or age) is required");
  }
  if (requireAll || hasName) {
    if (typeof body.name !== "string" || !body.name.trim()) {
      errors.push("Valid non-empty string 'name' is required");
    }
  }
  if (requireAll || hasAge) {
    if (typeof body.age !== "number" || !Number.isFinite(body.age) || body.age <= 0) {
      errors.push("Valid positive number 'age' is required");
    }
  }
  return errors;
}

function parseStudentId(pathname) {
  const match = pathname.match(/^\/students\/([^/]+)$/);
  if (!match) return { matched: false, id: null };
  const parsedId = Number(match[1]);
  return {
    matched: true,
    id: Number.isInteger(parsedId) && parsedId > 0 ? parsedId : null
  };
}

async function handleRequest(req, res) {
  const { pathname } = new URL(req.url, `http://${req.headers.host || "localhost"}`);

  if (pathname === "/students" && req.method === "GET") {
    return writeJson(res, 200, studentStore);
  }

  if (pathname === "/students" && req.method === "POST") {
    let payload;
    try {
      payload = await readJsonBody(req);
    } catch (err) {
      return writeJson(res, 400, { error: err.message });
    }

    const validationErrors = validateStudentFields(payload, true);
    if (validationErrors.length > 0) {
      return writeJson(res, 400, { error: validationErrors.join("; ") });
    }

    const createdStudent = {
      id: Date.now(),
      name: payload.name.trim(),
      age: payload.age
    };
    studentStore.push(createdStudent);
    return writeJson(res, 201, createdStudent);
  }

  const routeId = parseStudentId(pathname);
  if (routeId.matched && (req.method === "PUT" || req.method === "DELETE")) {
    if (routeId.id === null) {
      return writeJson(res, 400, { error: "Invalid student ID" });
    }

    const targetIndex = studentStore.findIndex((item) => item.id === routeId.id);
    if (targetIndex === -1) {
      return writeJson(res, 404, { error: "Student not found" });
    }

    if (req.method === "DELETE") {
      studentStore.splice(targetIndex, 1);
      return writeJson(res, 200, { message: "Student deleted" });
    }

    let payload;
    try {
      payload = await readJsonBody(req);
    } catch (err) {
      return writeJson(res, 400, { error: err.message });
    }

    const validationErrors = validateStudentFields(payload, false);
    if (validationErrors.length > 0) {
      return writeJson(res, 400, { error: validationErrors.join("; ") });
    }

    const existing = studentStore[targetIndex];
    if (payload.name !== undefined) existing.name = payload.name.trim();
    if (payload.age !== undefined) existing.age = payload.age;
    return writeJson(res, 200, existing);
  }

  return writeJson(res, 404, { error: "Route not found" });
}

const server = http.createServer(handleRequest);

server.listen(PORT, () => {
  console.log(`CRUD HTTP server listening on http://localhost:${PORT}`);
});
