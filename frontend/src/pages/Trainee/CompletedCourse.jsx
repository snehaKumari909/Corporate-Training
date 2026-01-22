import React from "react";
import { CheckCircle } from "lucide-react";

const CompletedCourses = () => {
  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-6 flex gap-2 items-center">
        <CheckCircle /> Completed Courses
      </h1>

      {[1, 2].map((item) => (
        <div key={item} className="bg-white p-5 shadow rounded-xl mb-4">
          <h2 className="font-semibold text-xl">Completed Course {item}</h2>
          <button className="mt-3 px-4 py-2 bg-purple-600 text-white rounded-lg">
            View Certificate
          </button>
        </div>
      ))}
    </div>
  );
};

export default CompletedCourses;
