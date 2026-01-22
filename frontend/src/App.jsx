import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/Auth/Login";
import Register from "./pages/Auth/Register";
import VerifyEmail from "./pages/Auth/VerifyEmail";
import ForgotPassword from "./pages/Auth/ForgotPassword";
import ResetPassword from "./pages/Auth/ResetPassword";
import ProtectedRoute from "./pages/Auth/ProtectedRoute";
import VerifyOtp from "./pages/Auth/VerifyOtp.jsx";

import { ToastContainer, Slide } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import AdminDashboard from "./pages/Admin/AdminDashboard";
import TrainerDashboard from "./pages/Trainer/TrainerDashboard";
import TraineeDashboard from "./pages/Trainee/TraineeDashboard";
//Trainer
import CreateCourse from "./pages/Trainer/CreateCourse";
import MyCourses from "./pages/Trainer/MyCourses";
import EvaluateAssignments from "./pages/Trainer/EvaluateAssignments";
import EditCourse from "./pages/Trainer/EditCourse";
import UploadContent from "./pages/Trainer/UploadContent";
import CreateQuiz from "./pages/Trainer/CreateQuiz";
import TrainerQuizAnalytics from "./pages/Trainer/TrainerQuizAnalytics";
import TrainerEnrollments from "./pages/Trainer/TrainerEnrollments";
import TrainerQuizScoresPage from "./pages/Trainer/TrainerQuizScoresPage";



//Trainee
// import EnrolledCourses from "./pages/Trainee/CourseList";
import CourseContent from "./pages/Trainee/CourseDetail";
import TraineeAssignments from "./pages/Trainee/Assignment";
import CompletedCourses from "./pages/Trainee/CompletedCourse";
import Certificates from "./pages/Trainee/Certificate";
import QuizPage from "./pages/Trainee/TraineeQuizPage";
import TraineeProfile from "./pages/Trainee/ProfilPage";

function App() {
  return (
    <Router>
      <ToastContainer position="top-center" autoClose={3000} transition={Slide} />

      <Routes>

        {/* Public Routes */}
        <Route path="/" element={<Navigate to="/login" />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/verify-email" element={<VerifyEmail />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password" element={<ResetPassword />} />
        <Route path="/verify-otp" element={<VerifyOtp />} />
        <Route path="/trainer/create-quiz/:courseId" element={<CreateQuiz />} />


       

        {/* Admin Routes */}
        <Route
          path="/admin/dashboard"
          element={
            <ProtectedRoute allowedRoles={["admin"]}>
              <AdminDashboard />
            </ProtectedRoute>
          }
        />

        {/* Trainer Routes */}
        <Route
          path="/trainer/dashboard"
          element={
            <ProtectedRoute allowedRoles={["trainer"]}>
              <TrainerDashboard />
            </ProtectedRoute>
          }
        />
         <Route
          path="/trainer/enrollments"
            element={
              <ProtectedRoute allowedRoles={["trainer"]}>
              <TrainerEnrollments />
           </ProtectedRoute>
          }
        />
        <Route
          path="/trainer/create-course"
          element={
            <ProtectedRoute allowedRoles={["trainer"]}>
              <CreateCourse />
            </ProtectedRoute>
          }
        />

        <Route
          path="/trainer/my-courses"
          element={
            <ProtectedRoute allowedRoles={["trainer"]}>
              <MyCourses />
            </ProtectedRoute>
          }
        />

        <Route
          path="/trainer/edit-course/:id"
          element={
            <ProtectedRoute allowedRoles={["trainer"]}>
              <EditCourse />
            </ProtectedRoute>
          }
        />

        <Route
          path="/trainer/evaluate"
          element={
            <ProtectedRoute allowedRoles={["trainer"]}>
              <EvaluateAssignments />
            </ProtectedRoute>
          }
        />

        <Route
          path="/trainer/upload-content/:id"
          element={
            <ProtectedRoute allowedRoles={["trainer"]}>
              <UploadContent />
            </ProtectedRoute>
          }
        />

      <Route
  path="/trainer/quiz-analytics"
  element={
    <ProtectedRoute allowedRoles={["trainer"]}>
      <TrainerQuizAnalytics />
    </ProtectedRoute>
  }
/>
  <Route
          path="/trainer/analytics"
          element={
            <ProtectedRoute allowedRoles={["trainer"]}>
              <TrainerQuizAnalytics />
            </ProtectedRoute>
          }
        />
        <Route
  path="/trainer/quizzes"
  element={
    <ProtectedRoute allowedRoles={["trainer"]}>
      <TrainerQuizScoresPage />
    </ProtectedRoute>
  }
/>
        {/* Trainee Routes */}
<Route
  path="/trainee/dashboard"
  element={
    <ProtectedRoute allowedRoles={["trainee"]}>
      <TraineeDashboard />
    </ProtectedRoute>
  }
/>

{/* <Route
  path="/trainee/enrolled-courses"
  element={
    <ProtectedRoute allowedRoles={["trainee"]}>
      <EnrolledCourses />
    </ProtectedRoute>
  }
/> */}
<Route
  path="/trainee/quiz"
  element={
    <ProtectedRoute allowedRoles={["trainee"]}>
      <QuizPage />
    </ProtectedRoute>
  }
/>
<Route
  path="/trainee/course/:id"
  element={
    <ProtectedRoute allowedRoles={["trainee"]}>
      <CourseContent />
    </ProtectedRoute>
  }
/>

<Route
  path="/trainee/assignments"
  element={
    <ProtectedRoute allowedRoles={["trainee"]}>
      <TraineeAssignments />
    </ProtectedRoute>
  }
/>

<Route
  path="/trainee/completed-courses"
  element={
    <ProtectedRoute allowedRoles={["trainee"]}>
      <CompletedCourses />
    </ProtectedRoute>
  }
/>

<Route
  path="/trainee/certificates"
  element={
    <ProtectedRoute allowedRoles={["trainee"]}>
      <Certificates />
    </ProtectedRoute>
  }
/>

<Route
  path="/trainee/quiz/:id"
  element={
    <ProtectedRoute allowedRoles={["trainee"]}>
      <QuizPage />
    </ProtectedRoute>
  }
/>

<Route
  path="/trainee/profile"
  element={
    <ProtectedRoute allowedRoles={["trainee"]}>
      <TraineeProfile />
    </ProtectedRoute>
  }
/>


      </Routes>
    </Router>
  );
}

export default App;
