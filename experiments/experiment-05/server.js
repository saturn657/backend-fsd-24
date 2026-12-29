const http = require("http");

let students = [
  { id: 1, name: "Aarav", course: "CSE" },
  { id: 2, name: "Diya", course: "IT" }
];

function sendJson(res, statusCode, data) {
  res.writeHead(statusCode, { "Content-Type": "application/json" });
  res.end(JSON.stringify(data));
}

const server = http.createServer((req, res) => {
  const url = new URL(req.url, "http://localhost");
  const id = Number(url.pathname.split("/")[2]);

  if (url.pathname === "/students" && req.method === "GET") {
    return sendJson(res, 200, students);
  }

  if (url.pathname === "/students" && req.method === "POST") {
    let body = "";
    req.on("data", (chunk) => body += chunk);
    req.on("end", () => {
      try {
        const data = JSON.parse(body);
        if (!data.name || !data.course) {
          return sendJson(res, 400, { message: "name and course are required" });
        }
        const student = {
          id: students.length ? Math.max(...students.map((s) => s.id)) + 1 : 1,
          name: data.name,
          course: data.course
        };
        students.push(student);
        sendJson(res, 201, student);
      } catch {
        sendJson(res, 400, { message: "Invalid JSON body" });
      }
    });
    return;
  }

  if (url.pathname.startsWith("/students/") && req.method === "PUT") {
    let body = "";
    req.on("data", (chunk) => body += chunk);
    req.on("end", () => {
      try {
        const data = JSON.parse(body);
        const student = students.find((item) => item.id === id);
        if (!student) return sendJson(res, 404, { message: "Student not found" });
        if (data.name) student.name = data.name;
        if (data.course) student.course = data.course;
        sendJson(res, 200, student);
      } catch {
        sendJson(res, 400, { message: "Invalid JSON body" });
      }
    });
    return;
  }

  if (url.pathname.startsWith("/students/") && req.method === "DELETE") {
    const oldLength = students.length;
    students = students.filter((student) => student.id !== id);
    if (students.length === oldLength) {
      return sendJson(res, 404, { message: "Student not found" });
    }
    return sendJson(res, 200, { message: "Student deleted" });
  }

  sendJson(res, 404, { message: "Route not found" });
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));
