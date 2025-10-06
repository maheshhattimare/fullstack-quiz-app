// backend/models/Quiz.js
import mongoose from "mongoose";

const quizSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [
            true, "Quiz title is required"
        ],
        trim: true,
        minlength: [3, "Title must be at least 3 characters"]
    },
    description: {
        type: String,
        trim: true,
        default: ""
    }
}, {timestamps: true});

// index for faster find/list operations
quizSchema.index({title: 1});

const Quiz = mongoose.model("Quiz", quizSchema);
export default Quiz;
