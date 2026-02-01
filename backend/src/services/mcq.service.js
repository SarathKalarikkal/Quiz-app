import { questionBank } from "../data/questions.js";

export function evaluateAnswers(answers, topic, level) {
  console.log(`\n=== EVALUATION DEBUG ===`);
  console.log(`Topic: ${topic}, Level: ${level}`);
  console.log(`Received ${answers.length} answers:`, answers);
  
  const questions = questionBank[topic]?.[level] || [];
  console.log(`Available questions for ${topic}-${level}:`, questions.length);
  
  if (questions.length === 0) {
    throw new Error(`No questions found for topic: ${topic}, level: ${level}`);
  }

  let correctAnswers = 0;
  let totalQuestions = answers.length;
  const results = [];

  // Evaluate each answer
  answers.forEach((answer, index) => {
    const question = questions.find(q => q.id === answer.questionId);
    console.log(`\nQuestion ${index + 1}:`);
    console.log(`  Question ID: ${answer.questionId}`);
    console.log(`  Found question: ${question ? 'YES' : 'NO'}`);
    
    if (!question) {
      console.log(`  ERROR: Question with ID ${answer.questionId} not found!`);
      return;
    }

    const isCorrect = question.correctAnswer === answer.selectedOption;
    console.log(`  Selected: ${answer.selectedOption}, Correct: ${question.correctAnswer}`);
    console.log(`  Is Correct: ${isCorrect}`);
    
    if (isCorrect) correctAnswers++;

    results.push({
      questionId: answer.questionId,
      question: question.question,
      selectedOption: answer.selectedOption,
      correctOption: question.correctAnswer,
      isCorrect,
      explanation: question.explanation
    });
  });

  console.log(`\nFINAL CALCULATION:`);
  console.log(`Correct Answers: ${correctAnswers}`);
  console.log(`Total Questions: ${totalQuestions}`);
  console.log(`Raw Percentage: ${(correctAnswers / totalQuestions) * 100}`);

  // Calculate scores
  const score = Math.round((correctAnswers / totalQuestions) * 10);
  const percentage = Math.round((correctAnswers / totalQuestions) * 100);

  console.log(`Final Score: ${score}/10`);
  console.log(`Final Percentage: ${percentage}%`);

  // Determine skill level based on performance
  let skillLevel;
  if (percentage >= 80) {
    skillLevel = level === "Beginner" ? "Intermediate" : level === "Intermediate" ? "Advanced" : "Expert";
  } else if (percentage >= 60) {
    skillLevel = level;
  } else {
    skillLevel = level === "Advanced" ? "Intermediate" : level === "Intermediate" ? "Beginner" : "Beginner";
  }

  // Generate strengths and weaknesses
  const strengths = [];
  const weaknesses = [];
  const improvementTips = [];

  if (percentage >= 80) {
    strengths.push("Excellent understanding of core concepts");
    strengths.push("Strong grasp of fundamental principles");
    if (percentage === 100) {
      strengths.push("Perfect score - outstanding knowledge!");
    }
  } else if (percentage >= 60) {
    strengths.push("Good understanding of basic concepts");
    strengths.push("Solid foundation in the topic");
  } else {
    strengths.push("Shows interest in learning the topic");
  }

  if (percentage < 60) {
    weaknesses.push("Need to strengthen fundamental concepts");
    weaknesses.push("Requires more practice with basic principles");
    improvementTips.push("Review the basics and practice more examples");
    improvementTips.push("Focus on understanding core concepts before moving to advanced topics");
  } else if (percentage < 80) {
    weaknesses.push("Some concepts need reinforcement");
    improvementTips.push("Practice more challenging problems");
    improvementTips.push("Review the topics where you made mistakes");
  }

  if (percentage >= 80) {
    improvementTips.push("Consider advancing to the next difficulty level");
    improvementTips.push("Explore real-world applications of these concepts");
  }

  const result = {
    score,
    percentage,
    correctAnswers,
    totalQuestions,
    concept_clarity: score, // Fixed: should be same as score, not inflated
    accuracy: score,
    strengths,
    weaknesses,
    skill_level: skillLevel,
    improvement_tips: improvementTips,
    detailed_results: results
  };

  console.log(`=== EVALUATION COMPLETE ===\n`);
  return result;
}