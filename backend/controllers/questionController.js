// backend/controllers/questionController.js
import Question from "../models/Question.js";
import Quiz from "../models/Quiz.js";

/**
 * @route POST /api/questions/:quizId
 * @desc Add question to a quiz
 */
export const addQuestion = async (req, res, next) => {
    try {
        const {quizId} = req.params;
        const {text, options, correctOptionIndex} = req.body;

        if (!text || !Array.isArray(options) || options.length < 2) {
            return res.status(400).json({message: "Question text and at least 2 options are required."});
        }
        if (typeof correctOptionIndex !== "number" || correctOptionIndex < 0 || correctOptionIndex >= options.length) {
            return res.status(400).json({message: "Invalid correct option index."});
        }

        const quizExists = await Quiz.findById(quizId);
        if (! quizExists) 
            return res.status(404).json({message: "Quiz not found."});
        

        const question = await Question.create({quizId, text, options, correctOptionIndex});

        res.status(201).json(question);
    } catch (err) {
        next(err);
    }
};

/**
 * @route GET /api/questions/:quizId
 * @desc Get all questions for a quiz (without correct answers)
 */
export const getQuizQuestions = async (req, res, next) => {
    try {
        const {quizId} = req.params;

        const quizExists = await Quiz.findById(quizId);
        if (! quizExists) 
            return res.status(404).json({message: "Quiz not found."});
        

        const questions = await Question.find({quizId}).select("text options") // exclude correctOptionIndex.sort({createdAt: 1});

        res.status(200).json({quizId, title: quizExists.title, totalQuestions: questions.length, questions});
    } catch (err) {
        next(err);
    }
};
