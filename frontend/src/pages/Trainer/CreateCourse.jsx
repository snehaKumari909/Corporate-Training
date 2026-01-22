import { useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { BookPlus } from "lucide-react";

const CreateCourse = () => {
  const [courseData, setCourseData] = useState({
    title: "",
    description: "",
    category: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setCourseData({ ...courseData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const token = localStorage.getItem("token");
      await axios.post(
        "http://localhost:8080/api/courses/create",
        courseData,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      toast.success("✅ Course created successfully!");
      setCourseData({ title: "", description: "", category: "" });
    } catch (err) {
      toast.error(err.response?.data?.message || "Error creating course");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center p-6 bg-gradient-to-br from-orange-100 via-white to-orange-50 overflow-hidden">
      {/* === Soft Background Blobs === */}
      <div className="absolute inset-0 overflow-hidden -z-10">
        <div className="absolute w-[500px] h-[500px] bg-orange-300/30 rounded-full blur-[100px] top-[-100px] left-[-100px] animate-pulse"></div>
        <div className="absolute w-[450px] h-[450px] bg-yellow-200/30 rounded-full blur-[120px] bottom-[-150px] right-[-100px] animate-pulse delay-300"></div>
      </div>

      {/* === Main Card === */}
      <div className="w-full max-w-lg bg-white/90 backdrop-blur-md shadow-2xl rounded-2xl p-8 transition-all duration-300 hover:shadow-orange-200">
        {/* Header */}
        <div className="text-center mb-6">
          <div className="flex justify-center mb-3">
            <div className="bg-orange-100 p-3 rounded-full shadow-inner">
              <BookPlus className="w-8 h-8 text-orange-600" />
            </div>
          </div>
          <h1 className="text-3xl font-extrabold text-gray-800 tracking-tight">
            Create New Course
          </h1>
          <p className="text-gray-500 text-sm mt-2">
            Fill in the details below to add a new course.
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Title */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Course Title
            </label>
            <input
              type="text"
              name="title"
              value={courseData.title}
              onChange={handleChange}
              required
              placeholder="e.g. Introduction to Data Science"
              className="w-full border border-gray-300 focus:border-orange-400 focus:ring-2 focus:ring-orange-100 rounded-lg p-3 text-gray-800 placeholder-gray-400 outline-none transition-all"
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Description
            </label>
            <textarea
              name="description"
              value={courseData.description}
              onChange={handleChange}
              required
              placeholder="Briefly describe what this course covers..."
              className="w-full border border-gray-300 focus:border-orange-400 focus:ring-2 focus:ring-orange-100 rounded-lg p-3 text-gray-800 placeholder-gray-400 outline-none transition-all resize-none"
              rows={4}
            />
          </div>

          {/* Category */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Category
            </label>
            <input
              type="text"
              name="category"
              value={courseData.category}
              onChange={handleChange}
              required
              placeholder="e.g. Web Development"
              className="w-full border border-gray-300 focus:border-orange-400 focus:ring-2 focus:ring-orange-100 rounded-lg p-3 text-gray-800 placeholder-gray-400 outline-none transition-all"
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className={`w-full py-3 rounded-lg font-semibold text-white shadow-md transition-all duration-200 ${
              loading
                ? "bg-orange-300 cursor-not-allowed"
                : "bg-orange-500 hover:bg-orange-600 hover:shadow-lg"
            }`}
          >
            {loading ? "Creating..." : "Create Course"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default CreateCourse;
 