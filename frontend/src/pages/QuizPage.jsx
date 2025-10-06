import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Clock, ChevronLeft, ChevronRight, Send, AlertCircle } from "lucide-react";
import API from "../api/api";

export default function QuizPage() {
  const { quizId } = useParams();
  const navigate = useNavigate();

  const savedAnswers = JSON.parse(localStorage.getItem(`quiz_${quizId}_answers`)) || {};
  const savedIndex = Number(localStorage.getItem(`quiz_${quizId}_currentQIndex`)) || 0;

  const [quiz, setQuiz] = useState(null);
  const [currentQIndex, setCurrentQIndex] = useState(savedIndex);
  const [answers, setAnswers] = useState(savedAnswers);

  const TOTAL_TIME = 120;
  const [timeLeft, setTimeLeft] = useState(TOTAL_TIME);

  useEffect(() => {
    const fetchQuiz = async () => {
      try {
        const res = await API.get(`/quizzes/${quizId}/questions`);
        const questions = res.data.questions || res.data;
        setQuiz({ ...res.data, questions });
      } catch (err) {
        console.error(err);
      }
    };
    fetchQuiz();
  }, [quizId]);

  useEffect(() => {
    if (!quiz) return;

    if (timeLeft <= 0) {
      handleSubmit();
      return;
    }

    const timerId = setInterval(() => {
      setTimeLeft(prev => prev - 1);
    }, 1000);

    return () => clearInterval(timerId);
  }, [timeLeft, quiz]);

  useEffect(() => {
    localStorage.setItem(`quiz_${quizId}_answers`, JSON.stringify(answers));
    localStorage.setItem(`quiz_${quizId}_currentQIndex`, currentQIndex);
  }, [answers, currentQIndex, quizId]);

  if (!quiz || !quiz.questions) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 flex items-center justify-center">
        <div className="animate-pulse text-indigo-600 text-lg">Loading quiz...</div>
      </div>
    );
  }

  const question = quiz.questions[currentQIndex];

  const handleOptionSelect = (index) => {
    setAnswers(prev => ({ ...prev, [question._id]: index }));
  };

  const handleNext = () => {
    if (currentQIndex < quiz.questions.length - 1) setCurrentQIndex(prev => prev + 1);
  };

  const handlePrev = () => {
    if (currentQIndex > 0) setCurrentQIndex(prev => prev - 1);
  };

  const handleSubmit = async () => {
    const payload = {
      answers: Object.entries(answers).map(([questionId, selectedOptionIndex]) => ({
        questionId,
        selectedOptionIndex,
      })),
    };

    try {
      const res = await API.post(`/quizzes/${quizId}/submit`, payload);

      localStorage.removeItem(`quiz_${quizId}_answers`);
      localStorage.removeItem(`quiz_${quizId}_currentQIndex`);

      navigate("/result", { state: { result: res.data } });
    } catch (err) {
      console.error(err);
    }
  };

  const minutes = String(Math.floor(timeLeft / 60)).padStart(2, "0");
  const seconds = String(timeLeft % 60).padStart(2, "0");
  const isTimeCritical = timeLeft <= 30;

  const answeredCount = Object.keys(answers).length;
  const progress = (answeredCount / quiz.questions.length) * 100;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 py-8 px-4">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-2xl shadow-sm p-6 mb-6 border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-2xl font-bold text-gray-900">{quiz.title}</h1>
            <div className={`flex items-center gap-2 px-4 py-2 rounded-xl font-semibold ${
              isTimeCritical ? "bg-red-100 text-red-700" : "bg-indigo-100 text-indigo-700"
            }`}>
              <Clock className="w-5 h-5" />
              <span>{minutes}:{seconds}</span>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm text-gray-600">
              <span>Progress</span>
              <span>{answeredCount} of {quiz.questions.length} answered</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
              <div 
                className="bg-indigo-600 h-2 rounded-full transition-all duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </div>

        {/* Question Card */}
        <div className="bg-white rounded-2xl shadow-sm p-8 mb-6 border border-gray-100">
          <div className="mb-6">
            <div className="inline-block px-3 py-1 bg-indigo-100 text-indigo-700 rounded-lg text-sm font-medium mb-4">
              Question {currentQIndex + 1} of {quiz.questions.length}
            </div>
            <h2 className="text-xl font-semibold text-gray-900 leading-relaxed">
              {question.text || question.questionText}
            </h2>
          </div>

          {/* Options */}
          <div className="space-y-3">
            {question.options.map((option, idx) => {
              const isSelected = answers[question._id] === idx;
              return (
                <button
                  key={idx}
                  className={`w-full p-4 rounded-xl text-left transition-all duration-200 border-2 ${
                    isSelected
                      ? "border-indigo-600 bg-indigo-50 text-indigo-900"
                      : "border-gray-200 bg-white hover:border-indigo-200 hover:bg-indigo-50/50"
                  }`}
                  onClick={() => handleOptionSelect(idx)}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all ${
                      isSelected ? "border-indigo-600 bg-indigo-600" : "border-gray-300"
                    }`}>
                      {isSelected && (
                        <div className="w-2 h-2 bg-white rounded-full" />
                      )}
                    </div>
                    <span className="flex-1 font-medium">{option}</span>
                  </div>
                </button>
              );
            })}
          </div>

          {answers[question._id] === undefined && (
            <div className="mt-4 flex items-center gap-2 text-amber-700 text-sm bg-amber-50 p-3 rounded-lg">
              <AlertCircle className="w-4 h-4" />
              <span>Please select an option to continue</span>
            </div>
          )}
        </div>

        {/* Navigation */}
        <div className="flex items-center justify-between gap-4">
          <button
            className="px-6 py-3 bg-white border-2 border-gray-200 text-gray-700 rounded-xl font-medium transition-all duration-200 hover:border-gray-300 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
            onClick={handlePrev}
            disabled={currentQIndex === 0}
          >
            <ChevronLeft className="w-5 h-5" />
            Previous
          </button>

          {currentQIndex < quiz.questions.length - 1 ? (
            <button
              className="px-6 py-3 bg-indigo-600 text-white rounded-xl font-medium transition-all duration-200 hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
              onClick={handleNext}
              disabled={answers[question._id] === undefined}
            >
              Next
              <ChevronRight className="w-5 h-5" />
            </button>
          ) : (
            <button
              className="px-6 py-3 bg-green-600 text-white rounded-xl font-medium transition-all duration-200 hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
              onClick={handleSubmit}
              disabled={answers[question._id] === undefined}
            >
              Submit Quiz
              <Send className="w-5 h-5" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}