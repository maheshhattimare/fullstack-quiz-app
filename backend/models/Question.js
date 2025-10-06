// backend/models/Question.js
import mongoose from "mongoose";

const questionSchema = new mongoose.Schema({
    quizId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Quiz",
        required: true,
        index: true
    },
    text: {
        type: String,
        required: [
            true, "Question text is required"
        ],
        trim: true,
        minlength: [5, "Question text must be at least 5 characters"]
    },
    options: {
        type: [String],
        validate: {
            validator: function (arr) { // For multiple/single choice, must have at least 2 options
                return arr.length >= 2;
            },
            message: "At least two options are required"
        }
    },
    correctOptionIndex: {
        type: Number,
        required: [
            true, "Correct option index is required"
        ],
        min: 0
    }
}, {timestamps: true});

const Question = mongoose.model("Question", questionSchema);
export default Question;
