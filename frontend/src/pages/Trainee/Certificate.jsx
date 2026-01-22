import React, { useEffect, useState } from "react";
import axios from "axios";
import { Award } from "lucide-react";

const Certificates = () => {
  const [certificates, setCertificates] = useState([]);

  useEffect(() => {
    fetchCertificates();
  }, []);

  const fetchCertificates = async () => {
    try {
      const res = await axios.get("http://localhost:8080/api/trainee/certificates", {
        withCredentials: true,
      });
      setCertificates(res.data.certificates);
    } catch (error) {
      console.error("Error fetching certificates:", error);
    }
  };

  const handleDownload = (fileUrl) => {
    window.open(`http://localhost:8080/uploads/${fileUrl}`, "_blank");
  };

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-6 flex gap-2 items-center">
        <Award /> Certificates
      </h1>

      {certificates.length === 0 ? (
        <p className="text-gray-600">No certificates available yet.</p>
      ) : (
        certificates.map((cert) => (
          <div
            key={cert._id}
            className="bg-white p-5 rounded-xl shadow mb-4"
          >
            <h2 className="text-lg font-semibold">
              {cert.course?.title || "Course Certificate"}
            </h2>

            <p className="text-sm text-gray-500 mt-1">
              Issued on: {new Date(cert.issuedAt).toDateString()}
            </p>

            <button
              onClick={() => handleDownload(cert.fileUrl)}
              className="mt-3 px-4 py-2 bg-yellow-600 text-white rounded-lg"
            >
              Download Certificate
            </button>
          </div>
        ))
      )}
    </div>
  );
};

export default Certificates;
