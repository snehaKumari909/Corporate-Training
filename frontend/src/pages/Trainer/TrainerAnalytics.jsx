import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const TrainerAnalytics = () => {
  const [topPerformers, setTopPerformers] = useState([]);

  useEffect(() => {
    fetchTopPerformers();
  }, []);

  const fetchTopPerformers = async () => {
    try {
      const res = await axios.get("/api/analytics/admin/top-performers");
      setTopPerformers(res.data.data || []);
    } catch (error) {
      console.error("Failed to fetch analytics", error);
    }
  };

  return (
    <div className="p-6">
      <h2 className="text-2xl font-semibold mb-6">Trainer Analytics</h2>

      <div className="bg-white shadow rounded p-5">
        <h3 className="text-lg font-medium mb-4">Top Performers</h3>

        {topPerformers.length === 0 ? (
          <p className="text-gray-500">No data available</p>
        ) : (
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={topPerformers}>
              <XAxis dataKey="_id" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="avgScore" fill="#2563eb" />
            </BarChart>
          </ResponsiveContainer>
        )}
      </div>
    </div>
  );
};

export default TrainerAnalytics;
