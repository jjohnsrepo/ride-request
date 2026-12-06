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

app.use(cors({
  origin: process.env.FRONTEND_ORIGIN ?? "http://localhost:5173",
  credentials: true,
}));
app.use(express.json());
app.use(cookieParser());

app.get("/", (req, res) => {
  return res.status(200).json({message: "success"})
} )

app.post("/api/register", async (req, res) => {
  const { username, email, password } = req.body ?? {};
  if (
      typeof username !== "string" || username.trim() === "" ||
      typeof email !== "string" || email.trim() === "" ||
      typeof password !== "string" || password.length < 8)
  {
    return res.status(400).json({ error: "Username, email, and 8+ character password required" });
  }
  const cleanUsername = username.trim();
  const cleanEmail = email.trim().toLowerCase();
  if (await User.findOne({ where: { username: cleanUsername } })) {
    return res.status(409).json({ error: "That username is taken" });
  }
  if (await User.findOne({ where: { email: cleanEmail } })) {
    return res.status(409).json({ error: "That email is taken" });
  }
  const passwordHash = await bcrypt.hash(password, 10);
  const user = await User.create({ username: cleanUsername, email: cleanEmail, passwordHash });
  res.status(201).json({ id: user.id, username: user.username, email: user.email});
});

app.post("/api/login", async (req, res) => {
  const { email, password } = req.body ?? {};
  if (
    typeof email !== "string" || email.trim() === "" ||
    typeof password !== "string"
  ) {
    return res.status(400).json({ error: "Email and password required" });
  }
  const user = await User.findOne({ where: { email: email.trim().toLowerCase() } });
  if (!user || !(await bcrypt.compare(password, user.passwordHash))) {
    return res.status(401).json({ error: "Wrong email or password" });
  }
  const token = jwt.sign(
    { id: user.id, username: user.username, email: user.email },
    process.env.JWT_SECRET,
    { expiresIn: "1h" },
  );
  res.cookie("token", token, { httpOnly: true, sameSite: "lax", maxAge: 60 * 60 * 1000 });
  res.json({ id: user.id, username: user.username, email: user.email });

});

app.post("/api/logout", async (req, res) => {
  res.clearCookie("token");
  res.json({ message: "Logged out" });
})

//Loading Posts
app.get("/api/posts", async (req, res) => {
  res.json(
    await Post.findAll({
      include: [{ model: User, as: "user", attributes: ["id", "username"] }],
      order: [["createdAt", "DESC"]],
    }),
  );
});

app.get("/api/posts/:id/comments", async (req, res) => {
  res.json(
    await Comment.findAll({
      where: { postId: req.params.id },
      include: [{ model: User, as: "user", attributes: ["id", "username"] }],
      order: [["createdAt", "ASC"]],
    }),
  );
});

//Updating Status of Posts
app.put("/api/posts/:id/status", requireAuth, async (req, res) => {
  const postId = Number(req.params.id);
  if (!Number.isInteger(postId) || postId < 1) {
    return res.status(400).json({ error: "Invalid post ID" });
  }

  const { status } = req.body ?? {};
  if (typeof status !== "boolean") {
    return res.status(400).json({ error: "Status must be true or false" });
  }

  const post = await Post.findByPk(postId);
  if (!post) {
    return res.status(404).json({ error: "Post not found" });
  }
  if (post.userId !== req.user.id) {
    return res.status(403).json({ error: "Not authorized to update the status of this post" });
  }

  post.status = status;
  await post.save();
  res.json(post);
});

//Creating Posts and Comments
app.post("/api/posts/create", requireAuth, async (req, res) => {
  const { start_location, end_location, body } = req.body ?? {};
  if ([start_location, end_location, body].some((value) => typeof value !== "string" || value.trim() === "")) {
    return res.status(400).json({ error: "Start location, end location, and body are required" });
  }

  const post = await Post.create({
    start_location,
    end_location,
    body,
    userId: req.user.id
  });
  res.status(201).json(post);
});

app.post("/api/posts/:id/comments", requireAuth, async (req, res) => {
  const { body } = req.body ?? {};
  if (typeof body !== "string" || body.trim() === "") {
    return res.status(400).json({ error: "Comment body is required" });
  }

  const comment = await Comment.create({
    body,
    postId: req.params.id,
    userId: req.user.id
  });
  res.status(201).json(comment);
});

//Deleting Posts and Comments
app.delete("/api/posts/:id", requireAuth, async (req, res) => {
  const post = await Post.findByPk(req.params.id);
  if (!post) {
    return res.status(404).json({ error: "Post not found" });
  }
  if (post.userId !== req.user.id) {
    return res.status(403).json({ error: "Not authorized to delete this post" });
  }
  await post.destroy();
  res.status(204).end();
});

app.delete("/api/posts/:postId/comments/:commentId", requireAuth, async (req, res) => {
  const comment = await Comment.findByPk(req.params.commentId);
  if (!comment) {
    return res.status(404).json({ error: "Comment not found" });
  }
  if (String(comment.postId) !== req.params.postId) {
    return res.status(404).json({ error: "Comment not found with this post" });
  }
  if (comment.userId !== req.user.id) {
    return res.status(403).json({ error: "Not authorized to delete this comment" });
  }
  await comment.destroy();
  res.status(204).end();
});

// Health Checks
app.get("/api/me", requireAuth, (req, res) => {
  res.json({ id: req.user.id, username: req.user.username });
});

app.listen(3000, (err) => {
  if (err) {
    console.log("Could not start:", err.message);
    return;
  }
});
