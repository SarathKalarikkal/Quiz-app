import express from "express";
import { evaluateAnswers } from "../services/mcq.service.js";
import { validateAnswerSubmission } from "../validators/question.schema.js";

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const { answers, topic, level } = req.body;

    // Validate input
    const validation = validateAnswerSubmission({ answers, topic, level });
    if (!validation.isValid) {
      return res.status(400).json({
        error: "Validation failed",
        details: validation.errors
      });
    }

    console.log(`Evaluating ${answers.length} answers for ${topic} - ${level}`);
    
    const result = evaluateAnswers(answers, topic, level);
    
    console.log(`Evaluation complete: ${result.correctAnswers}/${result.totalQuestions} correct (${result.percentage}%)`);

    res.json(result);
  } catch (error) {
    console.error("Evaluation error:", error);
    res.status(500).json({
      error: "Internal server error",
      message: "Failed to evaluate answers"
    });
  }
});

export default router;
