import { useState } from "react";

const SUSPICIOUS = [
  "urgent", "verify your account", "password", "otp", "click here",
  "suspended", "winner", "lottery", "bank account", "confirm immediately",
  "limited time", "login now", "gift card", "kyc",
];

export default function Analyzer() {
  const [email, setEmail] = useState("");
  const [result, setResult] = useState(null);

  const analyze = () => {
    const text = email.toLowerCase();
    const found = SUSPICIOUS.filter((w) => text.includes(w));
    const links = (text.match(/https?:\/\/\S+/g) || []).length;
    const score = Math.min(100, found.length * 15 + links * 10);
    const label = score >= 60 ? "Phishing" : score >= 30 ? "Suspicious" : "Safe";
    const res = { score, label, found, links };
    setResult(res);

    const old = JSON.parse(localStorage.getItem("history") || "[]");
    old.unshift({
      ...res,
      preview: email.slice(0, 80),
      date: new Date().toLocaleString(),
    });
    localStorage.setItem("history", JSON.stringify(old));
  };

  const color = {
    Safe: "text-green-400 border-green-400",
    Suspicious: "text-yellow-400 border-yellow-400",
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
        disabled={!email.trim()}
        className="mt-4 w-full py-3 rounded-xl bg-green-500 hover:bg-green-400 text-slate-950 font-semibold disabled:opacity-40"
      >
        Analyze Email
      </button>

      {result && (
        <div className={`mt-8 p-6 rounded-xl border-2 bg-slate-900 ${color[result.label]}`}>
          <h2 className="text-3xl font-bold">{result.label}</h2>
          <p className="text-slate-300 mt-1">Risk score: {result.score}/100</p>
          <p className="text-slate-300">Links found: {result.links}</p>
          <p className="text-slate-300 mt-3">
            Suspicious words: {result.found.length ? result.found.join(", ") : "None found"}
          </p>
        </div>
      )}
    </section>
  );
}