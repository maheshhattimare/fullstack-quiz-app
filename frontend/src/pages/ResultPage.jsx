import { useLocation, useNavigate } from "react-router-dom";
import { Trophy, CheckCircle2, XCircle, Home, RotateCcw } from "lucide-react";

export default function ResultPage() {
    const { state } = useLocation();
    const navigate = useNavigate();

    if (!state || !state.result) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 flex items-center justify-center p-6">
                <div className="bg-white rounded-2xl shadow-sm p-8 text-center max-w-md border border-gray-100">
                    <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                        <XCircle className="w-8 h-8 text-red-600" />
                    </div>
                    <h1 className="text-2xl font-bold text-gray-900 mb-2">No Result Found</h1>
                    <p className="text-gray-600 mb-6">Unable to load quiz results</p>
                    <button
                        className="px-6 py-3 bg-indigo-600 text-white rounded-xl font-medium hover:bg-indigo-700 transition-all duration-200 flex items-center gap-2 mx-auto"
                        onClick={() => navigate("/")}
                    >
                        <Home className="w-5 h-5" />
                        Go to Home
                    </button>
                </div>
            </div>
        );
    }

    const { score, totalQuestions, results } = state.result;
    const percentage = Math.round((score / totalQuestions) * 100);
    
    const getPerformanceData = () => {
        if (percentage >= 80) return { text: "Excellent!", color: "text-green-600", bg: "bg-green-100", icon: "🎉" };
        if (percentage >= 60) return { text: "Good Job!", color: "text-blue-600", bg: "bg-blue-100", icon: "👍" };
        if (percentage >= 40) return { text: "Not Bad!", color: "text-yellow-600", bg: "bg-yellow-100", icon: "💪" };
        return { text: "Keep Trying!", color: "text-orange-600", bg: "bg-orange-100", icon: "📚" };
    };

    const performance = getPerformanceData();

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 py-12 px-4">
            <div className="max-w-4xl mx-auto">
                {/* Score Card */}
                <div className="bg-white rounded-2xl shadow-sm p-8 mb-8 text-center border border-gray-100">
                    <div className="inline-flex items-center justify-center w-20 h-20 bg-indigo-600 rounded-2xl mb-6">
                        <Trophy className="w-10 h-10 text-white" />
                    </div>
                    
                    <h1 className="text-4xl font-bold text-gray-900 mb-2">Quiz Completed!</h1>
                    
                    <div className={`inline-block px-4 py-2 ${performance.bg} ${performance.color} rounded-xl font-semibold text-lg mb-6`}>
                        {performance.icon} {performance.text}
                    </div>

                    <div className="flex items-center justify-center gap-8 mb-6">
                        <div>
                            <div className="text-5xl font-bold text-indigo-600">{score}</div>
                            <div className="text-gray-600 text-sm mt-1">Correct</div>
                        </div>
                        <div className="text-3xl text-gray-300">/</div>
                        <div>
                            <div className="text-5xl font-bold text-gray-400">{totalQuestions}</div>
                            <div className="text-gray-600 text-sm mt-1">Total</div>
                        </div>
                    </div>

                    <div className="max-w-xs mx-auto">
                        <div className="flex items-center justify-between text-sm text-gray-600 mb-2">
                            <span>Score</span>
                            <span className="font-semibold">{percentage}%</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                            <div
                                className="bg-indigo-600 h-3 rounded-full transition-all duration-500"
                                style={{ width: `${percentage}%` }}
                            />
                        </div>
                    </div>
                </div>

                {/* Answer Review */}
                <div className="mb-8">
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">Answer Review</h2>
                    <div className="space-y-4">
                        {results.map((q, idx) => (
                            <div
                                key={q.questionId}
                                className={`bg-white rounded-2xl shadow-sm p-6 border-2 transition-all ${
                                    q.isCorrect ? "border-green-200" : "border-red-200"
                                }`}
                            >
                                <div className="flex items-start gap-4">
                                    <div className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center ${
                                        q.isCorrect ? "bg-green-100" : "bg-red-100"
                                    }`}>
                                        {q.isCorrect ? (
                                            <CheckCircle2 className="w-6 h-6 text-green-600" />
                                        ) : (
                                            <XCircle className="w-6 h-6 text-red-600" />
                                        )}
                                    </div>

                                    <div className="flex-1">
                                        <div className="flex items-start justify-between mb-3">
                                            <h3 className="text-lg font-semibold text-gray-900 pr-4">
                                                Q{idx + 1}. {q.questionText}
                                            </h3>
                                            <span className={`inline-block px-3 py-1 rounded-lg text-sm font-medium whitespace-nowrap ${
                                                q.isCorrect ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"
                                            }`}>
                                                {q.isCorrect ? "Correct" : "Incorrect"}
                                            </span>
                                        </div>

                                        <div className="space-y-2">
                                            <div className="flex items-center gap-2 text-gray-700">
                                                <span className="text-sm font-medium text-gray-500">Your answer:</span>
                                                <span className="font-medium">
                                                    {q.selectedOptionIndex !== undefined 
                                                        ? `Option ${q.selectedOptionIndex + 1}`
                                                        : "Not answered"}
                                                </span>
                                            </div>

                                            {!q.isCorrect && (
                                                <div className="flex items-center gap-2 text-green-700">
                                                    <span className="text-sm font-medium text-gray-500">Correct answer:</span>
                                                    <span className="font-medium">Option {q.correctOptionIndex + 1}</span>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Actions */}
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <button
                        className="px-6 py-3 bg-white border-2 border-indigo-200 text-indigo-600 rounded-xl font-medium hover:bg-indigo-50 transition-all duration-200 flex items-center justify-center gap-2"
                        onClick={() => navigate("/")}
                    >
                        <Home className="w-5 h-5" />
                        Back to Home
                    </button>
                    <button
                        className="px-6 py-3 bg-indigo-600 text-white rounded-xl font-medium hover:bg-indigo-700 transition-all duration-200 flex items-center justify-center gap-2"
                        onClick={() => navigate("/")}
                    >
                        <RotateCcw className="w-5 h-5" />
                        Take Another Quiz
                    </button>
                </div>
            </div>
        </div>
    );
}