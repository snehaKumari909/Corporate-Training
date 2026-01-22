import React, { useEffect, useState } from "react";
import axios from "axios";

import {
  BarElement,
  CategoryScale,
  Chart as ChartJS,
  LinearScale,
  Tooltip,
  Legend,
} from "chart.js";
import { Bar } from "react-chartjs-2";

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend);

const TrainerQuizAnalytics = () => {
  const [quizzes, setQuizzes] = useState([]);
  const [selectedQuiz, setSelectedQuiz] = useState("");
  const [scores, setScores] = useState([]);
  const [loadingQuizzes, setLoadingQuizzes] = useState(true);
  const [loadingScores, setLoadingScores] = useState(false);

  // 🔹 Fetch trainer quizzes
  useEffect(() => {
    setLoadingQuizzes(true);

    axios
      .get("/api/quiz/trainer", {
        withCredentials: true, 
      })
      .then((res) => {
        setQuizzes(res.data.quizzes || []);
      })
      .catch((err) => {
        console.error("Failed to load quizzes", err);
        setQuizzes([]);
      })
      .finally(() => setLoadingQuizzes(false));
  }, []);

  // 🔹 Fetch scores when quiz is selected
  useEffect(() => {
    if (!selectedQuiz) {
      setScores([]);
      return;
    }

    setLoadingScores(true);

    axios
      .get(`/api/quiz/scores/${selectedQuiz}`, {
        withCredentials: true, // ✅ FIXED
      })
      .then((res) => {
        setScores(
          Array.isArray(res.data.submissions) ? res.data.submissions : []
        );
      })
      .catch((err) => {
        console.error("Failed to load scores", err);
        setScores([]);
      })
      .finally(() => setLoadingScores(false));
  }, [selectedQuiz]);

  const chartData = {
    labels: scores.map(
      (s) => s.traineeId?.name || "Unknown Trainee"
    ),
    datasets: [
      {
        label: "Score",
        data: scores.map((s) => s.score || 0),
        backgroundColor: "#2563eb",
      },
    ],
  };

  return (
    <div className="p-6">
      <h2 className="text-xl font-semibold mb-4">Quiz Analytics</h2>

      {/* Quiz Selector */}
      {loadingQuizzes ? (
        <p>Loading quizzes...</p>
      ) : (
        <select
          className="border p-2 rounded mb-6"
          value={selectedQuiz}
          onChange={(e) => setSelectedQuiz(e.target.value)}
        >
          <option value="">Select Quiz</option>
          {quizzes.map((q) => (
            <option key={q._id} value={q._id}>
              {q.title}
            </option>
          ))}
        </select>
      )}

      {/* Loading Scores */}
      {loadingScores && <p>Loading scores...</p>}

      {/* Chart */}
      {!loadingScores && scores.length > 0 && (
        <Bar data={chartData} />
      )}

      {/* Empty State */}
      {!loadingScores && selectedQuiz && scores.length === 0 && (
        <p>No scores available for this quiz.</p>
      )}
    </div>
  );
};

export default TrainerQuizAnalytics;
