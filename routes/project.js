const express = require("express");
const router = express.Router();

const Project = require("../models/Project");

// ➕ CREATE PROJECT
router.post("/create", async (req, res) => {
  try {
    const { name, createdBy } = req.body;

    const project = new Project({ name, createdBy });
    await project.save();

    res.json({ message: "Project created" });
  } catch (err) {
    res.json({ message: "Error creating project" });
  }
});

// 📥 GET PROJECTS (by user)
router.get("/:user", async (req, res) => {
  try {
    const projects = await Project.find({ createdBy: req.params.user });
    res.json(projects);
  } catch (err) {
    res.json([]);
  }
});

module.exports = router;