import { useState, useEffect } from "react";
import { useEvaluationStore } from "../app/store";

const MCQCard = () => {
  const { 
    getCurrentQuestion, 
    getAnswerForQuestion, 
    addAnswer,
    currentQuestionIndex,
    questions
  } = useEvaluationStore();
  
  const currentQuestion = getCurrentQuestion();
  const [selectedOption, setSelectedOption] = useState<number | null>(null);

  // Update selected option when question changes
  useEffect(() => {
    if (currentQuestion) {
      const savedAnswer = getAnswerForQuestion(currentQuestion.id);
      setSelectedOption(savedAnswer);
    }
  }, [currentQuestion?.id, getAnswerForQuestion]);

  if (!currentQuestion) {
    return (
      <div className="text-center py-8">
        <p className="text-gray-500">No question available</p>
      </div>
    );
  }

  const handleOptionSelect = (optionIndex: number) => {
    setSelectedOption(optionIndex);
    addAnswer({
      questionId: currentQuestion.id,
      selectedOption: optionIndex
    });
  };

  return (
    <div className="space-y-8">
      <div className="mb-8">
        <div className="bg-gradient-to-r from-indigo-50 to-purple-50 p-6 rounded-2xl border border-indigo-100 mb-6">
          <h2 className="text-xl font-semibold text-gray-800 leading-relaxed">
            {currentQuestion.question}
          </h2>
        </div>
        
        <div className="space-y-4">
          {currentQuestion.options.map((option, index) => (
            <label
              key={index}
              className={`group flex items-center p-5 border-2 rounded-2xl cursor-pointer transition-all duration-300 transform hover:scale-[1.02] ${
                selectedOption === index
                  ? 'border-blue-500 bg-gradient-to-r from-blue-50 to-indigo-50 shadow-lg shadow-blue-100'
                  : 'border-gray-200 hover:border-blue-300 hover:bg-gray-50 hover:shadow-md'
              }`}
            >
              <div className="relative mr-4">
                <input
                  type="radio"
                  name={`question-${currentQuestion.id}`}
                  value={index}
                  checked={selectedOption === index}
                  onChange={() => handleOptionSelect(index)}
                  className="sr-only"
                />
                <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all duration-200 ${
                  selectedOption === index
                    ? 'border-blue-500 bg-blue-500'
                    : 'border-gray-300 group-hover:border-blue-400'
                }`}>
                  {selectedOption === index && (
                    <div className="w-2 h-2 bg-white rounded-full"></div>
                  )}
                </div>
              </div>
              
              <div className="flex items-center flex-1">
                <span className={`text-sm font-bold mr-4 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-200 ${
                  selectedOption === index
                    ? 'bg-blue-500 text-white'
                    : 'bg-gray-100 text-gray-600 group-hover:bg-blue-100 group-hover:text-blue-600'
                }`}>
                  {String.fromCharCode(65 + index)}
                </span>
                <span className={`text-gray-700 font-medium transition-colors duration-200 ${
                  selectedOption === index ? 'text-blue-900' : 'group-hover:text-gray-900'
                }`}>
                  {option}
                </span>
              </div>
            </label>
          ))}
        </div>
      </div>

      <div className="text-center">
        <div className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-gray-100 to-gray-200 rounded-full">
          <div className="w-2 h-2 bg-blue-500 rounded-full mr-2"></div>
          <span className="text-sm font-medium text-gray-600">
            Question {currentQuestionIndex + 1} of {questions.length}
          </span>
        </div>
      </div>
    </div>
  );
};

export default MCQCard;