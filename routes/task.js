const express = require("express");
const router = express.Router();

const Task = require("../models/Task");

// ➕ CREATE TASK
router.post("/create", async (req, res) => {
  try {
    const { title, description, projectId } = req.body;

    const task = new Task({ title, description, projectId });
    await task.save();

    res.json({ message: "Task created" });
  } catch (err) {
    res.json({ message: "Error creating task" });
  }
});

// 📥 GET TASKS BY PROJECT
router.get("/:projectId", async (req, res) => {
  try {
    const tasks = await Task.find({ projectId: req.params.projectId });
    res.json(tasks);
  } catch (err) {
    res.json([]);
  }
});

// 🔄 UPDATE STATUS
router.put("/:id", async (req, res) => {
  try {
    const { status } = req.body;

    await Task.findByIdAndUpdate(req.params.id, { status });

    res.json({ message: "Updated" });
  } catch (err) {
    res.json({ message: "Error updating" });
  }
});

module.exports = router;