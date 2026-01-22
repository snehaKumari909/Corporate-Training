import React, { useState } from "react";

const TrainerCreateQuizPage = () => {
  const [quizTitle, setQuizTitle] = useState("");
  const [questions, setQuestions] = useState([]);

  const addQuestion = () => {
    setQuestions([
      ...questions,
      {
        question: "",
        options: ["", "", "", ""],
        correctAnswer: 0,
      },
    ]);
  };

  const updateQuestion = (index, field, value) => {
    const updated = [...questions];
    updated[index][field] = value;
    setQuestions(updated);
  };

  const updateOption = (qIndex, optIndex, value) => {
    const updated = [...questions];
    updated[qIndex].options[optIndex] = value;
    setQuestions(updated);
  };

  const saveQuiz = () => {
    const quizData = {
      title: quizTitle,
      questions,
    };

    console.log("Quiz Saved:", quizData); // later call API
    alert("Quiz Created Successfully!");
  };

  return (
    <div className="p-5">
      <h2 className="text-xl font-semibold mb-4">Create Quiz</h2>

      <div className="border p-4 rounded bg-white shadow-sm">
        <label className="font-medium">Quiz Title</label>
        <input
          type="text"
          className="w-full border p-2 rounded mt-1"
          placeholder="Enter quiz title"
          value={quizTitle}
          onChange={(e) => setQuizTitle(e.target.value)}
        />
      </div>

      <div className="mt-6 space-y-6">
        {questions.map((q, qIndex) => (
          <div key={qIndex} className="border p-4 rounded bg-white shadow-sm">
            <input
              type="text"
              className="w-full border p-2 rounded"
              placeholder="Enter question"
              value={q.question}
              onChange={(e) =>
                updateQuestion(qIndex, "question", e.target.value)
              }
            />

            <div className="grid grid-cols-2 gap-3 mt-3">
              {q.options.map((opt, optIndex) => (
                <input
                  key={optIndex}
                  type="text"
                  className="border p-2 rounded"
                  placeholder={`Option ${optIndex + 1}`}
                  value={opt}
                  onChange={(e) =>
                    updateOption(qIndex, optIndex, e.target.value)
                  }
                />
              ))}
            </div>

            <label className="text-sm mt-3 block font-medium">
              Correct Answer
            </label>
            <select
              className="border p-2 rounded"
              value={q.correctAnswer}
              onChange={(e) =>
                updateQuestion(qIndex, "correctAnswer", Number(e.target.value))
              }
            >
              {q.options.map((opt, i) => (
                <option key={i} value={i}>
                  Option {i + 1}
                </option>
              ))}
            </select>
          </div>
        ))}
      </div>

      <button
        onClick={addQuestion}
        className="mt-4 w-full bg-gray-800 text-white p-2 rounded"
      >
        + Add Question
      </button>

      <button
        onClick={saveQuiz}
        className="mt-3 w-full bg-blue-600 text-white p-3 rounded"
      >
        Save Quiz
      </button>
    </div>
  );
};

export default TrainerCreateQuizPage;
