// import { useEffect, useState } from "react";
// import axios from "axios";
// import { Link } from "react-router-dom";
// import { toast } from "react-toastify";

// const CourseList = () => {
//   const [courses, setCourses] = useState([]);

//   useEffect(() => {
//     fetchCourses();
//   }, []);

//   const fetchCourses = async () => {
//     try {
//       const res = await axios.get("http://localhost:8080/api/courses");
//       setCourses(res.data);
//     } catch (err) {
//       toast.error("Failed to fetch courses");
//     }
//   };

//   return (
//     <div className="p-6 max-w-4xl mx-auto">
//       <div className="flex justify-between items-center mb-4">
//         <h1 className="text-2xl font-bold">📚 All Courses</h1>
//         <Link to="/courses/new" className="bg-orange-500 text-white px-4 py-2 rounded">
//           ➕ Create Course
//         </Link>
//       </div>

//       {courses.length === 0 ? (
//         <p>No courses available.</p>
//       ) : (
//         <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//           {courses.map((course) => (
//             <div key={course._id} className="border p-4 rounded shadow">
//               <h2 className="text-lg font-semibold">{course.title}</h2>
//               <p>{course.description}</p>
//               <Link
//                 to={`/courses/${course._id}`}
//                 className="text-orange-500 underline mt-2 inline-block"
//               >
//                 View Details
//               </Link>
//             </div>
//           ))}
//         </div>
//       )}
//     </div>
//   );
// };

// export default CourseList;
