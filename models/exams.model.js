const mongoose = require("mongoose");

const ExamSchema = new mongoose.Schema({
  username: {
    type: String,
    required: true
  },
  time: {
    type: Date,
  },
  answers: {
    type: Array,
    required: true
  },
  category: {
    type: String,
    required: true
  },
  score: {
    type: Number,
    required: true
  },
  total: {
    type: Number,
    required: true
  }


});

module.exports = mongoose.model("Exam", ExamSchema);
