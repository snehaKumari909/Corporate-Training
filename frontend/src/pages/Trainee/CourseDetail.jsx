import React from "react";
import { FileText } from "lucide-react";

const CourseContent = () => {
  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-4 flex gap-2 items-center">
        <FileText /> Course Content
      </h1>

      <ul className="space-y-4">
        {[1, 2, 3].map((mod) => (
          <li
            key={mod}
            className="bg-white p-4 rounded-xl shadow hover:shadow-lg transition"
          >
            <h2 className="font-semibold text-lg">Module {mod}</h2>
            <p className="text-sm text-gray-600">
              Description for module {mod}...
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default CourseContent;
