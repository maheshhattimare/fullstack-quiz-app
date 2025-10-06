// backend/routes/quizRoutes.js
import express from "express";
import {
    createQuiz,
    listQuizzes,
    getQuizById,
    deleteQuiz,
    getQuizQuestions,
    submitQuizAnswers
} from "../controllers/quizController.js";

const router = express.Router();

router.post("/", createQuiz); // create quiz
router.get("/", listQuizzes); // list quizzes
router.get("/:id", getQuizById); // get one quiz
router.delete("/:id", deleteQuiz); // delete quiz (optional)

router.get("/:quizId/questions", getQuizQuestions);

router.post("/:quizId/submit", submitQuizAnswers);

export default router;
