import { useEffect, useState } from "react";
import { useLocation, Link } from "react-router-dom";
import axios from "axios";

const VerifyEmail = () => {
  const location = useLocation();
  const [message, setMessage] = useState("Verifying...");

  useEffect(() => {
    const token = new URLSearchParams(location.search).get("token");
    if (token) {
      axios
        .get(`http://localhost:8080/api/auth/verify-email?token=${token}`)
        .then((res) => setMessage(res.data.message))
        .catch((err) =>
          setMessage(err.response?.data?.message || "Error verifying email")
        );
    }
  }, [location.search]);

  return (
    <div className="max-w-md mx-auto mt-20 p-6 border rounded shadow text-center">
      <h2 className="text-2xl mb-4">Email Verification</h2>
      <p className="mb-4">{message}</p>
      <Link to="/login" className="text-blue-500">
        Go to Login
      </Link>
    </div>
  );
};

export default VerifyEmail;
