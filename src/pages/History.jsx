import { useState, useEffect } from "react";

export default function History() {
  const [history, setHistory] = useState([]);

  const clearHistory = () => {
  localStorage.removeItem("history");
  setHistory([]);
};

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("history") || "[]");
    setHistory(data);
  }, []);

  return (
    <section className="max-w-3xl mx-auto px-4 py-10">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
  <h1 className="text-3xl font-bold">Analysis History</h1>

  {history.length > 0 && (
    <button
      onClick={clearHistory}
      className="bg-red-600 hover:bg-red-700 text-white font-semibold px-5 py-3 rounded-xl"
    >
      Clear History
    </button>
  )}
</div>
      {history.length === 0 ? (
        <p className="text-slate-400 text-center">No analyses yet.</p>
      ) : (
        <div className="space-y-4">
          {history.map((item, i) => (
            <div
              key={i}
              className={`p-4 rounded-xl border-2 bg-slate-900 ${
                item.label === "Phishing"
                  ? "border-red-400"
                  : "border-green-400"
              }`}
            >
              <p className="font-bold">{item.label}</p>
              <p className="text-slate-300 text-sm mt-1">{item.preview}...</p>
              <p className="text-slate-400 text-xs mt-2">{item.date}</p>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}