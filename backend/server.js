import dotenv from "dotenv";
dotenv.config();
import express from "express";
import cors from "cors";

import connetDB from "./config/db.js";
import quizRoutes from "./routes/quizRoutes.js";
import questionRoutes from "./routes/questionRoutes.js";

const PORT = process.env.PORT || 3000;

const app = express();

// middleware
app.use(express.json());
app.use(cors());

// db connection
if (process.env.NODE_ENV !== "test") {
  connetDB();
}

// routes
app.use("/api/quizzes", quizRoutes);
app.use("/api/questions", questionRoutes);

app.get("/api/ping", (req, res) => {
  res.status(200).send("pong");
});

// run server
if (process.env.NODE_ENV !== "test") {
  app.listen(PORT, () => {
    console.log(`Server running on ${PORT}`);
  });
}

export default app;
