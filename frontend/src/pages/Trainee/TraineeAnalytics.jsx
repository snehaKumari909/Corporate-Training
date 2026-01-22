import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  BarChart,
  Bar,
} from "recharts";

const TraineeAnalytics = ({ progress, skills }) => {
  return (
    <div className="p-6 space-y-8">
      <h2 className="text-xl font-bold">Learning Progress</h2>

      <LineChart width={600} height={300} data={progress}>
        <XAxis dataKey="createdAt" />
        <YAxis />
        <Tooltip />
        <Line type="monotone" dataKey="score" stroke="#16a34a" />
      </LineChart>

      <h2 className="text-xl font-bold">Skill Proficiency</h2>

      <BarChart width={600} height={300} data={skills}>
        <XAxis dataKey="_id" />
        <YAxis />
        <Tooltip />
        <Bar dataKey="avgScore" fill="#9333ea" />
      </BarChart>
    </div>
  );
};

export default TraineeAnalytics;
