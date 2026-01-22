import React, { useState, useEffect } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";

const CreateQuiz = () => {
  const { courseId } = useParams();

  const [courses, setCourses] = useState([]);
  const [selectedCourse, setSelectedCourse] = useState(courseId || "");
  const [quizTitle, setQuizTitle] = useState("");

  // question fields
  const [questionText, setQuestionText] = useState("");
  const [options, setOptions] = useState(["", "", "", ""]);
  const [correctAnswerIndex, setCorrectAnswerIndex] = useState(null);

  // final question list
  const [questions, setQuestions] = useState([]);

 // Fetch courses
useEffect(() => {
  axios
    .get("/api/courses", {
      withCredentials: true, // 🔥 THIS IS THE FIX
    })
    .then((res) => {
      setCourses(res.data.courses || []);
    })
    .catch((err) => {
      console.log(err);
      setCourses([]);
    });
}, []);


  // Add question to quiz
  const addQuestion = () => {
    if (!questionText || options.some((o) => !o) || correctAnswerIndex === null) {
      alert("Please complete all question fields");
      return;
    }

    const newQuestion = {
      question: questionText,
      options: options,
      correctAnswer: correctAnswerIndex, // backend expects number (index)
    };

    setQuestions([...questions, newQuestion]);

    // reset inputs
    setQuestionText("");
    setOptions(["", "", "", ""]);
    setCorrectAnswerIndex(null);
  };

  // Submit complete quiz
  const submitQuiz = () => {
    if (!quizTitle) {
      alert("Please enter quiz title");
      return;
    }
    if (!selectedCourse) {
      alert("Select a course");
      return;
    }
    if (questions.length === 0) {
      alert("Add at least one question");
      return;
    }

   axios.post(
  "http://localhost:8080/api/quiz/create",
  {
    title: quizTitle,
    courseId: selectedCourse,
    questions: questions,
  },
  {
    withCredentials: true, 
  }
);
  }

  return (
    <div style={{ padding: "20px", maxWidth: "750px", margin: "auto" }}>
      <h2>Create Quiz</h2>

      {/* Quiz title */}
      <label>Quiz Title</label>
      <input
        type="text"
        value={quizTitle}
        onChange={(e) => setQuizTitle(e.target.value)}
        placeholder="Enter quiz title"
        style={{ width: "100%", padding: "10px", marginBottom: "20px" }}
      />

      {/* Course selection */}
   <label>Correct Answer (Select Option Number)</label>
<select
  value={correctAnswerIndex ?? ""}
  onChange={(e) => setCorrectAnswerIndex(Number(e.target.value))}
  style={{ width: "100%", padding: "10px", marginBottom: "20px" }}
>
  <option value="">-- Select Correct Option --</option>
  {options.map((o, i) =>
    o.trim() !== "" ? (
      <option key={i} value={i}>
        Option {i + 1}: {o}
      </option>
    ) : null
  )}
</select>

      <h3>Add Question</h3>

      {/* Question text */}
      <label>Question</label>
      <input
        type="text"
        value={questionText}
        onChange={(e) => setQuestionText(e.target.value)}
        placeholder="Enter question"
        style={{ width: "100%", padding: "10px", marginBottom: "20px" }}
      />

      {/* Options input */}
      {options.map((opt, idx) => (
        <input
          key={idx}
          type="text"
          value={opt}
          placeholder={`Option ${idx + 1}`}
          onChange={(e) => {
            const newOptions = [...options];
            newOptions[idx] = e.target.value;
            setOptions(newOptions);
          }}
          style={{ width: "100%", padding: "10px", margin: "5px 0" }}
        />
      ))}

      {/* Correct answer selection */}
      <label>Correct Answer (Select Option Number)</label>
      <select
        value={correctAnswerIndex ?? ""}
        onChange={(e) => setCorrectAnswerIndex(Number(e.target.value))}
        style={{ width: "100%", padding: "10px", marginBottom: "20px" }}
      >
        <option value="">-- Select Correct Option --</option>
        {options.map((o, i) => (
          <option key={i} value={i}>
            Option {i + 1}
          </option>
        ))}
      </select>

      <button
        onClick={addQuestion}
        style={{
          padding: "10px 20px",
          background: "#4caf50",
          color: "white",
        }}
      >
        ➕ Add Question
      </button>

      <hr style={{ margin: "30px 0" }} />

      {/* Preview questions */}
      <h3>Questions Added: {questions.length}</h3>
      <ul>
        {questions.map((q, index) => (
          <li key={index}>
            <strong>{q.question}</strong>
            <ul>
              {q.options.map((op, i) => (
                <li key={i}>
                  {op} {q.correctAnswer === i ? " (Correct)" : ""}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>

      {/* Submit quiz */}
      <button
        onClick={submitQuiz}
        style={{
          padding: "12px 25px",
          background: "#2196f3",
          color: "white",
          marginTop: "20px",
          fontSize: "16px",
        }}
      >
        🚀 Create Quiz
      </button>
    </div>
  );
};

export default CreateQuiz;
