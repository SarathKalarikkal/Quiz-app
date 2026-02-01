import express from "express";
import cors from "cors";

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Test endpoint
app.get("/api/health", (req, res) => {
  res.json({ status: "OK", message: "Server is running" });
});

// Mock evaluation endpoint for testing
app.post("/api/evaluate", (req, res) => {
  const { question, answer, level, topic } = req.body;
  
  // Return a mock response
  res.json({
    score: 7,
    concept_clarity: 8,
    accuracy: 6,
    strengths: ["Good understanding of basic concepts", "Clear explanation provided"],
    weaknesses: ["Could provide more specific examples", "Some technical details missing"],
    skill_level: "Intermediate",
    improvement_tips: ["Practice with more complex examples", "Study advanced concepts in " + topic]
  });
});

app.listen(PORT, () => {
  console.log(`Test server running on port ${PORT}`);
});