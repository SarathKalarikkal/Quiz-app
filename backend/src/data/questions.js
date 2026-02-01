export const questionBank = {
  "HTML Basics": {
    "Beginner": [
      {
        id: 1,
        question: "What does HTML stand for?",
        options: [
          "Hyper Text Markup Language",
          "High Tech Modern Language", 
          "Home Tool Markup Language",
          "Hyperlink and Text Markup Language"
        ],
        correctAnswer: 0,
        explanation: "HTML stands for Hyper Text Markup Language, which is the standard markup language for creating web pages."
      },
      {
        id: 2,
        question: "Which HTML tag is used to create a hyperlink?",
        options: [
          "<link>",
          "<a>",
          "<href>",
          "<url>"
        ],
        correctAnswer: 1,
        explanation: "The <a> tag (anchor tag) is used to create hyperlinks in HTML."
      },
      {
        id: 3,
        question: "What is the correct HTML element for the largest heading?",
        options: [
          "<heading>",
          "<h6>",
          "<h1>",
          "<head>"
        ],
        correctAnswer: 2,
        explanation: "<h1> represents the largest heading, with <h6> being the smallest."
      },
      {
        id: 4,
        question: "Which attribute is used to provide alternative text for an image?",
        options: [
          "title",
          "alt",
          "src",
          "description"
        ],
        correctAnswer: 1,
        explanation: "The 'alt' attribute provides alternative text for images, important for accessibility."
      },
      {
        id: 5,
        question: "What is the difference between <div> and <span>?",
        options: [
          "<div> is inline, <span> is block-level",
          "<div> is block-level, <span> is inline",
          "They are exactly the same",
          "<div> is for text, <span> is for images"
        ],
        correctAnswer: 1,
        explanation: "<div> is a block-level element that takes full width, while <span> is inline and only takes necessary width."
      }
    ],
    "Intermediate": [
      {
        id: 6,
        question: "Which HTML5 element is used to define navigation links?",
        options: [
          "<navigation>",
          "<nav>",
          "<menu>",
          "<links>"
        ],
        correctAnswer: 1,
        explanation: "The <nav> element is used to define a section of navigation links in HTML5."
      },
      {
        id: 7,
        question: "What is the purpose of the DOCTYPE declaration?",
        options: [
          "To define the document type and version of HTML",
          "To include external stylesheets",
          "To create document comments",
          "To set the page title"
        ],
        correctAnswer: 0,
        explanation: "DOCTYPE tells the browser which version of HTML the document is written in."
      },
      {
        id: 8,
        question: "Which attribute makes an input field required?",
        options: [
          "mandatory",
          "required",
          "validate",
          "necessary"
        ],
        correctAnswer: 1,
        explanation: "The 'required' attribute makes an input field mandatory before form submission."
      },
      {
        id: 21,
        question: "What is the purpose of semantic HTML elements?",
        options: [
          "To make the page load faster",
          "To provide meaning and structure to content",
          "To add visual styling",
          "To create animations"
        ],
        correctAnswer: 1,
        explanation: "Semantic HTML elements provide meaning and structure to content, improving accessibility and SEO."
      },
      {
        id: 22,
        question: "Which HTML5 element is used for the main content of a document?",
        options: [
          "<content>",
          "<main>",
          "<primary>",
          "<body>"
        ],
        correctAnswer: 1,
        explanation: "The <main> element represents the main content of the document body."
      }
    ],
    "Advanced": [
      {
        id: 9,
        question: "What is the purpose of the 'data-*' attributes in HTML5?",
        options: [
          "To store custom data private to the page",
          "To define database connections",
          "To create data tables",
          "To validate form data"
        ],
        correctAnswer: 0,
        explanation: "Data attributes allow you to store custom data private to the page or application."
      },
      {
        id: 10,
        question: "Which HTML5 API is used for client-side storage?",
        options: [
          "SessionStorage only",
          "LocalStorage only", 
          "Both LocalStorage and SessionStorage",
          "WebSQL"
        ],
        correctAnswer: 2,
        explanation: "HTML5 provides both LocalStorage and SessionStorage APIs for client-side storage."
      },
      {
        id: 23,
        question: "What is the purpose of the 'role' attribute in HTML?",
        options: [
          "To define CSS roles",
          "To specify accessibility roles",
          "To set user permissions",
          "To create form roles"
        ],
        correctAnswer: 1,
        explanation: "The 'role' attribute specifies accessibility roles for screen readers and assistive technologies."
      },
      {
        id: 24,
        question: "Which HTML5 element is used for time-based content?",
        options: [
          "<time>",
          "<date>",
          "<datetime>",
          "<timestamp>"
        ],
        correctAnswer: 0,
        explanation: "The <time> element is used to represent time-based content in HTML5."
      },
      {
        id: 25,
        question: "What is the purpose of the 'aria-label' attribute?",
        options: [
          "To create labels for forms",
          "To provide accessible names for elements",
          "To add CSS labels",
          "To create navigation labels"
        ],
        correctAnswer: 1,
        explanation: "The 'aria-label' attribute provides accessible names for elements when visible text is not sufficient."
      }
    ]
  },
  "CSS Basics": {
    "Beginner": [
      {
        id: 11,
        question: "What does CSS stand for?",
        options: [
          "Creative Style Sheets",
          "Cascading Style Sheets",
          "Computer Style Sheets",
          "Colorful Style Sheets"
        ],
        correctAnswer: 1,
        explanation: "CSS stands for Cascading Style Sheets, used for styling HTML elements."
      },
      {
        id: 12,
        question: "Which property is used to change the background color?",
        options: [
          "color",
          "bg-color",
          "background-color",
          "bgcolor"
        ],
        correctAnswer: 2,
        explanation: "The 'background-color' property is used to set the background color of an element."
      },
      {
        id: 13,
        question: "What is the difference between margin and padding?",
        options: [
          "Margin is inside the element, padding is outside",
          "Margin is outside the element, padding is inside", 
          "They are the same thing",
          "Margin is for text, padding is for images"
        ],
        correctAnswer: 1,
        explanation: "Margin creates space outside the element's border, while padding creates space inside the element's border."
      },
      {
        id: 26,
        question: "Which CSS property is used to change text color?",
        options: [
          "text-color",
          "font-color",
          "color",
          "text-style"
        ],
        correctAnswer: 2,
        explanation: "The 'color' property is used to change the text color of an element."
      },
      {
        id: 27,
        question: "How do you select an element with id 'header' in CSS?",
        options: [
          ".header",
          "#header",
          "header",
          "*header"
        ],
        correctAnswer: 1,
        explanation: "The '#' symbol is used to select elements by their ID in CSS."
      }
    ],
    "Intermediate": [
      {
        id: 14,
        question: "Which CSS property is used to create flexible layouts?",
        options: [
          "display: block",
          "display: flex",
          "display: inline",
          "display: table"
        ],
        correctAnswer: 1,
        explanation: "The 'display: flex' property creates flexible box layouts for responsive design."
      },
      {
        id: 15,
        question: "What is the CSS Box Model?",
        options: [
          "Content, Padding, Border, Margin",
          "Header, Body, Footer",
          "HTML, CSS, JavaScript",
          "Width, Height, Color"
        ],
        correctAnswer: 0,
        explanation: "The CSS Box Model consists of Content, Padding, Border, and Margin from inside to outside."
      },
      {
        id: 28,
        question: "Which CSS property is used to create a grid layout?",
        options: [
          "display: grid",
          "layout: grid",
          "grid: true",
          "flex: grid"
        ],
        correctAnswer: 0,
        explanation: "The 'display: grid' property creates CSS Grid layouts for two-dimensional layouts."
      },
      {
        id: 29,
        question: "What is the purpose of CSS media queries?",
        options: [
          "To add multimedia content",
          "To create responsive designs",
          "To query databases",
          "To add social media links"
        ],
        correctAnswer: 1,
        explanation: "Media queries are used to create responsive designs that adapt to different screen sizes."
      },
      {
        id: 30,
        question: "Which CSS property controls the stacking order of elements?",
        options: [
          "stack-order",
          "layer",
          "z-index",
          "position-order"
        ],
        correctAnswer: 2,
        explanation: "The 'z-index' property controls the stacking order of positioned elements."
      }
    ],
    "Advanced": [
      {
        id: 16,
        question: "Which CSS feature allows you to create animations?",
        options: [
          "@keyframes",
          "@animation",
          "@transform",
          "@transition"
        ],
        correctAnswer: 0,
        explanation: "@keyframes rule is used to define CSS animations by specifying keyframe styles."
      },
      {
        id: 31,
        question: "What is CSS specificity?",
        options: [
          "The speed of CSS loading",
          "The order in which CSS rules are applied",
          "The weight given to different CSS selectors",
          "The size of CSS files"
        ],
        correctAnswer: 2,
        explanation: "CSS specificity determines which CSS rules are applied when multiple rules target the same element."
      },
      {
        id: 32,
        question: "Which CSS property is used for creating custom properties (variables)?",
        options: [
          "--variable-name",
          "var(--variable-name)",
          "Both --variable-name and var()",
          "css-variable"
        ],
        correctAnswer: 2,
        explanation: "CSS custom properties are defined with -- and used with var() function."
      },
      {
        id: 33,
        question: "What is the purpose of CSS pseudo-elements?",
        options: [
          "To create fake elements",
          "To style parts of an element",
          "To hide elements",
          "To create animations"
        ],
        correctAnswer: 1,
        explanation: "Pseudo-elements allow you to style specific parts of an element, like ::before and ::after."
      },
      {
        id: 34,
        question: "Which CSS feature allows you to create complex layouts with named grid lines?",
        options: [
          "CSS Flexbox",
          "CSS Grid Template Areas",
          "CSS Positioning",
          "CSS Float"
        ],
        correctAnswer: 1,
        explanation: "CSS Grid Template Areas allow you to create complex layouts using named grid areas."
      }
    ]
  },
  "JavaScript Basics": {
    "Beginner": [
      {
        id: 17,
        question: "Which keyword is used to declare a variable in JavaScript?",
        options: [
          "variable",
          "var",
          "declare",
          "let"
        ],
        correctAnswer: 1,
        explanation: "'var' is the traditional keyword for declaring variables, though 'let' and 'const' are now preferred."
      },
      {
        id: 18,
        question: "What is the correct way to write a JavaScript array?",
        options: [
          "var colors = 'red', 'green', 'blue'",
          "var colors = (1:'red', 2:'green', 3:'blue')",
          "var colors = ['red', 'green', 'blue']",
          "var colors = 1 = ('red'), 2 = ('green'), 3 = ('blue')"
        ],
        correctAnswer: 2,
        explanation: "JavaScript arrays are written with square brackets and comma-separated values."
      },
      {
        id: 35,
        question: "How do you write a comment in JavaScript?",
        options: [
          "<!-- This is a comment -->",
          "// This is a comment",
          "/* This is a comment",
          "# This is a comment"
        ],
        correctAnswer: 1,
        explanation: "Single-line comments in JavaScript start with //. Multi-line comments use /* */."
      },
      {
        id: 36,
        question: "Which method is used to display output in JavaScript?",
        options: [
          "console.log()",
          "print()",
          "display()",
          "show()"
        ],
        correctAnswer: 0,
        explanation: "console.log() is the most common method to display output in JavaScript."
      },
      {
        id: 37,
        question: "What is the correct way to create a function in JavaScript?",
        options: [
          "function = myFunction() {}",
          "create myFunction() {}",
          "function myFunction() {}",
          "def myFunction() {}"
        ],
        correctAnswer: 2,
        explanation: "Functions in JavaScript are declared using the 'function' keyword followed by the function name."
      }
    ],
    "Intermediate": [
      {
        id: 19,
        question: "What is the difference between '==' and '===' in JavaScript?",
        options: [
          "No difference",
          "'==' checks type and value, '===' checks only value",
          "'==' checks only value, '===' checks type and value", 
          "'==' is for numbers, '===' is for strings"
        ],
        correctAnswer: 2,
        explanation: "'==' performs type coercion and compares values, while '===' compares both type and value without coercion."
      },
      {
        id: 38,
        question: "What is the purpose of the 'this' keyword in JavaScript?",
        options: [
          "To refer to the current object",
          "To create new objects",
          "To declare variables",
          "To import modules"
        ],
        correctAnswer: 0,
        explanation: "The 'this' keyword refers to the object that is currently executing the code."
      },
      {
        id: 39,
        question: "Which method is used to add an element to the end of an array?",
        options: [
          "add()",
          "append()",
          "push()",
          "insert()"
        ],
        correctAnswer: 2,
        explanation: "The push() method adds one or more elements to the end of an array."
      },
      {
        id: 40,
        question: "What is an event listener in JavaScript?",
        options: [
          "A function that listens to music",
          "A function that responds to events",
          "A variable that stores events",
          "A method to create events"
        ],
        correctAnswer: 1,
        explanation: "An event listener is a function that responds to specific events like clicks, key presses, etc."
      },
      {
        id: 41,
        question: "Which keyword is used to handle exceptions in JavaScript?",
        options: [
          "catch",
          "try-catch",
          "Both try and catch",
          "exception"
        ],
        correctAnswer: 2,
        explanation: "JavaScript uses try-catch blocks to handle exceptions and errors."
      }
    ],
    "Advanced": [
      {
        id: 20,
        question: "What is a closure in JavaScript?",
        options: [
          "A way to close the browser",
          "A function that has access to variables in its outer scope",
          "A method to end a loop",
          "A type of error handling"
        ],
        correctAnswer: 1,
        explanation: "A closure is a function that has access to variables in its outer (enclosing) scope even after the outer function has returned."
      },
      {
        id: 42,
        question: "What is the purpose of async/await in JavaScript?",
        options: [
          "To create synchronous code",
          "To handle asynchronous operations",
          "To create loops",
          "To declare variables"
        ],
        correctAnswer: 1,
        explanation: "async/await is used to handle asynchronous operations in a more readable, synchronous-like manner."
      },
      {
        id: 43,
        question: "What is a Promise in JavaScript?",
        options: [
          "A guarantee that code will work",
          "An object representing eventual completion of an async operation",
          "A type of variable",
          "A method to create functions"
        ],
        correctAnswer: 1,
        explanation: "A Promise is an object that represents the eventual completion (or failure) of an asynchronous operation."
      },
      {
        id: 44,
        question: "What is destructuring in JavaScript?",
        options: [
          "Breaking code into pieces",
          "A way to extract values from arrays or objects",
          "Deleting variables",
          "Creating new objects"
        ],
        correctAnswer: 1,
        explanation: "Destructuring is a syntax that allows you to extract values from arrays or properties from objects into distinct variables."
      },
      {
        id: 45,
        question: "What is the purpose of the spread operator (...) in JavaScript?",
        options: [
          "To create comments",
          "To expand arrays or objects",
          "To create loops",
          "To declare functions"
        ],
        correctAnswer: 1,
        explanation: "The spread operator (...) allows you to expand arrays, objects, or strings in places where multiple elements are expected."
      }
    ]
  }
};

export function getQuestionsByTopicAndLevel(topic, level) {
  return questionBank[topic]?.[level] || [];
}

export function getRandomQuestions(topic, level, count = 5) {
  const questions = getQuestionsByTopicAndLevel(topic, level);
  if (questions.length <= count) {
    return questions;
  }
  
  // Shuffle and return random questions
  const shuffled = [...questions].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, count);
}