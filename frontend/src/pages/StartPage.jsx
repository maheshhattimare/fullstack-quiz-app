import {useEffect, useState} from "react";
import {ChevronRight, BookOpen} from "lucide-react";
import API from "../api/api";
import {useNavigate} from "react-router-dom";

export default function StartPage() {
    const [quizzes, setQuizzes] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate(); // Your existing navigation

    useEffect(() => {
        const fetchQuizzes = async () => {
            try {
                const res = await API.get("/quizzes");
                setQuizzes(res.data);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchQuizzes();
    }, []);

    if (loading) {
        return (<div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 flex items-center justify-center">
            <div className="animate-pulse text-indigo-600 text-lg">Loading quizzes...</div>
        </div>);
    }

    return (<div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 py-12 px-4">
        <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-indigo-600 rounded-2xl mb-4">
                    <BookOpen className="w-8 h-8 text-white"/>
                </div>
                <h1 className="text-4xl font-bold text-gray-900 mb-2">Choose Your Quiz</h1>
                <p className="text-gray-600">Select a quiz below to test your knowledge</p>
            </div>

            {
            quizzes.length === 0 ? (<div className="text-center py-12 bg-white rounded-2xl shadow-sm">
                <p className="text-gray-500">No quizzes available at the moment</p>
            </div>) : (<div className="grid gap-4"> {
                quizzes.map((quiz) => (<div key={
                        quiz._id
                    }
                    className="bg-white rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 p-6 border border-gray-100 group">
                    <div className="flex items-center justify-between">
                        <div className="flex-1">
                            <h2 className="text-xl font-semibold text-gray-900 mb-1"> {
                                quiz.title
                            } </h2>
                            {
                            quiz.description && (<p className="text-gray-600 text-sm"> {
                                quiz.description
                            }</p>)
                        } </div>
                        <button className="ml-4 px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-medium transition-all duration-200 flex items-center gap-2 group-hover:gap-3"
                            onClick={
                                () => {
                                    navigate(`/quiz/${
                                        quiz._id
                                    }`)
                                }
                        }>
                            Start Quiz
                            <ChevronRight className="w-5 h-5"/>
                        </button>
                    </div>
                </div>))
            } </div>)
        } </div>
    </div>);
}
