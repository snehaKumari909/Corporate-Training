import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  Chart as ChartJS,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend,
} from "chart.js";
import { Bar } from "react-chartjs-2";

ChartJS.register(BarElement, CategoryScale, LinearScale, Tooltip, Legend);

const TrainerQuizScores = () => {
  const [quizId, setQuizId] = useState("");
  const [quizzes, setQuizzes] = useState([]);
  const [scores, setScores] = useState([]);
  const [loadingQuizzes, setLoadingQuizzes] = useState(true);
  const [loadingScores, setLoadingScores] = useState(false);

  // Fetch trainer quizzes
  useEffect(() => {
    setLoadingQuizzes(true);
    axios
      .get("/api/quiz/trainer")
      .then((res) => {
        // Ensure quizzes is always an array
        setQuizzes(Array.isArray(res.data) ? res.data : res.data.quizzes || []);
      })
      .catch((err) => {
        console.error(err);
        setQuizzes([]);
      })
      .finally(() => setLoadingQuizzes(false));
  }, []);

  // Fetch quiz scores
  useEffect(() => {
    if (!quizId) {
      setScores([]);
      return;
    }

    setLoadingScores(true);
    axios
      .get(`/api/quiz/scores/${quizId}`)
      .then((res) => {
        setScores(Array.isArray(res.data.submissions) ? res.data.submissions : []);
      })
      .catch((err) => {
        console.error(err);
        setScores([]);
      })
      .finally(() => setLoadingScores(false));
  }, [quizId]);

  // Bar chart data
  const chartData = {
    labels: scores.map((s) => s.traineeId?.name || "Unknown"),
    datasets: [
      {
        label: "Score",
        data: scores.map((s) => s.score || 0),
        backgroundColor: "#3b82f6",
      },
    ],
  };

  return (
    <div className="p-5">
      <h2 className="text-xl font-semibold mb-4">Quiz Performance</h2>

      {loadingQuizzes ? (
        <p>Loading quizzes...</p>
      ) : (
        <select
          className="border p-2 rounded mb-6"
          value={quizId}
          onChange={(e) => setQuizId(e.target.value)}
        >
          <option value="">Select Quiz</option>
          {quizzes.map((q) => (
            <option key={q._id} value={q._id}>
              {q.title}
            </option>
          ))}
        </select>
      )}

      {loadingScores && <p>Loading scores...</p>}

      {!loadingScores && scores.length > 0 && (
        <div className="bg-white p-4 rounded shadow">
          <Bar data={chartData} />
        </div>
      )}

      {!loadingScores && quizId && scores.length === 0 && (
        <p>No scores available for this quiz.</p>
      )}
    </div>
  );
};

export default TrainerQuizScores;
