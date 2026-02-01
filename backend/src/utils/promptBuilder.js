export function buildPrompt({ question, answer, level, topic }) {
  return `
You are an expert teacher.

Topic: ${topic}
Student Level: ${level}

Question:
${question}

Student Answer:
${answer}

Return ONLY JSON:
{
  "score": 0-10,
  "concept_clarity": 0-10,
  "accuracy": 0-10,
  "strengths": [],
  "weaknesses": [],
  "skill_level": "Beginner | Intermediate | Advanced",
  "improvement_tips": []
}
`;
}
