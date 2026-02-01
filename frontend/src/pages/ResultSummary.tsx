import { useNavigate } from "react-router-dom";
import { useEvaluationStore } from "../app/store";

const ResultSummary = () => {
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

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-blue-50 p-6 flex justify-center relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-gradient-to-r from-emerald-300 to-blue-300 rounded-full mix-blend-multiply filter blur-xl opacity-60 animate-blob"></div>
      <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-r from-purple-300 to-pink-300 rounded-full mix-blend-multiply filter blur-xl opacity-60 animate-blob animation-delay-2000"></div>
      <div className="absolute -bottom-8 left-20 w-96 h-96 bg-gradient-to-r from-yellow-300 to-orange-300 rounded-full mix-blend-multiply filter blur-xl opacity-60 animate-blob animation-delay-4000"></div>

      <div className="bg-white/90 backdrop-blur-lg w-full max-w-4xl p-8 rounded-3xl shadow-2xl border border-white/20 relative z-10">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="w-20 h-20 bg-gradient-to-r from-emerald-500 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
            <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent mb-2">
            Assessment Complete!
          </h1>
          <p className="text-gray-600">Here's how you performed</p>
        </div>
        
        {/* Main score display */}
        <div className="text-center mb-8">
          <div className={`inline-flex items-center justify-center w-32 h-32 rounded-full mb-4 shadow-2xl ${
            result.score >= 8 ? 'bg-gradient-to-r from-emerald-400 to-green-500' :
            result.score >= 6 ? 'bg-gradient-to-r from-yellow-400 to-orange-500' :
            result.score >= 4 ? 'bg-gradient-to-r from-orange-400 to-red-500' :
            'bg-gradient-to-r from-red-400 to-pink-500'
          }`}>
            <div className="text-center">
              <div className="text-4xl font-bold text-white">{result.score}</div>
              <div className="text-sm text-white/90">/10</div>
            </div>
          </div>
          <p className="text-lg font-semibold text-gray-700 mb-2">Overall Score</p>
          <p className="text-gray-600">
            {result.correctAnswers} out of {result.totalQuestions} correct ({result.percentage}%)
          </p>
          {result.detailed_results && result.detailed_results.some(q => !q.isCorrect) && (
            <div className="mt-4 inline-flex items-center px-4 py-2 rounded-full text-sm font-medium bg-gradient-to-r from-orange-100 to-red-100 text-orange-800 border border-orange-200">
              <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16c-.77.833.192 2.5 1.732 2.5z" />
              </svg>
              {result.detailed_results.filter(q => !q.isCorrect).length} question(s) to review
            </div>
          )}
        </div>

        {/* Score breakdown */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <div className={`p-6 rounded-2xl shadow-lg border-2 ${
            result.concept_clarity >= 8 ? 'border-emerald-200 bg-gradient-to-br from-emerald-50 to-green-50' :
            result.concept_clarity >= 6 ? 'border-yellow-200 bg-gradient-to-br from-yellow-50 to-orange-50' :
            result.concept_clarity >= 4 ? 'border-orange-200 bg-gradient-to-br from-orange-50 to-red-50' :
            'border-red-200 bg-gradient-to-br from-red-50 to-pink-50'
          }`}>
            <div className="text-center">
              <div className={`text-3xl font-bold mb-2 ${getScoreColor(result.concept_clarity)}`}>
                {result.concept_clarity}/10
              </div>
              <p className="text-sm font-semibold text-gray-700">Concept Clarity</p>
              <p className="text-xs text-gray-500 mt-1">Understanding of fundamentals</p>
            </div>
          </div>
          <div className={`p-6 rounded-2xl shadow-lg border-2 ${
            result.accuracy >= 8 ? 'border-emerald-200 bg-gradient-to-br from-emerald-50 to-green-50' :
            result.accuracy >= 6 ? 'border-yellow-200 bg-gradient-to-br from-yellow-50 to-orange-50' :
            result.accuracy >= 4 ? 'border-orange-200 bg-gradient-to-br from-orange-50 to-red-50' :
            'border-red-200 bg-gradient-to-br from-red-50 to-pink-50'
          }`}>
            <div className="text-center">
              <div className={`text-3xl font-bold mb-2 ${getScoreColor(result.accuracy)}`}>
                {result.accuracy}/10
              </div>
              <p className="text-sm font-semibold text-gray-700">Accuracy</p>
              <p className="text-xs text-gray-500 mt-1">Precision in answers</p>
            </div>
          </div>
        </div>

        {/* Student info */}
        <div className="bg-gradient-to-r from-gray-50 to-blue-50 p-6 rounded-2xl mb-8 border border-gray-200">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
            <div>
              <p className="text-sm text-gray-500">Student</p>
              <p className="font-semibold text-gray-800">{student.name}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Topic</p>
              <p className="font-semibold text-gray-800">{student.topic}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Skill Level</p>
              <span className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${
                result.skill_level === 'Advanced' ? 'bg-green-100 text-green-800' :
                result.skill_level === 'Intermediate' ? 'bg-blue-100 text-blue-800' : 
                'bg-orange-100 text-orange-800'
              }`}>
                {result.skill_level}
              </span>
            </div>
          </div>
        </div>

        {/* Performance sections */}
        {result.strengths && result.strengths.length > 0 && (
          <div className="mb-6">
            <div className="bg-gradient-to-r from-emerald-50 to-green-50 p-6 rounded-2xl border-2 border-emerald-200">
              <h3 className="font-bold mb-3 text-emerald-800 flex items-center">
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                Strengths
              </h3>
              <ul className="space-y-2">
                {result.strengths.map((strength, index) => (
                  <li key={index} className="text-sm text-emerald-700 flex items-start">
                    <span className="w-2 h-2 bg-emerald-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    {strength}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {result.weaknesses && result.weaknesses.length > 0 && (
          <div className="mb-6">
            <div className="bg-gradient-to-r from-red-50 to-pink-50 p-6 rounded-2xl border-2 border-red-200">
              <h3 className="font-bold mb-3 text-red-800 flex items-center">
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16c-.77.833.192 2.5 1.732 2.5z" />
                </svg>
                Areas for Improvement
              </h3>
              <ul className="space-y-2 mb-4">
                {result.weaknesses.map((weakness, index) => (
                  <li key={index} className="text-sm text-red-700 flex items-start">
                    <span className="w-2 h-2 bg-red-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    {weakness}
                  </li>
                ))}
              </ul>
              {result.detailed_results && result.detailed_results.some(q => !q.isCorrect) && (
                <div className="p-4 bg-red-100 rounded-xl border border-red-200">
                  <p className="text-sm text-red-800">
                    <span className="font-semibold">
                      You got {result.detailed_results.filter(q => !q.isCorrect).length} question(s) wrong.
                    </span>
                    {' '}Click "Review Wrong Answers & Learn" below to see exactly which questions you missed and learn from your mistakes.
                  </p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Quick preview of wrong answers */}
        {result.detailed_results && result.detailed_results.some(q => !q.isCorrect) && (
          <div className="mb-8">
            <div className="bg-gradient-to-r from-orange-50 to-yellow-50 p-6 rounded-2xl border-2 border-orange-200">
              <h3 className="font-bold mb-3 text-orange-800 flex items-center">
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
                Quick Review Preview
              </h3>
              <p className="text-sm text-orange-800 mb-4">
                You missed {result.detailed_results.filter(q => !q.isCorrect).length} question(s). Here's a preview:
              </p>
              <div className="space-y-3">
                {result.detailed_results
                  .filter(q => !q.isCorrect)
                  .slice(0, 2)
                  .map((q) => (
                    <div key={q.questionId} className="bg-white p-4 rounded-xl border border-orange-200 shadow-sm">
                      <p className="font-medium text-gray-800 text-sm mb-2 truncate">
                        Q: {q.question.length > 60 ? q.question.substring(0, 60) + '...' : q.question}
                      </p>
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-red-600 font-medium">
                          Your answer: Option {String.fromCharCode(65 + q.selectedOption)}
                        </span>
                        <span className="text-green-600 font-medium">
                          Correct: Option {String.fromCharCode(65 + q.correctOption)}
                        </span>
                      </div>
                    </div>
                  ))}
                {result.detailed_results.filter(q => !q.isCorrect).length > 2 && (
                  <p className="text-sm text-orange-700 font-medium text-center">
                    + {result.detailed_results.filter(q => !q.isCorrect).length - 2} more question(s) to review
                  </p>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Action buttons */}
        <div className="flex flex-col sm:flex-row gap-4 mt-8">
          <button 
            onClick={() => navigate("/report")}
            className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 text-white py-4 rounded-2xl hover:from-blue-700 hover:to-purple-700 transition-all duration-300 shadow-lg hover:shadow-xl font-semibold flex items-center justify-center space-x-2"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            <span>
              {result.detailed_results && result.detailed_results.some(q => !q.isCorrect) 
                ? "Review Wrong Answers & Learn" 
                : "View Detailed Report"
              }
            </span>
          </button>
          <button 
            onClick={() => navigate("/")}
            className="flex-1 border-2 border-gray-300 py-4 rounded-2xl hover:bg-gray-50 hover:border-gray-400 transition-all duration-300 font-semibold flex items-center justify-center space-x-2"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
            <span>Start New Assessment</span>
          </button>
        </div>
      </div>
    </div>
  );
}

export default ResultSummary;