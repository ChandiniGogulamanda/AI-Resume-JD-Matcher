import React, { useState } from "react";
import axios from "axios";

const UploadForm = ({ onResult }) => {
  const [resume, setResume] = useState(null);
  const [jd, setJd] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData();
    formData.append("resume", resume);
    formData.append("jd", jd);

    // Step 1: Upload & extract text
    const uploadRes = await axios.post(
      "http://127.0.0.1:8000/api/upload/",
      formData,
      { headers: { "Content-Type": "multipart/form-data" } }
    );

    const { resume_text, jd_text } = uploadRes.data;

    // Step 2: Send text to GenAI match API
    const matchRes = await axios.post("http://127.0.0.1:8000/api/match/", {
      resume_text,
      jd_text,
    });

    onResult(matchRes.data);
    setLoading(false);
  };

  return (
    <div className="p-4 bg-white shadow rounded-xl w-full max-w-md mx-auto">
      <h2 className="text-xl font-bold mb-4 text-center">Upload Resume & Job Description</h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="font-medium">Resume (PDF/DOCX)</label>
          <input
            type="file"
            onChange={(e) => setResume(e.target.files[0])}
            className="w-full mt-1"
            required
          />
        </div>

        <div>
          <label className="font-medium">Job Description</label>
          <input
            type="file"
            onChange={(e) => setJd(e.target.files[0])}
            className="w-full mt-1"
            required
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="bg-blue-600 w-full py-2 text-white rounded-md"
        >
          {loading ? "Processing..." : "Analyze"}
        </button>
      </form>
    </div>
  );
};

export default UploadForm;
