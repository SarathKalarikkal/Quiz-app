export interface EvaluationResult {
  score: number;
  concept_clarity: number;
  accuracy: number;
  strengths: string[];
  weaknesses: string[];
  skill_level: 'Beginner' | 'Intermediate' | 'Advanced';
  improvement_tips: string[];
}

export const calculateOverallGrade = (score: number): string => {
  if (score >= 9) return 'A+';
  if (score >= 8) return 'A';
  if (score >= 7) return 'B+';
  if (score >= 6) return 'B';
  if (score >= 5) return 'C+';
  if (score >= 4) return 'C';
  if (score >= 3) return 'D';
  return 'F';
};

export const getScoreColor = (score: number): string => {
  if (score >= 8) return 'text-green-600';
  if (score >= 6) return 'text-yellow-600';
  if (score >= 4) return 'text-orange-600';
  return 'text-red-600';
};

export const getScoreBackground = (score: number): string => {
  if (score >= 8) return 'bg-green-50';
  if (score >= 6) return 'bg-yellow-50';
  if (score >= 4) return 'bg-orange-50';
  return 'bg-red-50';
};

export const formatPercentage = (score: number, total: number = 10): string => {
  return `${Math.round((score / total) * 100)}%`;
};

export const getSkillLevelColor = (level: string): string => {
  switch (level) {
    case 'Advanced': return 'text-green-600';
    case 'Intermediate': return 'text-blue-600';
    case 'Beginner': return 'text-orange-600';
    default: return 'text-gray-600';
  }
};

export const getRecommendations = (result: EvaluationResult): string[] => {
  const recommendations = [];
  
  if (result.score < 5) {
    recommendations.push('Review fundamental concepts');
    recommendations.push('Practice with basic examples');
  }
  
  if (result.concept_clarity < 6) {
    recommendations.push('Focus on understanding core concepts');
  }
  
  if (result.accuracy < 6) {
    recommendations.push('Pay attention to technical details');
  }
  
  if (result.score >= 8) {
    recommendations.push('Consider advanced topics');
    recommendations.push('Practice real-world applications');
  }
  
  return recommendations;
};