import { useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";

const UploadContent = () => {
  const { id } = useParams();   // auto receives the course ID
  const [file, setFile] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const token = localStorage.getItem("token");

    const formData = new FormData();
    formData.append("file", file);

    try {
      await axios.post(
        `http://localhost:8080/api/courses/${id}/upload`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
            Authorization: `Bearer ${token}`,
          },
        }
      );

      toast.success("File uploaded successfully!");
    } catch (err) {
      toast.error(err.response?.data?.message || "Upload failed");
    }
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-4 border rounded shadow">
      <h2 className="text-xl font-semibold mb-4">Upload Course Content</h2>
      <p className="text-sm text-gray-600 mb-2">
        Course ID: <b>{id}</b>
      </p>

      <form onSubmit={handleSubmit} className="flex flex-col gap-3">
        <input
          type="file"
          onChange={(e) => setFile(e.target.files[0])}
          required
          className="border p-2 rounded"
        />

        <button type="submit" className="bg-orange-500 text-white p-2 rounded">
          Upload
        </button>
      </form>
    </div>
  );
};

export default UploadContent;
