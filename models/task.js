const mongoose = require("mongoose");

const taskSchema = new mongoose.Schema({
  title: String,
  description: String,
  status: {
    type: String,
    default: "todo" // todo | progress | done
  },
  projectId: String
});

module.exports = mongoose.model("Task", taskSchema);