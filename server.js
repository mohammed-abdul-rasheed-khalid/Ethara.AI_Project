const express = require("express");
const sqlite3 = require("sqlite3").verbose();
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");
const path = require("path");

const app = express();
app.use(express.json());

// serve frontend
app.use(express.static(__dirname));

const SECRET = "mysecret";

// DB
const db = new sqlite3.Database("data.db");

db.serialize(() => {
  db.run("CREATE TABLE IF NOT EXISTS users (id INTEGER PRIMARY KEY, name TEXT, email TEXT, password TEXT, role TEXT)");
  db.run("CREATE TABLE IF NOT EXISTS projects (id INTEGER PRIMARY KEY, name TEXT, createdBy INTEGER)");
  db.run("CREATE TABLE IF NOT EXISTS members (id INTEGER PRIMARY KEY, userId INTEGER, projectId INTEGER)");
  db.run("CREATE TABLE IF NOT EXISTS tasks (id INTEGER PRIMARY KEY, title TEXT, description TEXT, dueDate TEXT, priority TEXT, status TEXT, assignedTo INTEGER, projectId INTEGER)");
});

// auth middleware
function checkAuth(req, res, next) {
  const token = req.headers.authorization;
  if (!token) return res.status(401).send("no token");

  try {
    const data = jwt.verify(token, SECRET);
    req.user = data;
    next();
  } catch {
    res.status(401).send("invalid token");
  }
}

// test
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

// signup
app.post("/signup", async (req, res) => {
  const { name, email, password, role } = req.body;

  if (!name || !email || !password || !role) {
    return res.status(400).send("Missing fields");
  }

  const hash = await bcrypt.hash(password, 8);

  db.run(
    "INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)",
    [name, email, hash, role],
    function (err) {
      if (err) return res.status(500).send("error creating user");
      res.send("user created");
    }
  );
});

// login
app.post("/login", (req, res) => {
  const { email, password } = req.body;

  db.get("SELECT * FROM users WHERE email = ?", [email], async (err, user) => {
    if (!user) return res.status(401).send("user not found");

    const ok = await bcrypt.compare(password, user.password);
    if (!ok) return res.status(401).send("wrong password");

    const token = jwt.sign(
      { id: user.id, role: user.role },
      SECRET
    );

    res.json({ token });
  });
});

// create project (admin only)
app.post("/projects", checkAuth, (req, res) => {
  if (req.user.role !== "ADMIN") {
    return res.send("only admin");
  }

  db.run(
    "INSERT INTO projects (name, createdBy) VALUES (?, ?)",
    [req.body.name, req.user.id],
    function () {
      res.json({ projectId: this.lastID });
    }
  );
});

// add member
app.post("/projects/add-member", checkAuth, (req, res) => {
  const { userId, projectId } = req.body;

  db.run(
    "INSERT INTO members (userId, projectId) VALUES (?, ?)",
    [userId, projectId],
    () => res.send("member added")
  );
});

// create task
app.post("/tasks", checkAuth, (req, res) => {
  const { title, description, dueDate, priority, assignedTo, projectId } = req.body;

  db.run(
    "INSERT INTO tasks (title, description, dueDate, priority, status, assignedTo, projectId) VALUES (?, ?, ?, ?, ?, ?, ?)",
    [title, description, dueDate, priority, "TODO", assignedTo, projectId],
    () => res.send("task created")
  );
});

// update task
app.put("/tasks/:id", checkAuth, (req, res) => {
  db.run(
    "UPDATE tasks SET status = ? WHERE id = ?",
    [req.body.status, req.params.id],
    () => res.send("updated")
  );
});

app.get("/my-tasks", checkAuth, (req, res) => {
  db.all(
    "SELECT * FROM tasks WHERE assignedTo = ?",
    [req.user.id],
    (err, rows) => {
      res.json(rows);
    }
  );
});

// dashboard
app.get("/dashboard", checkAuth, (req, res) => {
  db.all("SELECT * FROM tasks", [], (err, rows) => {
    const total = rows.length;
    const completed = rows.filter(r => r.status === "DONE").length;

    const today = new Date().toISOString();

    const overdue = rows.filter(
      r => r.dueDate < today && r.status !== "DONE"
    ).length;

    res.json({ total, completed, overdue });
  });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log("Server running on " + PORT);
});