import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";

function VerifyOtp() {
  const navigate = useNavigate();
  const location = useLocation();
  const { formData } = location.state || {}; // data passed from Register page

  const [otp, setOtp] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleVerify = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await axios.post("http://localhost:8080/api/auth/verify-otp", {
        ...formData,
        otp,
      });

      toast.success("🎉 Account created successfully!", {
    position: "top-center",
    autoClose: 3000,
    className: "Toastify__toast--b2world",
  });
  navigate("/login");
} catch (err) {
  const message = err.response?.data?.message || "❌ OTP verification failed!";
  setError(message);
  toast.error(message, {
    position: "top-center",
    autoClose: 3000,
    className: "Toastify__toast--b2world",
  });
} finally {
  setLoading(false);
}
};

  return (
    <div className="flex h-screen justify-center items-center bg-gray-100 font-poppins">
      <div className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-md">
        <h2 className="text-2xl font-semibold text-center text-[#004aad] mb-4">
          Verify Your Email
        </h2>
        <p className="text-gray-500 text-sm text-center mb-6">
          Enter the 6-digit OTP sent to your email
        </p>

        <form onSubmit={handleVerify} className="space-y-4">
          <input
            type="text"
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
            placeholder="Enter OTP"
            required
            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-[#007bff]"
          />

          {error && <p className="text-red-500 text-sm">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#004aad] text-white py-2 rounded-lg font-medium hover:bg-[#007bff] transition"
          >
            {loading ? "Verifying..." : "Verify & Create Account"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default VerifyOtp;
