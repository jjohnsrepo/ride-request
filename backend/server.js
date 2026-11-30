import express from "express";
import { sequelize, User, Post, Comment} from "./db.js";
import cors from "cors";
import "dotenv/config";
import cookieParser from "cookie-parser";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { requireAuth } from "./auth.js";

const app = express();

await sequelize.sync();

app.use(cors({ origin: "", credentials: true }));
app.use(express.json());
app.use(cookieParser());

// Login page routes
app.post("/api/register", async (req, res) => {
  const { username, password } = req.body ?? {};
  if (typeof username !== "string" || username.trim() === "" || typeof password !== "string" || password.length < 8) {
    return res.status(400).json({ error: "Username and 8+ character password required" });
  }
  if (await User.findOne({ where: { username } })) {
    return res.status(409).json({ error: "That username is taken" });
  }
  const passwordHash = await bcrypt.hash(password, 10);
  const user = await User.create({ username, passwordHash });
  res.status(201).json({ id: user.id, username: user.username });
});

app.post("/api/login", async (req, res) => {
  const { username, password } = req.body ?? {};
  if (typeof username !== "string" || typeof password !== "string") {
    return res.status(400).json({ error: "Username and password required" });
  }
  const user = await User.findOne({ where: { username } });
  if (!user || !(await bcrypt.compare(password, user.passwordHash))) {
    return res.status(401).json({ error: "Wrong username or password" });
  }
  const token = jwt.sign({ id: user.id, username: user.username }, process.env.JWT_SECRET, { expiresIn: "1h" });
  res.cookie("token", token, { httpOnly: true, sameSite: "lax", maxAge: 60 * 60 * 1000 });
  res.json({ id: user.id, username: user.username });

});

app.post("/api/logout", async (req, res) => {
  res.clearCookie("token");
  res.json({ message: "Logged out" });
})

//Loading Posts
app.get("/api/posts", async (req, res) => {
  res.json(await Post.findAll());
});

app.get("/api/posts/:id", async (req, res) => {

})

// Health Checks
app.get("/api/me", requireAuth, (req, res) => {
  res.json({ id: req.user.id, username: req.user.username });
});

app.listen(3000, (err) => {
  if (err) {
    console.log("Could not start:", err.message);
    return;
  }
  console.log("Library API running at http://-ahhh_almost_almost-/api/posts");
});
