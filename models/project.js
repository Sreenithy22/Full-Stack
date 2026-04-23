const mongoose = require("mongoose");

const projectSchema = new mongoose.Schema({
  name: String,
  createdBy: String,   // store user email or id
});

module.exports = mongoose.model("Project", projectSchema);