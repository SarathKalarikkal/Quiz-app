import express from "express";
import { getRandomQuestions } from "../data/questions.js";
import { validateQuestionRequest } from "../validators/question.schema.js";

const router = express.Router();

// Get questions for a specific topic and level
router.post("/", async (req, res) => {
  try {
    const { topic, level, count = 5 } = req.body;

    console.log(`\n=== QUESTIONS REQUEST ===`);
    console.log(`Topic: ${topic}, Level: ${level}, Requested: ${count}`);

    // Validate input
    const validation = validateQuestionRequest({ topic, level, count });
    if (!validation.isValid) {
      return res.status(400).json({
        error: "Validation failed",
        details: validation.errors
      });
    }

    const questions = getRandomQuestions(topic, level, count);
    console.log(`Found ${questions.length} questions`);
    console.log(`Question IDs: [${questions.map(q => q.id).join(', ')}]`);
    
    if (questions.length === 0) {
      return res.status(404).json({
        error: "No questions found",
        message: `No questions available for topic: ${topic}, level: ${level}`
      });
    }

    // Remove correct answers from response (don't send to frontend)
    const questionsForFrontend = questions.map(({ correctAnswer, explanation, ...question }) => question);

    console.log(`Sending ${questionsForFrontend.length} questions to frontend`);
    console.log(`=== QUESTIONS SENT ===\n`);

    res.json({
      success: true,
      questions: questionsForFrontend,
      total: questions.length,
      topic,
      level
    });
  } catch (error) {
    console.error("Questions fetch error:", error);
    res.status(500).json({
      error: "Internal server error",
      message: "Failed to fetch questions"
    });
  }
});

export default router;