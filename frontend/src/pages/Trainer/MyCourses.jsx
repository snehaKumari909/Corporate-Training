import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function MyCourses() {
  const [courses, setCourses] = useState([]);
  const navigate = useNavigate();

  const fetchCourses = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await axios.get("http://localhost:8080/api/courses", {
        headers: { Authorization: `Bearer ${token}` },
      });

      setCourses(res.data);
    } catch (error) {
      console.log("Error fetching courses:", error);
    }
  };

  useEffect(() => {
    fetchCourses();
  }, []);

  // DELETE COURSE
  const handleDelete = async (id) => {
    if (!confirm("Are you sure you want to delete this course?")) return;

    try {
      const token = localStorage.getItem("token");

      await axios.delete(`http://localhost:8080/api/courses/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      alert("Course deleted!");
      fetchCourses(); // refresh list
    } catch (err) {
      console.log("Delete error:", err);
      alert("Could not delete course.");
    }
  };

  return (
    <div className="p-6">
      <h2 className="text-3xl font-bold mb-6">My Courses</h2>

      {courses.length === 0 ? (
        <p>No courses created yet.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {courses.map((course) => (
            <div key={course._id} className="p-4 shadow rounded bg-white border">
              <h3 className="text-xl font-semibold">{course.title}</h3>
              <p className="mt-2">{course.description}</p>
              <p className="text-sm text-gray-500 mt-1">Category: {course.category}</p>

              <div className="mt-4 flex flex-col gap-2">
                <button
                  onClick={() => navigate(`/trainer/edit-course/${course._id}`)}
                  className="px-4 py-2 bg-blue-500 text-white rounded"
                >
                  Edit Course
                </button>
                 <button
                   onClick={() => navigate(`/trainer/create-quiz/${course._id}`)}
                   className="px-4 py-2 bg-purple-600 text-white rounded"
                >           
                 Create Quiz
                </button>

                <button
                  onClick={() => navigate(`/trainer/upload-content/${course._id}`)}
                  className="px-4 py-2 bg-green-600 text-white rounded"
                >
                  Upload Content
                </button>

                <button
                  onClick={() => handleDelete(course._id)}
                  className="px-4 py-2 bg-red-600 text-white rounded"
                >
                  Delete Course
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default MyCourses;
