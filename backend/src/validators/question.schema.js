export const questionRequestSchema = {
  topic: {
    required: true,
    type: 'string',
    enum: ['HTML Basics', 'CSS Basics', 'JavaScript Basics']
  },
  level: {
    required: true,
    type: 'string',
    enum: ['Beginner', 'Intermediate', 'Advanced']
  },
  count: {
    required: false,
    type: 'number',
    min: 1,
    max: 10
  }
};

export const answerSubmissionSchema = {
  answers: {
    required: true,
    type: 'array',
    minLength: 1
  },
  topic: {
    required: true,
    type: 'string',
    enum: ['HTML Basics', 'CSS Basics', 'JavaScript Basics']
  },
  level: {
    required: true,
    type: 'string',
    enum: ['Beginner', 'Intermediate', 'Advanced']
  }
};

export function validateQuestionRequest(data) {
  const errors = [];
  
  for (const [field, rules] of Object.entries(questionRequestSchema)) {
    const value = data[field];
    
    if (rules.required && (!value || (typeof value === 'string' && value.trim() === ''))) {
      errors.push(`${field} is required`);
      continue;
    }
    
    if (value !== undefined && value !== null) {
      if (rules.type === 'string' && typeof value !== 'string') {
        errors.push(`${field} must be a string`);
      }
      
      if (rules.type === 'number' && typeof value !== 'number') {
        errors.push(`${field} must be a number`);
      }
      
      if (rules.enum && !rules.enum.includes(value)) {
        errors.push(`${field} must be one of: ${rules.enum.join(', ')}`);
      }
      
      if (rules.min && value < rules.min) {
        errors.push(`${field} must be at least ${rules.min}`);
      }
      
      if (rules.max && value > rules.max) {
        errors.push(`${field} must be at most ${rules.max}`);
      }
    }
  }
  
  return {
    isValid: errors.length === 0,
    errors
  };
}

export function validateAnswerSubmission(data) {
  const errors = [];
  
  for (const [field, rules] of Object.entries(answerSubmissionSchema)) {
    const value = data[field];
    
    if (rules.required && (!value || (Array.isArray(value) && value.length === 0))) {
      errors.push(`${field} is required`);
      continue;
    }
    
    if (value !== undefined && value !== null) {
      if (rules.type === 'string' && typeof value !== 'string') {
        errors.push(`${field} must be a string`);
      }
      
      if (rules.type === 'array' && !Array.isArray(value)) {
        errors.push(`${field} must be an array`);
      }
      
      if (rules.enum && !rules.enum.includes(value)) {
        errors.push(`${field} must be one of: ${rules.enum.join(', ')}`);
      }
      
      if (rules.minLength && value.length < rules.minLength) {
        errors.push(`${field} must have at least ${rules.minLength} items`);
      }
    }
  }
  
  return {
    isValid: errors.length === 0,
    errors
  };
}