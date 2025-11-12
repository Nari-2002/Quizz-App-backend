const express = require("express");
const router = express.Router();
const QModel = require("../models/questions.model");
const EModel = require("../models/exams.model");
const verifyToken = require("../middleware/auth.middleware"); // ✅ Correct import

// ✅ Protected route example
router.get("/categories", verifyToken, async (req, res) => {
  try {
    const categories = await QModel.find().distinct("category");
    res.json(categories);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

router.get("/questions",verifyToken, async (req, res) => {
  try {
    const filter = req.query.category ? { category: req.query.category } : {};
    const questions = await QModel.find(filter);

    const formatted = questions.map((q) => {
      const options = [...q.incorrectAnswers, q.correctAnswer].sort(
        () => Math.random() - 0.5
      );

      return {
        id: q._id,
        text: q.question.text,
        options,
        category: req.query.category,
        selectedOption: "",
      };
    });

    res.json(formatted);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

router.post("/evaluate",verifyToken, async (req, res) => {
  try {
    const ids = req.body.answers.map((q) => q.id);
    const user = req.body.user;

    const answerKey = await QModel.find({ _id: { $in: ids } });

    const answerSheet = answerKey.map((q) => {
      return req.body.answers.find((que) => {
        if (que.id === q._id.toString()) {
          que.correctAnswer = q.correctAnswer;
          return true;
        }
      });
    });

    let score = 0;
    let total = 0;

    for (let i = 0; i < answerSheet.length; i++) {
      if (answerSheet[i].selectedOption === answerSheet[i].correctAnswer) {
        score++;
      }
      total++;
    }

    const exam = new EModel({
      username: user,
      time: Date.now(),
      answers: answerSheet,
      category: req.body.category,
      score,
      total,
    });

    await exam.save();

    res.json({ message: "Evaluation successful", score, total });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

module.exports = router;
