import React, { useState } from "react";
import axios from "axios";
import { ClipboardList } from "lucide-react";

const TraineeAssignments = () => {
  const [selectedFile, setSelectedFile] = useState(null);

  const handleFileChange = (e) => {
    setSelectedFile(e.target.files[0]);
  };

  const uploadAssignment = async (id) => {
    if (!selectedFile) {
      alert("Please select a file first!");
      return;
    }

    const formData = new FormData();
    formData.append("file", selectedFile);
    formData.append("assignmentId", id);

    try {
      const res = await axios.post(
        "http://localhost:5000/api/assignments/upload",
        formData,
        {
          headers: { "Content-Type": "multipart/form-data" },
        }
      );

      alert("Upload successful!");
      console.log(res.data);
    } catch (error) {
      console.error(error);
      alert("Upload failed");
    }
  };

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold flex gap-2 items-center mb-6">
        <ClipboardList /> Assignments
      </h1>

      {[1, 2, 3].map((item) => (
        <div key={item} className="bg-white p-5 shadow rounded-xl mb-5">
          <h2 className="font-semibold text-xl">Assignment {item}</h2>

          {/* File chooser */}
          <input
            type="file"
            className="mt-3"
            onChange={handleFileChange}
          />

          {/* Upload Button */}
          <button
            onClick={() => uploadAssignment(item)}
            className="mt-4 px-4 py-2 bg-green-600 text-white rounded-lg"
          >
            Upload Submission
          </button>
        </div>
      ))}
    </div>
  );
};

export default TraineeAssignments;
