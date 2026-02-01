export const questionPrompts = {
  'HTML Basics': [
    'What is the difference between <div> and <span> elements?',
    'Explain the purpose of semantic HTML elements like <header>, <nav>, and <main>.',
    'What is the difference between block-level and inline elements?',
    'How do you create a hyperlink that opens in a new tab?',
    'What is the purpose of the alt attribute in images?'
  ],
  'CSS Basics': [
    'What is the difference between margin and padding?',
    'Explain the CSS box model.',
    'What are the different ways to include CSS in an HTML document?',
    'How do CSS selectors work? Give examples of different types.',
    'What is the difference between relative and absolute positioning?'
  ],
  'JavaScript Basics': [
    'What is the difference between let, const, and var?',
    'Explain how functions work in JavaScript.',
    'What is the difference between == and === operators?',
    'How do you handle events in JavaScript?',
    'What are arrays and how do you manipulate them?'
  ]
};

export const getRandomQuestion = (topic: string): string => {
  const questions = questionPrompts[topic as keyof typeof questionPrompts];
  if (!questions || questions.length === 0) {
    return 'What do you know about this topic?';
  }
  return questions[Math.floor(Math.random() * questions.length)];
};

export const getAllQuestions = (topic: string): string[] => {
  return questionPrompts[topic as keyof typeof questionPrompts] || [];
};