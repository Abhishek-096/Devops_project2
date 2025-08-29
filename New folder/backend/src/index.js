import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import { Todo } from "./models/Todo.js";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

app.get("/health", (_req, res) => {
  res.json({ status: "ok", service: "backend", time: new Date().toISOString() });
});

app.get("/api/todos", async (_req, res) => {
  const todos = await Todo.find().lean();
  res.json(todos);
});

app.post("/api/todos", async (req, res) => {
  const created = await Todo.create({ title: req.body.title || "Untitled", done: !!req.body.done });
  res.status(201).json(created);
});

app.put("/api/todos/:id", async (req, res) => {
  const updated = await Todo.findByIdAndUpdate(
    req.params.id,
    { $set: { title: req.body.title, done: req.body.done } },
    { new: true }
  );
  res.json(updated);
});

app.delete("/api/todos/:id", async (req, res) => {
  await Todo.findByIdAndDelete(req.params.id);
  res.status(204).end();
});

const port = process.env.PORT || 4000;
const mongoUri = process.env.MONGODB_URI || "mongodb://localhost:27017/merndb";

mongoose
  .connect(mongoUri)
  .then(() => {
    console.log("Connected to MongoDB");
    app.listen(port, () => console.log(`API listening on ${port}`));
  })
  .catch((err) => {
    console.error("Mongo connection error", err);
    process.exit(1);
  });
