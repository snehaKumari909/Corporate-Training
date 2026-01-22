import React, { useEffect, useState } from "react";
import axios from "axios";

const TrainerEnrollments = () => {
  const [enrollments, setEnrollments] = useState([]);

  useEffect(() => {
    fetchPending();
  }, []);

  const fetchPending = async () => {
    const res = await axios.get("/api/enrollments/pending");
    setEnrollments(res.data.enrollments || []);
  };

  const approveEnrollment = async (id) => {
    await axios.put(`/api/enrollments/approve/${id}`);
    fetchPending();
  };

  return (
    <div className="p-5">
      <h2 className="text-xl font-semibold mb-4">Pending Enrollments</h2>

      <table className="w-full border">
        <thead className="bg-gray-100">
          <tr>
            <th className="p-2">Trainee</th>
            <th className="p-2">Course</th>
            <th className="p-2">Action</th>
          </tr>
        </thead>

        <tbody>
          {enrollments.map((e) => (
            <tr key={e._id} className="border-t">
              <td className="p-2">{e.user.name}</td>
              <td className="p-2">{e.course.title}</td>
              <td className="p-2">
                <button
                  onClick={() => approveEnrollment(e._id)}
                  className="bg-green-600 text-white px-3 py-1 rounded"
                >
                  Approve
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default TrainerEnrollments;
