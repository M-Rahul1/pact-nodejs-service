const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(bodyParser.json());

// Bearer token authentication middleware
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers["authorization"];
  const token = authHeader && authHeader.split(" ")[1];

  if (!token) {
    return res
      .status(401)
      .json({ error: "Unauthorized", message: "Token required" });
  }

  if (token !== "valid-token-123") {
    return res
      .status(403)
      .json({ error: "Forbidden", message: "Invalid token" });
  }

  next();
};

// In-memory user database
const users = [
  { id: 1, name: "John Doe", email: "john@example.com", role: "admin" },
  { id: 2, name: "Jane Smith", email: "jane@example.com", role: "user" },
];

// GET all users
app.get("/api/users", authenticateToken, (req, res) => {
  res.status(200).json({
    users: users,
    count: users.length,
  });
});

// GET user by ID
app.get("/api/users/:id", authenticateToken, (req, res) => {
  const userId = parseInt(req.params.id);
  const user = users.find((u) => u.id === userId);

  if (!user) {
    return res.status(404).json({
      error: "User not found",
      message: `User with id ${userId} does not exist`,
    });
  }

  res.status(200).json(user);
});

// POST create new user
app.post("/api/users", authenticateToken, (req, res) => {
  const { name, email, role } = req.body;

  if (!name || !email) {
    return res.status(400).json({
      error: "Bad Request",
      message: "Name and email are required",
    });
  }

  const newUser = {
    id: users.length + 1,
    name,
    email,
    role: role || "user",
  };

  users.push(newUser);
  res.status(201).json(newUser);
});

// Health check endpoint
app.get("/health", (req, res) => {
  res.status(200).json({ status: "UP" });
});

const server = app.listen(PORT, () => {
  console.log(`Provider service running on http://localhost:${PORT}`);
});

module.exports = { app, server };
