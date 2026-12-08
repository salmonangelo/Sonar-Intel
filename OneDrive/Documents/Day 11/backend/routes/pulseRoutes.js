import express from "express";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

const router = express.Router();
const users = new Map();

const JWT_SECRET = process.env.JWT_SECRET || "pulseworks-test-secret";

export const resetPulseData = () => {
  users.clear();
};

router.post("/register", async (req, res) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({ message: "Name, email and password are required" });
  }

  if (password.length < 6) {
    return res.status(400).json({ message: "Password must be at least 6 characters" });
  }

  const normalizedEmail = email.toLowerCase();
  if (users.has(normalizedEmail)) {
    return res.status(409).json({ message: "User already exists" });
  }

  const passwordHash = await bcrypt.hash(password, 10);
  const user = { id: users.size + 1, name, email: normalizedEmail, passwordHash };
  users.set(normalizedEmail, user);

  return res.status(201).json({
    message: "Registration successful",
    user: { id: user.id, name: user.name, email: user.email }
  });
});

router.post("/login", async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: "Email and password are required" });
  }

  const user = users.get(email.toLowerCase());
  if (!user || !(await bcrypt.compare(password, user.passwordHash))) {
    return res.status(401).json({ message: "Invalid email or password" });
  }

  const token = jwt.sign(
    { id: user.id, email: user.email },
    JWT_SECRET,
    { expiresIn: "1h" }
  );

  return res.status(200).json({
    message: "Login successful",
    token
  });
});

function requireAuth(req, res, next) {
  const authorization = req.headers.authorization;
  if (!authorization || !authorization.startsWith("Bearer ")) {
    return res.status(401).json({ message: "Authorization token is required" });
  }

  try {
    req.user = jwt.verify(authorization.slice(7), JWT_SECRET);
    return next();
  } catch {
    return res.status(401).json({ message: "Invalid or expired token" });
  }
}

router.get("/dashboard", requireAuth, (req, res) => {
  const user = Array.from(users.values()).find(item => item.id === req.user.id);
  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  return res.status(200).json({
    message: "Welcome to the dashboard",
    user: { id: user.id, name: user.name, email: user.email },
    summary: {
      users: users.size,
      activeProjects: 3,
      completedTasks: 12
    }
  });
});

router.get("/analytics", requireAuth, (_req, res) => {
  return res.status(200).json({
    totalUsers: users.size,
    activeUsers: users.size,
    monthlyActivity: [
      { month: "January", value: 25 },
      { month: "February", value: 40 },
      { month: "March", value: 55 }
    ]
  });
});

export default router;
