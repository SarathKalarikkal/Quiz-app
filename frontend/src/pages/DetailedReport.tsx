import { useNavigate } from "react-router-dom";
import { useEvaluationStore } from "../app/store";

const DetailedReport = () => {
  const navigate = useNavigate();
  const { result, student } = useEvaluationStore();

  if (!result) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>No results available</p>
      </div>
    );
  }

  const getScoreColor = (score: number) => {
    if (score >= 8) return 'text-green-600';
    if (score >= 6) return 'text-yellow-600';
    if (score >= 4) return 'text-orange-600';
    return 'text-red-600';
  };

  // Separate correct and incorrect answers
  const correctAnswers = result.detailed_results?.filter(q => q.isCorrect) || [];
  const incorrectAnswers = result.detailed_results?.filter(q => !q.isCorrect) || [];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-indigo-50 p-6 flex justify-center relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-gradient-to-r from-indigo-300 to-purple-300 rounded-full mix-blend-multiply filter blur-xl opacity-50 animate-blob"></div>
      <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-r from-pink-300 to-red-300 rounded-full mix-blend-multiply filter blur-xl opacity-50 animate-blob animation-delay-2000"></div>
      <div className="absolute -bottom-8 left-20 w-96 h-96 bg-gradient-to-r from-blue-300 to-cyan-300 rounded-full mix-blend-multiply filter blur-xl opacity-50 animate-blob animation-delay-4000"></div>

      <div className="bg-white/90 backdrop-blur-lg max-w-6xl w-full p-8 rounded-3xl shadow-2xl border border-white/20 relative z-10">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent">
              Detailed Report
            </h1>
            <p className="text-lg text-gray-600 mt-1">{student.topic} Assessment</p>
          </div>
          <button 
            onClick={() => navigate("/result")}
            className="flex items-center space-x-2 px-6 py-3 text-blue-600 hover:bg-blue-50 rounded-2xl transition-all duration-200 border border-blue-200 hover:border-blue-300"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            <span className="font-medium">Back to Summary</span>
          </button>
        </div>

        {/* Student info card */}
        <div className="bg-gradient-to-r from-gray-50 to-blue-50 p-6 rounded-2xl mb-8 border border-gray-200">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="text-center">
              <p className="text-sm text-gray-500 mb-1">Student</p>
              <p className="font-semibold text-gray-800">{student.name}</p>
            </div>
            <div className="text-center">
              <p className="text-sm text-gray-500 mb-1">Level</p>
              <p className="font-semibold text-gray-800">{student.level}</p>
            </div>
            <div className="text-center">
              <p className="text-sm text-gray-500 mb-1">Questions</p>
              <p className="font-semibold text-gray-800">{result.totalQuestions} Total</p>
            </div>
          </div>
        </div>

        {/* Score cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className={`p-6 rounded-2xl shadow-lg border-2 ${
            result.score >= 8 ? 'border-emerald-200 bg-gradient-to-br from-emerald-50 to-green-50' :
            result.score >= 6 ? 'border-yellow-200 bg-gradient-to-br from-yellow-50 to-orange-50' :
            result.score >= 4 ? 'border-orange-200 bg-gradient-to-br from-orange-50 to-red-50' :
            'border-red-200 bg-gradient-to-br from-red-50 to-pink-50'
          }`}>
            <div className="text-center">
              <div className={`text-4xl font-bold mb-2 ${getScoreColor(result.score)}`}>{result.score}/10</div>
              <p className="text-sm font-semibold text-gray-700">Overall Score</p>
            </div>
          </div>
          <div className={`p-6 rounded-2xl shadow-lg border-2 ${
            result.concept_clarity >= 8 ? 'border-emerald-200 bg-gradient-to-br from-emerald-50 to-green-50' :
            result.concept_clarity >= 6 ? 'border-yellow-200 bg-gradient-to-br from-yellow-50 to-orange-50' :
            result.concept_clarity >= 4 ? 'border-orange-200 bg-gradient-to-br from-orange-50 to-red-50' :
            'border-red-200 bg-gradient-to-br from-red-50 to-pink-50'
          }`}>
            <div className="text-center">
              <div className={`text-4xl font-bold mb-2 ${getScoreColor(result.concept_clarity)}`}>{result.concept_clarity}/10</div>
              <p className="text-sm font-semibold text-gray-700">Concept Clarity</p>
            </div>
          </div>
          <div className={`p-6 rounded-2xl shadow-lg border-2 ${
            result.accuracy >= 8 ? 'border-emerald-200 bg-gradient-to-br from-emerald-50 to-green-50' :
            result.accuracy >= 6 ? 'border-yellow-200 bg-gradient-to-br from-yellow-50 to-orange-50' :
            result.accuracy >= 4 ? 'border-orange-200 bg-gradient-to-br from-orange-50 to-red-50' :
            'border-red-200 bg-gradient-to-br from-red-50 to-pink-50'
          }`}>
            <div className="text-center">
              <div className={`text-4xl font-bold mb-2 ${getScoreColor(result.accuracy)}`}>{result.accuracy}/10</div>
              <p className="text-sm font-semibold text-gray-700">Accuracy</p>
            </div>
          </div>
        </div>

        {/* Progress bar */}
        <div className="mb-8">
          <div className="flex justify-between text-sm mb-3">
            <span className="font-semibold text-gray-700">Overall Performance</span>
            <span className="font-semibold text-gray-700">{result.percentage}% ({result.correctAnswers}/{result.totalQuestions})</span>
          </div>
          <div className="w-full bg-gray-200 h-4 rounded-full overflow-hidden shadow-inner">
            <div
              className="bg-gradient-to-r from-blue-500 to-purple-600 h-4 rounded-full transition-all duration-1000 ease-out shadow-lg"
              style={{ width: `${result.percentage}%` }}
            ></div>
          </div>
        </div>

        {/* Performance summary cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <div className="bg-gradient-to-br from-emerald-50 to-green-50 p-6 rounded-2xl border-2 border-emerald-200 shadow-lg">
            <h3 className="font-bold text-emerald-800 mb-3 flex items-center text-lg">
              <div className="w-8 h-8 bg-emerald-500 rounded-full flex items-center justify-center mr-3">
                <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              Correct Answers ({correctAnswers.length})
            </h3>
            <p className="text-emerald-700 font-medium">
              Great job on these questions! You demonstrated solid understanding.
            </p>
          </div>
          <div className="bg-gradient-to-br from-red-50 to-pink-50 p-6 rounded-2xl border-2 border-red-200 shadow-lg">
            <h3 className="font-bold text-red-800 mb-3 flex items-center text-lg">
              <div className="w-8 h-8 bg-red-500 rounded-full flex items-center justify-center mr-3">
                <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </div>
              Incorrect Answers ({incorrectAnswers.length})
            </h3>
            <p className="text-red-700 font-medium">
              Review these areas for improvement. Each mistake is a learning opportunity!
            </p>
          </div>
        </div>

        {/* Wrong answers section */}
        {incorrectAnswers.length > 0 && (
          <div className="mb-8">
            <div className="bg-gradient-to-r from-red-50 to-pink-50 p-6 rounded-2xl border-2 border-red-200 mb-6">
              <h3 className="font-bold mb-2 text-xl text-red-800 flex items-center">
                <div className="w-10 h-10 bg-red-500 rounded-full flex items-center justify-center mr-3">
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16c-.77.833.192 2.5 1.732 2.5z" />
                  </svg>
                </div>
                Questions to Review (Incorrect Answers)
              </h3>
              <p className="text-red-700 font-medium">
                Focus on these questions to improve your understanding. Each shows your answer, the correct answer, and an explanation.
              </p>
            </div>
            
            <div className="space-y-6">
              {incorrectAnswers.map((questionResult) => (
                <div 
                  key={questionResult.questionId} 
                  className="p-6 rounded-2xl border-2 border-red-200 bg-gradient-to-br from-red-50 to-pink-50 shadow-lg"
                >
                  <div className="flex items-start justify-between mb-4">
                    <h4 className="font-bold text-red-800 text-lg">
                      Question {(result.detailed_results?.findIndex(q => q.questionId === questionResult.questionId) ?? -1) + 1}
                    </h4>
                    <span className="px-4 py-2 rounded-full text-sm font-bold bg-red-500 text-white shadow-lg">
                      Needs Review
                    </span>
                  </div>
                  
                  <div className="bg-white p-4 rounded-xl mb-4 border border-red-200">
                    <p className="text-gray-800 font-semibold text-lg">{questionResult.question}</p>
                  </div>
                  
                  <div className="space-y-4">
                    <div className="p-4 bg-red-100 rounded-xl border-2 border-red-300">
                      <div className="flex items-center">
                        <div className="w-6 h-6 bg-red-500 rounded-full flex items-center justify-center mr-3">
                          <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                          </svg>
                        </div>
                        <span className="font-bold text-red-800">Your Answer:</span>
                        <span className="text-red-700 ml-2 font-semibold">
                          Option {String.fromCharCode(65 + questionResult.selectedOption)}
                        </span>
                      </div>
                    </div>
                    
                    <div className="p-4 bg-green-100 rounded-xl border-2 border-green-300">
                      <div className="flex items-center">
                        <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center mr-3">
                          <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                        </div>
                        <span className="font-bold text-green-800">Correct Answer:</span>
                        <span className="text-green-700 ml-2 font-semibold">
                          Option {String.fromCharCode(65 + questionResult.correctOption)}
                        </span>
                      </div>
                    </div>
                    
                    <div className="p-4 bg-blue-100 rounded-xl border-2 border-blue-300">
                      <div className="flex items-start">
                        <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center mr-3 mt-0.5">
                          <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                        </div>
                        <div>
                          <span className="font-bold text-blue-800">Explanation:</span>
                          <p className="text-blue-700 mt-1 font-medium">{questionResult.explanation}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Correct answers section */}
        {correctAnswers.length > 0 && (
          <div className="mb-8">
            <div className="bg-gradient-to-r from-emerald-50 to-green-50 p-6 rounded-2xl border-2 border-emerald-200 mb-6">
              <h3 className="font-bold mb-2 text-xl text-emerald-800 flex items-center">
                <div className="w-10 h-10 bg-emerald-500 rounded-full flex items-center justify-center mr-3">
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                Questions You Got Right
              </h3>
              <p className="text-emerald-700 font-medium">
                Well done on these questions! Your understanding in these areas is solid.
              </p>
            </div>
            
            <div className="space-y-4">
              {correctAnswers.map((questionResult) => (
                <div 
                  key={questionResult.questionId} 
                  className="p-5 rounded-2xl border-2 border-emerald-200 bg-gradient-to-br from-emerald-50 to-green-50 shadow-md"
                >
                  <div className="flex items-start justify-between mb-3">
                    <h4 className="font-semibold text-emerald-800 text-lg">
                      Question {(result.detailed_results?.findIndex(q => q.questionId === questionResult.questionId) ?? -1) + 1}
                    </h4>
                    <span className="px-3 py-1 rounded-full text-sm font-bold bg-emerald-500 text-white">
                      ✓ Correct
                    </span>
                  </div>
                  
                  <div className="bg-white p-4 rounded-xl mb-3 border border-emerald-200">
                    <p className="text-gray-700 font-medium">{questionResult.question}</p>
                  </div>
                  
                  <div className="flex items-center">
                    <div className="w-6 h-6 bg-emerald-500 rounded-full flex items-center justify-center mr-3">
                      <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <span className="font-semibold text-emerald-700">Your Answer:</span>
                    <span className="ml-2 text-emerald-600 font-bold">
                      Option {String.fromCharCode(65 + questionResult.selectedOption)} ✓
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Improvement tips */}
        {result.improvement_tips && result.improvement_tips.length > 0 && (
          <div className="mb-8">
            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-6 rounded-2xl border-2 border-blue-200 shadow-lg">
              <h3 className="font-bold mb-4 text-xl text-blue-800 flex items-center">
                <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center mr-3">
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                  </svg>
                </div>
                Personalized Study Recommendations
              </h3>
              <ul className="space-y-3">
                {result.improvement_tips.map((tip, index) => (
                  <li key={index} className="flex items-start">
                    <div className="w-2 h-2 bg-blue-500 rounded-full mt-2.5 mr-4 flex-shrink-0"></div>
                    <span className="text-blue-800 font-medium">{tip}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {/* Next steps */}
        <div className="mb-8">
          <div className="bg-gradient-to-br from-yellow-50 to-orange-50 p-6 rounded-2xl border-2 border-yellow-200 shadow-lg">
            <h3 className="font-bold mb-4 text-xl text-yellow-800 flex items-center">
              <div className="w-10 h-10 bg-yellow-500 rounded-full flex items-center justify-center mr-3">
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              Next Steps
            </h3>
            <ul className="space-y-3">
              {result.percentage >= 80 ? (
                <>
                  <li className="flex items-start">
                    <span className="text-2xl mr-3">🎉</span>
                    <span className="text-yellow-800 font-medium">Excellent work! Consider advancing to {student.level === 'Beginner' ? 'Intermediate' : 'Advanced'} level</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-2xl mr-3">🔨</span>
                    <span className="text-yellow-800 font-medium">Try building practical projects using {student.topic}</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-2xl mr-3">📖</span>
                    <span className="text-yellow-800 font-medium">Explore advanced concepts and best practices</span>
                  </li>
                </>
              ) : result.percentage >= 60 ? (
                <>
                  <li className="flex items-start">
                    <span className="text-2xl mr-3">📝</span>
                    <span className="text-yellow-800 font-medium">Review the {incorrectAnswers.length} questions you got wrong above</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-2xl mr-3">💪</span>
                    <span className="text-yellow-800 font-medium">Practice more examples in those specific areas</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-2xl mr-3">🔄</span>
                    <span className="text-yellow-800 font-medium">Retake the test after studying to track improvement</span>
                  </li>
                </>
              ) : (
                <>
                  <li className="flex items-start">
                    <span className="text-2xl mr-3">📚</span>
                    <span className="text-yellow-800 font-medium">Focus on fundamental concepts in {student.topic}</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-2xl mr-3">🎯</span>
                    <span className="text-yellow-800 font-medium">Study each wrong answer above carefully</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-2xl mr-3">⏰</span>
                    <span className="text-yellow-800 font-medium">Take time to understand the basics before retaking</span>
                  </li>
                </>
              )}
            </ul>
          </div>
        </div>

        {/* Action buttons */}
        <div className="flex flex-col sm:flex-row gap-4 mt-8">
          <button 
            onClick={() => navigate("/")}
            className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 text-white py-4 rounded-2xl hover:from-blue-700 hover:to-purple-700 font-bold text-lg shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center space-x-2"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
            <span>Take Another Test</span>
          </button>
          <button 
            onClick={() => navigate("/result")}
            className="flex-1 border-2 border-gray-300 py-4 rounded-2xl hover:bg-gray-50 hover:border-gray-400 font-bold text-lg transition-all duration-300 flex items-center justify-center space-x-2"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            <span>Back to Summary</span>
          </button>
        </div>

        {/* Study tip */}
        <div className="mt-8 p-6 bg-gradient-to-r from-gray-50 to-blue-50 rounded-2xl border-l-4 border-blue-500 shadow-lg">
          <div className="flex items-start">
            <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
              <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
              </svg>
            </div>
            <div>
              <p className="font-bold text-blue-800 mb-1">💡 Study Tip</p>
              <p className="text-blue-700 font-medium">
                Focus most of your study time on the questions you got wrong. Understanding your mistakes is the fastest way to improve!
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default DetailedReport;