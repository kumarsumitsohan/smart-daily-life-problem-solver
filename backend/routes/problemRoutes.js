const router = require("express").Router();
const auth = require("../middleware/authMiddleware");
const { addProblem, getProblems } = require("../controllers/problemController");

router.post("/", auth, addProblem);
router.get("/", auth, getProblems);

module.exports = router;
