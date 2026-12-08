import { useEffect, useState } from "react";

export default function Dashboard() {
  const [history, setHistory] = useState([]);

  useEffect(() => {
    const savedHistory = JSON.parse(localStorage.getItem("history") || "[]");
    setHistory(savedHistory);
  }, []);

  const total = history.length;

  const phishingCount = history.filter(
    (item) => item.label === "Phishing"
  ).length;

  const legitimateCount = history.filter(
    (item) => item.label === "Legitimate"
  ).length;

  const phishingPercentage =
    total > 0 ? Math.round((phishingCount / total) * 100) : 0;

  const legitimatePercentage =
    total > 0 ? Math.round((legitimateCount / total) * 100) : 0;

  const averagePhishingRisk =
    total > 0
      ? history.reduce(
          (sum, item) => sum + (item.phishing_probability || 0),
          0
        ) / total
      : 0;

  return (
    <section className="max-w-5xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold text-center mb-8">Dashboard</h1>

      <div className="grid md:grid-cols-3 gap-6">
        <div className="p-6 rounded-xl bg-slate-900 border border-slate-700 text-center">
          <h2 className="text-slate-400">Total Emails Analyzed</h2>

          <p className="text-4xl font-bold mt-2">{total}</p>
        </div>

        <div className="p-6 rounded-xl bg-slate-900 border border-red-500 text-center">
          <h2 className="text-slate-400">Phishing Detected</h2>

          <p className="text-4xl font-bold mt-2 text-red-400">
            {phishingCount}
          </p>
        </div>

        <div className="p-6 rounded-xl bg-slate-900 border border-green-500 text-center">
          <h2 className="text-slate-400">Legitimate Emails</h2>

          <p className="text-4xl font-bold mt-2 text-green-400">
            {legitimateCount}
          </p>
        </div>
      </div>

      <div className="mt-10 p-6 rounded-xl bg-slate-900 border border-slate-700">
        <h2 className="text-xl font-bold mb-6">Analysis Distribution</h2>

        <div className="mb-6">
          <div className="flex justify-between mb-2">
            <span className="text-red-400 font-semibold">Phishing</span>

            <span className="text-slate-300">{phishingPercentage}%</span>
          </div>

          <div className="w-full h-3 bg-slate-800 rounded-full">
            <div
              className="h-3 bg-red-500 rounded-full"
              style={{ width: `${phishingPercentage}%` }}
            ></div>
          </div>
        </div>

        <div>
          <div className="flex justify-between mb-2">
            <span className="text-green-400 font-semibold">Legitimate</span>

            <span className="text-slate-300">{legitimatePercentage}%</span>
          </div>

          <div className="w-full h-3 bg-slate-800 rounded-full">
            <div
              className="h-3 bg-green-500 rounded-full"
              style={{ width: `${legitimatePercentage}%` }}
            ></div>
          </div>
        </div>
      </div>

      <div className="mt-6 p-6 rounded-xl bg-slate-900 border border-slate-700">
        <h2 className="text-xl font-bold mb-3">Average Phishing Risk</h2>

        <p className="text-3xl font-bold text-blue-400">
          {(averagePhishingRisk * 100).toFixed(1)}%
        </p>

        <p className="text-slate-400 mt-2">
          This is the average phishing probability across all analyzed emails.
        </p>
      </div>

      {total === 0 && (
        <p className="text-center text-slate-400 mt-10">
          No analysis history available yet. Analyze an email to see dashboard
          statistics.
        </p>
      )}
    </section>
  );
}