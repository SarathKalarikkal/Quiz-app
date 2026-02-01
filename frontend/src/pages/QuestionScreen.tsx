import { useNavigate } from "react-router-dom";
import { useEvaluationStore } from "../app/store";
import MCQCard from "../components/MCQCard";
import { evaluateAnswers } from "../services/evaluationApi";

const QuestionScreen = () => {
  const navigate = useNavigate();
  const { 
    student, 
    questions, 
    currentQuestionIndex, 
    answers,
    nextQuestion,
    previousQuestion,
    setResult,
    setLoading,
    setError
  } = useEvaluationStore();

  const isLastQuestion = currentQuestionIndex === questions.length - 1;
  const isFirstQuestion = currentQuestionIndex === 0;
  const currentQuestion = questions[currentQuestionIndex];
  const hasAnsweredCurrent = currentQuestion ? 
    answers.some(a => a.questionId === currentQuestion.id) : false;

  const handleNext = () => {
    if (!hasAnsweredCurrent) {
      alert("Please select an answer before proceeding");
      return;
    }

    if (isLastQuestion) {
      handleSubmitQuiz();
    } else {
      nextQuestion();
    }
  };

  const handlePrevious = () => {
    if (!isFirstQuestion) {
      previousQuestion();
    }
  };

  const handleSubmitQuiz = async () => {
    if (answers.length !== questions.length) {
      alert("Please answer all questions before submitting");
      return;
    }

    try {
      setLoading(true);
      setError(null);
      navigate("/evaluating");

      const result = await evaluateAnswers({
        answers,
        topic: student.topic,
        level: student.level
      });

      setResult(result);
      navigate("/result");
    } catch (error) {
      setError(error instanceof Error ? error.message : "Failed to evaluate answers");
      navigate("/question");
    } finally {
      setLoading(false);
    }
  };

  if (questions.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>Loading questions...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 p-6 flex justify-center relative overflow-hidden">
      {/* Animated background blobs */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-gradient-to-r from-purple-300 to-blue-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
      <div className="absolute top-0 right-0 w-72 h-72 bg-gradient-to-r from-yellow-300 to-pink-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
      <div className="absolute -bottom-8 left-20 w-72 h-72 bg-gradient-to-r from-pink-300 to-indigo-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-4000"></div>

      <div className="bg-white/80 backdrop-blur-lg w-full max-w-4xl p-8 rounded-3xl shadow-2xl border border-white/20 relative z-10">
        {/* Header with topic and level */}
        <div className="flex justify-between items-center mb-8">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
              <span className="text-white font-bold text-lg">Q</span>
            </div>
            <div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent">
                {student.topic} Assessment
              </h1>
              <p className="text-sm text-gray-500">Level: {student.level}</p>
            </div>
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold text-gray-800">
              {currentQuestionIndex + 1}/{questions.length}
            </div>
            <p className="text-xs text-gray-500">Questions</p>
          </div>
        </div>

        {/* Progress bar */}
        <div className="mb-8">
          <div className="flex justify-between text-sm text-gray-600 mb-2">
            <span>Progress</span>
            <span>{Math.round(((currentQuestionIndex + 1) / questions.length) * 100)}% Complete</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
            <div 
              className="bg-gradient-to-r from-blue-500 to-purple-600 h-3 rounded-full transition-all duration-500 ease-out shadow-lg"
              style={{ width: `${((currentQuestionIndex + 1) / questions.length) * 100}%` }}
            ></div>
          </div>
        </div>

        <MCQCard />

        {/* Navigation buttons */}
        <div className="flex justify-between items-center mt-10">
          <button 
            onClick={handlePrevious}
            disabled={isFirstQuestion}
            className="group px-8 py-3 border-2 border-gray-300 rounded-xl disabled:text-gray-400 disabled:cursor-not-allowed disabled:border-gray-200 hover:border-gray-400 hover:bg-gray-50 transition-all duration-200 flex items-center space-x-2"
          >
            <svg className="w-4 h-4 group-disabled:text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            <span className="font-medium">Previous</span>
          </button>
          
          <div className="text-center">
            <div className="text-sm text-gray-500 mb-1">
              {answers.length} of {questions.length} answered
            </div>
            <div className="flex space-x-1">
              {questions.map((_, index) => (
                <div
                  key={index}
                  className={`w-2 h-2 rounded-full transition-all duration-200 ${
                    index < currentQuestionIndex ? 'bg-green-500' :
                    index === currentQuestionIndex ? 'bg-blue-500' :
                    'bg-gray-300'
                  }`}
                />
              ))}
            </div>
          </div>
          
          <button 
            onClick={handleNext}
            disabled={!hasAnsweredCurrent}
            className="group px-8 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl hover:from-blue-700 hover:to-purple-700 disabled:from-gray-400 disabled:to-gray-400 disabled:cursor-not-allowed transition-all duration-200 shadow-lg hover:shadow-xl flex items-center space-x-2 font-medium"
          >
            <span>{isLastQuestion ? "Submit Quiz" : "Next Question"}</span>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}

export default QuestionScreen;