import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useEvaluationStore } from "../app/store";
import { getQuestions } from "../services/evaluationApi";

const StartEvaluation = () => {
  const navigate = useNavigate();
  const { setStudent, setQuestions, setLoading, setError, resetQuiz } = useEvaluationStore();
  const [formData, setFormData] = useState({
    name: "",
    topic: "HTML Basics",
    level: "Beginner"
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim()) {
      alert("Please enter your name");
      return;
    }
    
    try {
      setLoading(true);
      setError(null);
      resetQuiz();
      
      // Fetch questions from backend
      const response = await getQuestions({
        topic: formData.topic,
        level: formData.level,
        count: 5
      });
      
      if (response.success && response.questions) {
        setStudent(formData);
        setQuestions(response.questions);
        navigate("/question");
      } else {
        throw new Error("Failed to load questions");
      }
    } catch (error) {
      setError(error instanceof Error ? error.message : "Failed to load questions");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 flex items-center justify-center p-6">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-yellow-500 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
        <div className="absolute top-40 left-40 w-80 h-80 bg-pink-500 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-4000"></div>
      </div>

      <div className="relative bg-white/10 backdrop-blur-lg border border-white/20 w-full max-w-md p-8 rounded-3xl shadow-2xl">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
            <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
            </svg>
          </div>
          <h1 className="text-3xl font-bold text-white mb-2">
            Skill Evaluation
          </h1>
          <p className="text-white/70 text-sm">
            Test your knowledge and track your progress
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Name Input */}
          <div className="space-y-2">
            <label className="text-white/90 text-sm font-medium">Your Name</label>
            <input
              type="text"
              placeholder="Enter your full name"
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
              className="w-full bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl px-4 py-3 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
              required
            />
          </div>

          {/* Topic Selection */}
          <div className="space-y-2">
            <label className="text-white/90 text-sm font-medium">Choose Topic</label>
            <select 
              value={formData.topic}
              onChange={(e) => setFormData({...formData, topic: e.target.value})}
              className="w-full bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
            >
              <option value="HTML Basics" className="bg-gray-800">🌐 HTML Basics</option>
              <option value="CSS Basics" className="bg-gray-800">🎨 CSS Basics</option>
              <option value="JavaScript Basics" className="bg-gray-800">⚡ JavaScript Basics</option>
            </select>
          </div>

          {/* Level Selection */}
          <div className="space-y-3">
            <label className="text-white/90 text-sm font-medium">Experience Level</label>
            <div className="grid grid-cols-3 gap-2">
              {["Beginner", "Intermediate", "Advanced"].map(level => (
                <label
                  key={level}
                  className={`relative flex items-center justify-center p-3 rounded-xl cursor-pointer transition-all duration-200 ${
                    formData.level === level
                      ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg transform scale-105'
                      : 'bg-white/10 text-white/80 hover:bg-white/20'
                  }`}
                >
                  <input 
                    type="radio" 
                    name="level" 
                    value={level}
                    checked={formData.level === level}
                    onChange={(e) => setFormData({...formData, level: e.target.value})}
                    className="sr-only"
                  />
                  <span className="text-sm font-medium">{level}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Submit Button */}
          <button 
            type="submit"
            disabled={useEvaluationStore.getState().isLoading}
            className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold py-4 rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
          >
            {useEvaluationStore.getState().isLoading ? (
              <div className="flex items-center justify-center">
                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Loading Questions...
              </div>
            ) : (
              "🚀 Start Evaluation"
            )}
          </button>
        </form>

        {/* Error Message */}
        {useEvaluationStore.getState().error && (
          <div className="mt-4 p-4 bg-red-500/20 backdrop-blur-sm border border-red-500/30 text-red-100 rounded-xl">
            <div className="flex items-center">
              <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
              {useEvaluationStore.getState().error}
            </div>
          </div>
        )}

        {/* Footer */}
        <div className="mt-8 text-center">
          <p className="text-white/50 text-xs">
            Powered by Software Developement Guru
          </p>
        </div>
      </div>
    </div>
  );
}

export default StartEvaluation;