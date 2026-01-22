import React from "react";
import { User } from "lucide-react";

const TraineeProfile = () => {
  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-6 flex gap-2 items-center">
        <User /> Trainee Profile
      </h1>

      <div className="bg-white p-6 rounded-xl shadow">
        <p><strong>Name:</strong> Sneha</p>
        <p><strong>Email:</strong> trainee@example.com</p>

        <button className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg">
          Edit Profile
        </button>
      </div>
    </div>
  );
};

export default TraineeProfile;

