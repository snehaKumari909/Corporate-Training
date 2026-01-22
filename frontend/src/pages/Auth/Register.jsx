import { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import axios from "axios";

import CodeWallpaper from "../../assets/codeWallpaper.jpg";
import B2WorldLogo from "../../assets/B2WorldLogo.jpeg";

function Register() {
  const navigate = useNavigate();
  const location = useLocation();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    role: "trainee",
  });
  const [otp, setOtp] = useState(""); // for OTP input
  const [otpSent, setOtpSent] = useState(false); // track whether OTP sent
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // ----------------------
  // Handle Google/LinkedIn redirects
  // ----------------------
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const token = params.get("token");
    const role = params.get("role");

    if (token && role) {
      localStorage.setItem("token", token);
      localStorage.setItem("userRole", role);
      if (role === "admin") navigate("/admin/dashboard");
      else if (role === "trainer") navigate("/trainer/dashboard");
      else navigate("/trainee/dashboard");
    }
  }, [location, navigate]);

  // ----------------------
  // Handle input change
  // ----------------------
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // ----------------------
  // Handle registration
  // ----------------------
  const handleRegister = async (e) => {
  e.preventDefault();
  setError("");
  setLoading(true);

  try {
    // Step 1: Send OTP to user’s email
    const res = await axios.post("http://localhost:8080/api/auth/send-otp", {
      email: formData.email,
    });

    alert(res.data.message || "OTP sent to your email!");
    // Step 2: Navigate to OTP verification page (you’ll create it next)
    navigate("/verify-otp", { state: { formData } });
  } catch (err) {
    setError(err.response?.data?.message || "Failed to send OTP");
  } finally {
    setLoading(false);
  }
};


  return (
    <div className="flex h-screen font-poppins">
      {/* Left Side */}
      <div className="flex flex-col justify-center items-center w-full sm:w-1/2 bg-white px-8 shadow-lg">
        <div className="w-full max-w-md">
          <div className="flex flex-col items-center mb-6">
            <img
              src={B2WorldLogo}
              alt="B2World Logo"
              className="h-20 w-20 mb-3 rounded-full shadow-md object-cover"
            />
            <h2 className="text-2xl font-semibold text-[#004aad]">
              Create Account
            </h2>
            <p className="text-gray-500 text-sm">Join B2World today</p>
          </div>

          {/* Registration Form */}
          <form onSubmit={handleRegister} className="space-y-4" autoComplete="off">

  <input
    type="text"
    name="name"
    placeholder="Full Name"
    onChange={handleChange}
    required
    disabled={otpSent}
    className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-[#007bff]"
  />
  <input
    type="email"
    name="email"
    placeholder="Enter Your Email"
    onChange={handleChange}
    required
    disabled={otpSent}
    className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-[#007bff]"
  />
  <input
    type="password"
    name="password"
    placeholder="Create Strong Password"
    onChange={handleChange}
    required
    disabled={otpSent}
    className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-[#007bff]"
  />
  <select
    name="role"
    onChange={handleChange}
    value={formData.role}
    disabled={otpSent}
    className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-[#007bff]"
  >
    <option value="trainee">Trainee</option>
    <option value="trainer">Trainer</option>
    <option value="admin">Admin</option>
  </select>

  {otpSent && (
    <input
      type="text"
      name="otp"
      placeholder="Enter OTP"
      value={otp}
      onChange={(e) => setOtp(e.target.value)}
      required
      className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-[#007bff]"
    />
  )}

  {error && <p className="text-red-500 text-sm">{error}</p>}

  <button
    type="submit"
    disabled={loading}
    className="w-full bg-[#004aad] text-white py-2 rounded-lg font-medium hover:bg-[#007bff] transition"
  >
    {loading ? "Please wait..." : otpSent ? "Verify & Register" : "Send OTP"}
  </button>
</form>


          {/* OAuth Options */}
          <div className="mt-4 flex flex-col gap-2">
            <a
              href="http://localhost:8080/api/auth/google"
              className="w-full block text-center bg-red-500 text-white py-2 rounded-lg font-medium hover:bg-red-600 transition"
            >
              Sign Up with Google
            </a>
            <a
              href="http://localhost:8080/api/auth/linkedin"
              className="w-full block text-center bg-blue-800 text-white py-2 rounded-lg font-medium hover:bg-blue-900 transition"
            >
              Sign Up with LinkedIn
            </a>
          </div>

          <p className="text-center text-gray-600 text-sm mt-4">
            Already have an account?{" "}
            <Link to="/login" className="text-[#ff7a00] font-medium hover:underline">
              Login
            </Link>
          </p>
        </div>
      </div>

      {/* Right Side: Wallpaper */}
      <div
        className="hidden sm:block w-1/2 bg-cover bg-center animate-slideInRight"
        style={{
          backgroundImage: `url(${CodeWallpaper})`,
        }}
      >
        <div className="w-full h-full bg-[#00000050] flex items-center justify-center">
          <h2 className="text-white text-3xl font-semibold tracking-wide">
            "Code. Learn. Grow."
          </h2>
        </div>
      </div>
    </div>
  );
}

export default Register;
