import { useState } from "react";

export default function ResumeJDMatcher() {
  const [resumeText, setResumeText] = useState("");
  const [jdText, setJdText] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleResumeUpload = async (e) => {
    const file = e.target.files[0];
    const formData = new FormData();
    formData.append("file", file);

    const response = await fetch("http://127.0.0.1:8000/api/upload/", {
      method: "POST",
      body: formData,
    });

    const data = await response.json();
    setResumeText(data.text || "");
  };

  const handleJDUpload = async (e) => {
    const file = e.target.files[0];
    const formData = new FormData();
    formData.append("file", file);

    const response = await fetch("http://127.0.0.1:8000/api/upload/", {
      method: "POST",
      body: formData,
    });

    const data = await response.json();
    setJdText(data.text || "");
  };

  const handleMatch = async () => {
    setLoading(true);
    const response = await fetch("http://127.0.0.1:8000/api/match/", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        resume_text: resumeText,
        jd_text: jdText,
      }),
    });

    const data = await response.json();
    setResult(data);
    setLoading(false);
  };

  return (
    <div style={{ maxWidth: "800px", margin: "auto", padding: "20px" }}>
      <h1>Resume vs Job Description Matcher</h1>

      {/* Resume Upload */}
      <label><b>Upload Resume</b> (PDF / DOC / DOCX)</label>
      <input type="file" onChange={handleResumeUpload} />
      <textarea
        placeholder="Resume Text"
        value={resumeText}
        onChange={(e) => setResumeText(e.target.value)}
        style={{ width: "100%", height: "120px", marginBottom: "10px" }}
      />

      {/* JD Upload */}
      <label><b>Upload Job Description</b> (PDF / DOC / DOCX)</label>
      <input type="file" onChange={handleJDUpload} />
      <textarea
        placeholder="Job Description Text"
        value={jdText}
        onChange={(e) => setJdText(e.target.value)}
        style={{ width: "100%", height: "120px", marginBottom: "10px" }}
      />

      <button
        onClick={handleMatch}
        style={{
          padding: "10px 20px",
          background: "black",
          color: "white",
          cursor: "pointer",
        }}
      >
        {loading ? "Processing..." : "Match"}
      </button>

      {/* Result Section */}
      {result && (
        <div style={{ marginTop: "20px", padding: "15px", border: "1px solid #ccc" }}>
          <h2>Match Score: {result.match_score}%</h2>

          <h3>Missing Skills</h3>
          <ul>
            {result.missing_skills?.map((s, i) => (
              <li key={i}>{s}</li>
            ))}
          </ul>

          <h3>Strengths</h3>
          <ul>
            {result.strengths?.map((s, i) => (
              <li key={i}>{s}</li>
            ))}
          </ul>

          <h3>Weaknesses</h3>
          <ul>
            {result.weaknesses?.map((w, i) => (
              <li key={i}>{w}</li>
            ))}
          </ul>

          <h3>Optimized ATS Summary</h3>
          <p>{result.optimized_summary}</p>
        </div>
      )}
    </div>
  );
}

