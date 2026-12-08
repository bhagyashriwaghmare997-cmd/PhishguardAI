import { useState } from "react";

export default function Analyzer() {
  const [email, setEmail] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const analyze = async () => {
    setLoading(true);
    setError("");
    setResult(null);

    try {
      const response = await fetch("http://127.0.0.1:8000/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: email }),
      });

      if (!response.ok) throw new Error("API failed");

      const data = await response.json();
      setResult(data);

      const old = JSON.parse(localStorage.getItem("history") || "[]");
      old.unshift({
        label: data.label,
        phishing_probability: data.phishing_probability,
        legitimate_probability: data.legitimate_probability,
        preview: email.slice(0, 80),
        date: new Date().toLocaleString(),
      });
      localStorage.setItem("history", JSON.stringify(old));
    } catch (err) {
      setError("Could not analyze the email. Is the backend running?");
    } finally {
      setLoading(false);
    }
  };

  const color = {
    Legitimate: "text-green-400 border-green-400",
    Phishing: "text-red-400 border-red-400",
  };

  return (
    <section className="max-w-3xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold text-center">Email Analyzer</h1>
      <textarea
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Paste the email text here..."
        className="w-full h-56 mt-6 p-4 rounded-xl bg-slate-900 border border-slate-700 focus:outline-none focus:border-green-400"
      />
      <button
        onClick={analyze}
        disabled={loading || !email.trim()}
        className="mt-4 w-full py-3 rounded-xl bg-green-500 hover:bg-green-400 text-slate-950 font-semibold disabled:opacity-40"
      >
        {loading ? "Analyzing..." : "Analyze Email"}
      </button>

      {error && <p className="mt-4 text-red-400 text-center">{error}</p>}

      {result && (
        <div className={`mt-8 p-6 rounded-xl border-2 bg-slate-900 ${color[result.label]}`}>
          <h2 className="text-3xl font-bold">{result.label}</h2>
          <p className="text-slate-300 mt-1">
            Phishing probability: {(result.phishing_probability * 100).toFixed(2)}%
          </p>
          <p className="text-slate-300">
            Legitimate probability: {(result.legitimate_probability * 100).toFixed(2)}%
          </p>
        </div>
      )}
    </section>
  );
}