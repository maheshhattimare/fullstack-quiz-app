import mongoose from "mongoose";
import request from "supertest";
import {MongoMemoryServer} from "mongodb-memory-server";
import app from "../server.js";
import Quiz from "../models/Quiz.js";
import Question from "../models/Question.js";

describe("POST /api/quizzes/:quizId/submit", () => {
    let mongoServer;
    let quizId;
    let questions;

    beforeAll(async () => {
        mongoServer = await MongoMemoryServer.create();
        const uri = mongoServer.getUri();
        process.env.MONGO_URL = uri;
        await mongoose.connect(uri);
    });

    beforeEach(async () => {
        await Quiz.deleteMany({});
        await Question.deleteMany({});

        const quiz = await Quiz.create({title: "Sample Quiz", description: "desc"});
        quizId = quiz._id.toString();

        questions = await Question.insertMany([
            {
                quizId,
                text: "Question 1 text",
                options: [
                    "A", "B", "C"
                ],
                correctOptionIndex: 1
            }, {
                quizId,
                text: "Question 2 text",
                options: [
                    "A", "B", "C"
                ],
                correctOptionIndex: 2
            }, {
                quizId,
                text: "Question 3 text",
                options: [
                    "A", "B", "C"
                ],
                correctOptionIndex: 0
            },
        ]);
    });

    afterAll(async () => {
        await mongoose.connection.close();
        if (mongoServer) 
            await mongoServer.stop();
        

    });

    it("scores all-correct answers", async () => {
        const answers = questions.map((q) => ({questionId: q._id.toString(), selectedOptionIndex: q.correctOptionIndex}));

        const res = await request(app).post(`/api/quizzes/${quizId}/submit`).send({answers}).expect(200);

        expect(res.body.score).toBe(3);
        expect(res.body.totalQuestions).toBe(3);
        expect(res.body.results.every((r) => r.isCorrect)).toBe(true);
    });

    it("scores mixed answers", async () => {
        const answers = [
            {
                questionId: questions[0]._id.toString(),
                selectedOptionIndex: questions[0].correctOptionIndex
            }, { // correct
                questionId: questions[1]._id.toString(),
                selectedOptionIndex: 0
            }, { // wrong
                questionId: questions[2]._id.toString(),
                selectedOptionIndex: 2
            }, // wrong
        ];

        const res = await request(app).post(`/api/quizzes/${quizId}/submit`).send({answers}).expect(200);

        expect(res.body.score).toBe(1);
        expect(res.body.totalQuestions).toBe(3);
        expect(res.body.results.filter((r) => r.isCorrect).length).toBe(1);
    });

    it("handles unanswered questions", async () => {
        const answers = [
            {
                questionId: questions[0]._id.toString(),
                selectedOptionIndex: questions[0].correctOptionIndex
            }, // correct
        ];

        const res = await request(app).post(`/api/quizzes/${quizId}/submit`).send({answers}).expect(200);

        // unanswered count shouldn't add to score
        expect(res.body.score).toBe(1);
        expect(res.body.totalQuestions).toBe(3);
    });
});
