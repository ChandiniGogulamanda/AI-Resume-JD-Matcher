const ResultCard = ({ data }) => {
  if (!data) return null;

  return (
    <div className="p-4 bg-white rounded-xl shadow mt-6">
      <h2 className="text-2xl font-bold text-center">Match Results</h2>

      <p className="text-center mt-2 text-lg">
        Match Score: <span className="font-bold">{data.match_score}%</span>
      </p>

      <h3 className="font-semibold mt-4">Missing Skills:</h3>
      <ul className="list-disc ml-6">
        {data.missing_skills.map((s, i) => <li key={i}>{s}</li>)}
      </ul>

      <h3 className="font-semibold mt-4">Missing Keywords:</h3>
      <ul className="list-disc ml-6">
        {data.missing_keywords.map((s, i) => <li key={i}>{s}</li>)}
      </ul>

      <h3 className="font-semibold mt-4">Strengths:</h3>
      <ul className="list-disc ml-6">
        {data.strengths.map((s, i) => <li key={i}>{s}</li>)}
      </ul>

      <h3 className="font-semibold mt-4">Weaknesses:</h3>
      <ul className="list-disc ml-6">
        {data.weaknesses.map((s, i) => <li key={i}>{s}</li>)}
      </ul>

      <h3 className="font-semibold mt-4">Optimized Summary:</h3>
      <p className="bg-gray-100 p-2 rounded">{data.optimized_summary}</p>

      <h3 className="font-semibold mt-4">Recommendation:</h3>
      <p className="text-blue-700 font-bold text-lg">{data.recommendation}</p>
    </div>
  );
};

export default ResultCard;
