import axios from "axios";

const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";
const API_ENDPOINT = `${API_BASE_URL}/api`;

export async function getQuestions(payload: {
  topic: string;
  level: string;
  count?: number;
}) {
  try {
    const res = await axios.post(`${API_ENDPOINT}/questions`, payload);
    return res.data;
  } catch (error) {
    console.error("API Error:", error);
    
    if (axios.isAxiosError(error)) {
      if (error.response?.status === 400) {
        throw new Error(error.response.data.details?.join(', ') || 'Invalid input');
      }
      if (error.response?.status === 404) {
        throw new Error('No questions found for this topic and level');
      }
      if (error.response?.status === 500) {
        throw new Error('Server error. Please try again later.');
      }
    }
    
    throw new Error('Failed to fetch questions. Please check your connection.');
  }
}

export async function evaluateAnswers(payload: {
  answers: Array<{
    questionId: number;
    selectedOption: number;
  }>;
  topic: string;
  level: string;
}) {
  try {
    const res = await axios.post(`${API_ENDPOINT}/evaluate`, payload);
    return res.data;
  } catch (error) {
    console.error("API Error:", error);
    
    if (axios.isAxiosError(error)) {
      if (error.response?.status === 400) {
        throw new Error(error.response.data.details?.join(', ') || 'Invalid input');
      }
      if (error.response?.status === 500) {
        throw new Error('Server error. Please try again later.');
      }
    }
    
    throw new Error('Failed to evaluate answers. Please check your connection.');
  }
}
