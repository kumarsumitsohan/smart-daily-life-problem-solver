const mongoose = require("mongoose");

const problemSchema = new mongoose.Schema({
  userId: String,
  title: String,
  category: String,
  suggestion: String
});

module.exports = mongoose.model("Problem", problemSchema);
