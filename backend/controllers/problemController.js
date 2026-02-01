const Problem = require("../models/Problem");
const suggest = require("../utils/suggestionEngine");

exports.addProblem = async (req, res) => {
  const suggestion = suggest(req.body.category);
  const problem = await Problem.create({
    title: req.body.title,
    category: req.body.category,
    suggestion,
    userId: req.user.id
  });
  res.json(problem);
};

exports.getProblems = async (req, res) => {
  const problems = await Problem.find({ userId: req.user.id });
  res.json(problems);
};
