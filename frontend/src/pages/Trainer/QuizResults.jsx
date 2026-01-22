import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";

const QuizResults = () => {
  const { quizId } = useParams();
  const [results, setResults] = useState([]);

  useEffect(() => {
    fetchResults();
  }, []);

  const fetchResults = async () => {
    const res = await axios.get(`/api/quizzes/scores/${quizId}`);
    setResults(res.data.submissions);
  };

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-4">Quiz Results</h2>

      <table className="w-full border">
        <thead className="bg-gray-100">
          <tr>
            <th className="p-2">Student</th>
            <th className="p-2">Email</th>
            <th className="p-2">Score</th>
          </tr>
        </thead>

        <tbody>
          {results.map((r) => (
            <tr key={r._id} className="border-t">
              <td className="p-2">{r.traineeId.name}</td>
              <td className="p-2">{r.traineeId.email}</td>
              <td className="p-2 font-semibold">{r.score}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default QuizResults;
