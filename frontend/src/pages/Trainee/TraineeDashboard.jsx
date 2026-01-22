import React from "react";
import { BookOpen, ClipboardList, Award, Bell, User, HelpCircle } from "lucide-react";
import { useNavigate } from "react-router-dom";

const TraineeDashboard = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white p-8">

      <h1 className="text-3xl font-bold text-gray-800 mb-8">
        Trainee Dashboard
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

        {/* Enrolled Courses */}
        <button
          onClick={() => navigate("/trainee/course/123")}
          className="p-6 bg-white shadow rounded-2xl flex items-center gap-4 hover:shadow-lg transition text-left w-full"
        >
          <div className="p-4 bg-blue-100 rounded-xl">
            <BookOpen className="text-blue-600" size={32} />
          </div>
          <div>
            <h2 className="text-xl font-semibold text-gray-700">Enrolled Courses</h2>
            <p className="text-sm text-gray-500">View all your active courses</p>
          </div>
        </button>

        {/* Assignments */}
        <button
          onClick={() => navigate("/trainee/assignments")}
          className="p-6 bg-white shadow rounded-2xl flex items-center gap-4 hover:shadow-lg transition text-left w-full"
        >
          <div className="p-4 bg-green-100 rounded-xl">
            <ClipboardList className="text-green-600" size={32} />
          </div>
          <div>
            <h2 className="text-xl font-semibold text-gray-700">Assignments</h2>
            <p className="text-sm text-gray-500">Submit and check status</p>
          </div>
        </button>

      {/* Quiz */}
<button
  onClick={() => navigate("/trainee/quiz")}
  className="p-6 bg-white shadow rounded-2xl flex items-center gap-4 hover:shadow-lg transition text-left w-full"
>
  <div className="p-4 bg-indigo-100 rounded-xl">
    <HelpCircle className="text-indigo-600" size={32} />
  </div>
  <div>
    <h2 className="text-xl font-semibold text-gray-700">Quiz</h2>
    <p className="text-sm text-gray-500">Attempt quizzes & check scores</p>
  </div>
</button>

        {/* Certificates */}
        <button
          onClick={() => navigate("/trainee/certificates")}
          className="p-6 bg-white shadow rounded-2xl flex items-center gap-4 hover:shadow-lg transition text-left w-full"
        >
          <div className="p-4 bg-yellow-100 rounded-xl">
            <Award className="text-yellow-600" size={32} />
          </div>
          <div>
            <h2 className="text-xl font-semibold text-gray-700">Certificates</h2>
            <p className="text-sm text-gray-500">Download earned certificates</p>
          </div>
        </button>

        {/* Notifications */}
        <button
          onClick={() => navigate("/trainee/notifications")}
          className="p-6 bg-white shadow rounded-2xl flex items-center gap-4 hover:shadow-lg transition text-left w-full"
        >
          <div className="p-4 bg-red-100 rounded-xl">
            <Bell className="text-red-600" size={32} />
          </div>
          <div>
            <h2 className="text-xl font-semibold text-gray-700">Notifications</h2>
            <p className="text-sm text-gray-500">View latest updates</p>
          </div>
        </button>

        {/* Profile */}
        <button
          onClick={() => navigate("/trainee/profile")}
          className="p-6 bg-white shadow rounded-2xl flex items-center gap-4 hover:shadow-lg transition text-left w-full"
        >
          <div className="p-4 bg-purple-100 rounded-xl">
            <User className="text-purple-600" size={32} />
          </div>
          <div>
            <h2 className="text-xl font-semibold text-gray-700">Profile</h2>
            <p className="text-sm text-gray-500">Manage your account</p>
          </div>
        </button>

      </div>
    </div>
  );
};

export default TraineeDashboard;
