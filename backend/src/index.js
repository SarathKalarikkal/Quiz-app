import "dotenv/config";
import express from "express";
import cors from "cors";
import evaluateRoute from "./routes/evaluate.route.js";
import questionsRoute from "./routes/questions.route.js";

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.use("/api/evaluate", evaluateRoute);
app.use("/api/questions", questionsRoute);

// Health check endpoint
app.get("/api/health", (req, res) => {
  res.json({ status: "OK", message: "MCQ Evaluation Server is running" });
});

app.listen(PORT, () => {
  console.log(`MCQ Evaluation Server running on port ${PORT}`);
  console.log("Using MCQ-based evaluation system");
});
