export const evaluationSchema = {
  question: {
    required: true,
    type: 'string',
    minLength: 5
  },
  answer: {
    required: true,
    type: 'string',
    minLength: 1
  },
  level: {
    required: true,
    type: 'string',
    enum: ['Beginner', 'Intermediate', 'Advanced']
  },
  topic: {
    required: true,
    type: 'string',
    minLength: 1
  }
};

export function validateEvaluation(data) {
  const errors = [];
  
  for (const [field, rules] of Object.entries(evaluationSchema)) {
    const value = data[field];
    
    if (rules.required && (!value || value.trim() === '')) {
      errors.push(`${field} is required`);
      continue;
    }
    
    if (value && rules.type === 'string' && typeof value !== 'string') {
      errors.push(`${field} must be a string`);
    }
    
    if (value && rules.minLength && value.length < rules.minLength) {
      errors.push(`${field} must be at least ${rules.minLength} characters`);
    }
    
    if (value && rules.enum && !rules.enum.includes(value)) {
      errors.push(`${field} must be one of: ${rules.enum.join(', ')}`);
    }
  }
  
  return {
    isValid: errors.length === 0,
    errors
  };
}