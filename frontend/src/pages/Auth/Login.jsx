import { useState, useEffect } from "react";
import { useNavigate, Link, useLocation } from "react-router-dom";
import axios from "axios";
import B2WorldLogo from "../../assets/B2WorldLogo.jpeg";
import CodeWallpaper from "../../assets/codeWallpaper.jpg"; // Background image

function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [error, setError] = useState("");

  // ✅ FIXED: handle input changes
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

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

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:8080/api/auth/login", formData);
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("userRole", res.data.user.role);

      const role = res.data.user.role;
      if (role === "admin") navigate("/admin/dashboard");
      else if (role === "trainer") navigate("/trainer/dashboard");
      else if (role === "trainee") navigate("/trainee/dashboard");
      else navigate("/");
    } catch (err) {
      setError(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="flex h-screen font-poppins">
      {/* Left Side: Login Panel */}
 
      <div className="flex flex-col justify-center items-center w-full sm:w-1/2 bg-white px-8 shadow-lg">
        <div className="w-full max-w-md">
          <div className="flex flex-col items-center mb-6">
            <img
              src={B2WorldLogo}
              alt="B2World Logo"
              className="h-24 w-24 mb-4 rounded-full object-cover shadow-md"
            />
            <h1 className="text-2xl font-semibold text-[#004aad] text-center">
              B2World Training Portal
            </h1>
            <p className="text-gray-500 text-sm text-center">
              Empowering Corporate Learning
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-gray-600 text-sm mb-1">Email</label>
              <input
                type="email"
                name="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-[#004aad] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-gray-600 text-sm mb-1">Password</label>
              <input
                type="password"
                name="password"
                placeholder="Enter your password"
                value={formData.password}
                onChange={handleChange}
                required
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-[#004aad] focus:outline-none"
              />
            </div>

            {error && <p className="text-red-500 text-sm">{error}</p>}

            <div className="flex justify-between items-center text-sm">
              <Link to="/forgot-password" className="text-[#004aad] hover:underline">
                Forgot Password?
              </Link>
            </div>

            <button
              type="submit"
              className="w-full bg-[#004aad] text-white py-2 rounded-lg font-medium hover:bg-[#007bff] transition"
            >
              Login
            </button>
          </form>

          <div className="mt-4">
            <p className="text-center text-gray-500 text-sm mb-2">Or sign in with</p>
            <div className="flex flex-col gap-2">
              <a
                href="http://localhost:8080/api/auth/google"
                className="w-full text-center border border-gray-300 py-2 rounded-lg font-medium hover:bg-gray-100 transition"
              >
                Google
              </a>
              <a
                href="http://localhost:8080/api/auth/linkedin"
                className="w-full text-center border border-gray-300 py-2 rounded-lg font-medium hover:bg-gray-100 transition"
              >
                LinkedIn
              </a>
            </div>
          </div>

          <p className="text-center text-gray-600 text-sm mt-4">
            Don’t have an account?{" "}
            <Link to="/register" className="text-[#ff7a00] font-medium hover:underline">
              Sign up
            </Link>
          </p>
        </div>
      </div>

      {/* Right Side: Code Wallpaper */}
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

export default Login;
