// backend/routes/questionRoutes.js
import express from "express";
import {addQuestion, getQuizQuestions} from "../controllers/questionController.js";

const router = express.Router();

// Add question to quiz
router.post("/:quizId", addQuestion);

// Get all questions for quiz (no answers)
router.get("/:quizId", getQuizQuestions);

export default router;
