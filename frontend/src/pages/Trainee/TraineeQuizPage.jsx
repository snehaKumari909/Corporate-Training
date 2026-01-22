import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";

const TraineeQuizPage = () => {
  const { id } = useParams(); // quizId

  const [quiz, setQuiz] = useState(null);
  const [answers, setAnswers] = useState([]);
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(null);
  const [loading, setLoading] = useState(true);

  const token = localStorage.getItem("token");

  // ==========================
  // FETCH QUIZ
  // ==========================
 useEffect(() => {
  const fetchQuiz = async () => {
    try {
      const res = await axios.get(`/api/quiz/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      console.log("QUIZ RESPONSE 👉", res.data);

      if (!res.data || !res.data.quiz) {
        throw new Error("Invalid quiz response");
      }

      const quizData = res.data.quiz;

      if (!Array.isArray(quizData.questions)) {
        throw new Error("Quiz questions not found");
      }

      setQuiz(quizData);
      setAnswers(new Array(quizData.questions.length).fill(null));
    } catch (error) {
      console.error("Error fetching quiz:", error.message);
    } finally {
      setLoading(false);
    }
  };

  fetchQuiz();
}, [id, token]);



  // ==========================
  // HANDLE OPTION SELECT
  // ==========================
  const handleOptionSelect = (qIndex, optionIndex) => {
    const updatedAnswers = [...answers];
    updatedAnswers[qIndex] = optionIndex;
    setAnswers(updatedAnswers);
  };

  // ==========================
  // SUBMIT QUIZ
  // ==========================
  const handleSubmit = async () => {
    try {
      const res = await axios.post(
        `/api/quiz/quiz/${id}/submit`,
        { answers },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setScore(res.data.score);
      setSubmitted(true);
    } catch (error) {
      console.error("Submit error:", error.response?.data || error);
    }
  };

  // ==========================
  // UI STATES
  // ==========================
  if (loading) return <p className="text-center mt-10">Loading quiz...</p>;
  if (!quiz) return <p className="text-center mt-10">Quiz not found</p>;

  return (
    <div className="p-5 max-w-3xl mx-auto">
      <h2 className="text-xl font-semibold mb-4">{quiz.title}</h2>

      <div className="space-y-5">
        {quiz.questions.map((q, qIndex) => (
          <div
            key={qIndex}
            className="border border-gray-300 rounded-md p-4 bg-white shadow-sm"
          >
            <p className="font-medium mb-3">
              {qIndex + 1}. {q.question}
            </p>

            <div className="grid gap-2">
              {q.options.map((opt, optIndex) => (
                <label
                  key={optIndex}
                  className={`p-2 border rounded cursor-pointer ${
                    answers[qIndex] === optIndex
                      ? "border-blue-600 bg-blue-50"
                      : "border-gray-300"
                  }`}
                >
                  <input
                    type="radio"
                    name={`question-${qIndex}`}
                    className="mr-2"
                    checked={answers[qIndex] === optIndex}
                    onChange={() =>
                      handleOptionSelect(qIndex, optIndex)
                    }
                  />
                  {opt}
                </label>
              ))}
            </div>
          </div>
        ))}
      </div>

      {!submitted ? (
        <button
          onClick={handleSubmit}
          className="mt-6 w-full bg-blue-600 text-white p-3 rounded-md"
        >
          Submit Quiz
        </button>
      ) : (
        <div className="mt-6 text-center">
          <p className="text-green-600 text-lg font-semibold">
            Quiz Submitted Successfully!
          </p>
          <p className="text-lg mt-2">
            Your Score: <b>{score}</b> / {quiz.questions.length}
          </p>
        </div>
      )}
    </div>
  );
};

export default TraineeQuizPage;
