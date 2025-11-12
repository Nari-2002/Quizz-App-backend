const mongoose = require("mongoose");

const QuestionSchema = new mongoose.Schema({
  category: String,
  correctAnswer: String,
  incorrectAnswers: [String],
  question: {
    text: String
  },
  tags: [String],
  type: String,
  difficulty: String,
  regions: [String],
  isNiche: Boolean
});

module.exports = mongoose.model("Question", QuestionSchema);
