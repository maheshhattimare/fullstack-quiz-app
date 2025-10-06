// backend/controllers/quizController.js
import Quiz from "../models/Quiz.js";
import Question from "../models/Question.js";

/**
 * POST /api/quizzes
 * Create a new quiz
 */
export const createQuiz = async (req, res, next) => {
    try {
        const {title, description} = req.body;
        if (!title || typeof title !== "string" || title.trim().length < 3) {
            return res.status(400).json({message: "Title is required (min 3 chars)."});
        }

        const quiz = await Quiz.create({
            title: title.trim(),
            description: (description || "").trim()
        });
        return res.status(201).json(quiz);
    } catch (err) {
        next(err);
    }
};

/**
 * GET /api/quizzes
 * List quizzes (id, title, description, createdAt)
 */
export const listQuizzes = async (req, res, next) => {
    try {
        const quizzes = await Quiz.find({}, "title description createdAt updatedAt").sort({createdAt: -1});
        return res.json(quizzes);
    } catch (err) {
        next(err);
    }
};

/**
 * GET /api/quizzes/:id
 * Get single quiz by id
 */
export const getQuizById = async (req, res, next) => {
    try {
        const {id} = req.params;
        const quiz = await Quiz.findById(id);
        if (! quiz) 
            return res.status(404).json({message: "Quiz not found"});
        

        return res.json(quiz);
    } catch (err) { // If invalid ObjectId, Mongoose throws CastError -> return 400
        if (err.name === "CastError") 
            return res.status(400).json({message: "Invalid quiz id"});
        

        next(err);
    }
};

/**
 * DELETE /api/quizzes/:id
 * Delete quiz (optional admin protection later)
 */
export const deleteQuiz = async (req, res, next) => {
    try {
        const {id} = req.params;
        const quiz = await Quiz.findByIdAndDelete(id);
        if (! quiz) 
            return res.status(404).json({message: "Quiz not found"});
        

        return res.status(204).end();
    } catch (err) {
        if (err.name === "CastError") 
            return res.status(400).json({message: "Invalid quiz id"});
        

        next(err);
    }
};

/**
 * GET /api/quizzes/:quizId/questions
 * Fetch all questions for a quiz (without correct answers)
 */
export const getQuizQuestions = async (req, res, next) => {
    try {
        const {quizId} = req.params;

        // check if quiz exists
        const quiz = await Quiz.findById(quizId);
        if (! quiz) 
            return res.status(404).json({message: "Quiz not found"});
        


        // fetch questions but exclude correct answers
        const questions = await Question.find({quizId}).select("text options") // exclude correctOptionIndex.sort({createdAt: 1});

        res.status(200).json({quizId, title: quiz.title, totalQuestions: questions.length, questions});
    } catch (err) {
        next(err);
    }
};


/**
 * POST /api/quizzes/:quizId/submit
 * Body: { answers: [{ questionId, selectedOptionIndex }] }
 */
export const submitQuizAnswers = async (req, res, next) => {
    try {
        const {quizId} = req.params;
        const {answers} = req.body;

        if (!Array.isArray(answers) || answers.length === 0) {
            return res.status(400).json({message: "Answers array is required"});
        }

        // fetch all quiz questions
        const questions = await Question.find({quizId});

        if (questions.length === 0) {
            return res.status(404).json({message: "No questions found for this quiz"});
        }

        let score = 0;
        const detailedResults = [];

        answers.forEach(({questionId, selectedOptionIndex}) => {
            const question = questions.find(q => q._id.toString() === questionId);
            if (! question) 
                return;
            
            // skip invalid questionId

            const selectedIndex = typeof selectedOptionIndex === "string" ? parseInt(selectedOptionIndex, 10) : selectedOptionIndex;

            const isCorrect = question.correctOptionIndex === selectedIndex;
            if (isCorrect) 
                score++;
            


            detailedResults.push({
                questionId,
                questionText: question.text,
                selectedOptionIndex: selectedIndex,
                correctOptionIndex: question.correctOptionIndex,
                isCorrect
            });
        });

        res.status(200).json({score, totalQuestions: questions.length, results: detailedResults});
    } catch (err) {
        next(err);
    }
};
