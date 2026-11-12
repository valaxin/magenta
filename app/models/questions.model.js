
import { Schema, model } from 'mongoose'

const QuestionSchema = new Schema({
  type: {
    type: String,
    required: true
  },
  difficulty: {
    type: String,
    required: true
  },
  category: {
    type: String,
    required: true
  },
  question: {
    type: String,
    required: true
  },
  correct_answer: {
    type: String,
    required: true
  },
  incorrect_answers: {
    type: [String],
    required: true
  }
})

const Question = model('Question', QuestionSchema)

export default Question
