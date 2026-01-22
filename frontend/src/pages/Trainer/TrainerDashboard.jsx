import React from "react";
import { Link } from "react-router-dom";
import {
  BookOpen,
  PlusCircle,
  ClipboardCheck,
  BarChart3,
  FileQuestion
} from "lucide-react";

const TrainerDashboard = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-white p-10">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-extrabold text-gray-800 mb-2">
          Trainer Dashboard
        </h1>
        <p className="text-gray-600 text-lg">
          Manage courses, quizzes, and trainee performance.
        </p>
      </div>

      {/* Dashboard Cards */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        
        {/* My Courses */}
        <div className="group bg-white border border-orange-100 p-8 rounded-2xl shadow-sm hover:shadow-lg hover:scale-105 transition-all text-center">
          <div className="flex justify-center mb-4">
            <div className="bg-orange-100 p-4 rounded-full">
              <BookOpen className="w-8 h-8 text-orange-600" />
            </div>
          </div>
          <h2 className="text-xl font-semibold mb-2">My Courses</h2>
          <p className="text-gray-600 mb-4">
            Manage and update your courses.
          </p>
          <Link
            to="/trainer/my-courses"
            className="inline-block bg-orange-500 text-white px-5 py-2.5 rounded-lg"
          >
            View Courses
          </Link>
        </div>

        {/* Create Course */}
        <div className="group bg-white border border-green-100 p-8 rounded-2xl shadow-sm hover:shadow-lg hover:scale-105 transition-all text-center">
          <div className="flex justify-center mb-4">
            <div className="bg-green-100 p-4 rounded-full">
              <PlusCircle className="w-8 h-8 text-green-600" />
            </div>
          </div>
          <h2 className="text-xl font-semibold mb-2">Create Course</h2>
          <p className="text-gray-600 mb-4">
            Add new training content.
          </p>
          <Link
            to="/trainer/create-course"
            className="inline-block bg-green-500 text-white px-5 py-2.5 rounded-lg"
          >
            Create
          </Link>
        </div>

        {/* Manage Quizzes */}
        <div className="group bg-white border border-purple-100 p-8 rounded-2xl shadow-sm hover:shadow-lg hover:scale-105 transition-all text-center">
          <div className="flex justify-center mb-4">
            <div className="bg-purple-100 p-4 rounded-full">
              <FileQuestion className="w-8 h-8 text-purple-600" />
            </div>
          </div>
          <h2 className="text-xl font-semibold mb-2">Manage Quizzes</h2>
          <p className="text-gray-600 mb-4">
            Create, publish & view quizzes.
          </p>
          <Link
            to="/trainer/quizzes"
            className="inline-block bg-purple-500 text-white px-5 py-2.5 rounded-lg"
          >
            Open Quizzes
          </Link>
        </div>

        {/* Quiz Analytics */}
        <div className="group bg-white border border-blue-100 p-8 rounded-2xl shadow-sm hover:shadow-lg hover:scale-105 transition-all text-center">
          <div className="flex justify-center mb-4">
            <div className="bg-blue-100 p-4 rounded-full">
              <BarChart3 className="w-8 h-8 text-blue-600" />
            </div>
          </div>
          <h2 className="text-xl font-semibold mb-2">Quiz Analytics</h2>
          <p className="text-gray-600 mb-4">
            Track scores & performance.
          </p>
          <Link
            to="/trainer/analytics"
            className="inline-block bg-blue-500 text-white px-5 py-2.5 rounded-lg"
          >
            View Analytics
          </Link>
        </div>

        {/* Evaluate Assignments */}
        <div className="group bg-white border border-indigo-100 p-8 rounded-2xl shadow-sm hover:shadow-lg hover:scale-105 transition-all text-center">
          <div className="flex justify-center mb-4">
            <div className="bg-indigo-100 p-4 rounded-full">
              <ClipboardCheck className="w-8 h-8 text-indigo-600" />
            </div>
          </div>
          <h2 className="text-xl font-semibold mb-2">Evaluate</h2>
          <p className="text-gray-600 mb-4">
            Review trainee submissions.
          </p>
          <Link
            to="/trainer/evaluate"
            className="inline-block bg-indigo-500 text-white px-5 py-2.5 rounded-lg"
          >
            Evaluate
          </Link>
        </div>

      </div>
    </div>
  );
};

export default TrainerDashboard;
