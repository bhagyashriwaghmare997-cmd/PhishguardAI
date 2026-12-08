import { useState } from "react";

export default function Analyzer() {
  const [emailText, setEmailText] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const analyzeEmail = async () => {
    if (!emailText.trim()) {
      setError("Please paste an email first.");
      return;
    }

    setLoading(true);
    setError("");
    setResult(null);

    try {
      const response = await fetch("http://127.0.0.1:8000/analyze", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ text: emailText }),
      });

      if (!response.ok) {
        throw new Error("API request failed");
      }

      const data = await response.json();

      const analysisResult = {
        label: data.label,
        phishing_probability: data.phishing_probability,
        legitimate_probability: data.legitimate_probability,
      };

      setResult(analysisResult);

      const history = JSON.parse(localStorage.getItem("history") || "[]");

      history.unshift({
        label: data.label,
        preview: emailText.slice(0, 80),
        date: new Date().toLocaleString(),
        phishing_probability: data.phishing_probability,
        legitimate_probability: data.legitimate_probability,
      });

      localStorage.setItem("history", JSON.stringify(history));
    } catch (err) {
      setError(
        "Could not connect to the API. Please make sure the FastAPI server is running."
      );
    } finally {
      setLoading(false);
    }
  };
  const downloadReport = () => {
  if (!result) return;

  const report = `
PhishGuard AI Analysis Report
=============================

Date: ${new Date().toLocaleString()}

Prediction: ${result.label}
Confidence: ${confidence.toFixed(1)}%
Risk Level: ${
    result.label === "Phishing"
      ? result.phishing_probability >= 0.9
        ? "High"
        : result.phishing_probability >= 0.7
        ? "Medium"
        : "Low"
      : "Low"
  }

Phishing Probability: ${(result.phishing_probability * 100).toFixed(1)}%
Legitimate Probability: ${(result.legitimate_probability * 100).toFixed(1)}%

Email Preview:
${emailText.slice(0, 300)}
`;

  const blob = new Blob([report], { type: "text/plain" });
  const url = URL.createObjectURL(blob);

  const link = document.createElement("a");
  link.href = url;
  link.download = "phishguard-report.txt";
  link.click();

  URL.revokeObjectURL(url);
};

  const confidence =
    result?.label === "Phishing"
      ? result.phishing_probability * 100
      : result?.legitimate_probability * 100;

  return (
    <section className="max-w-3xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold text-center mb-6">
        Phishing Email Analyzer
      </h1>

      <textarea
        value={emailText}
        onChange={(event) => setEmailText(event.target.value)}
        placeholder="Paste the email content here..."
        className="w-full h-40 p-4 rounded-xl bg-slate-900 border border-slate-700 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-blue-500"
      />

      <button
        onClick={analyzeEmail}
        disabled={loading}
        className="mt-4 w-full bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white font-semibold py-3 rounded-xl"
      >
        {loading ? "Analyzing..." : "Analyze Email"}
      </button>

      {error && <p className="mt-4 text-red-400 text-center">{error}</p>}

      {result && (
        <div
          className={`mt-6 p-6 rounded-xl border-2 bg-slate-900 ${
            result.label === "Phishing" ? "border-red-400" : "border-green-400"
          }`}
        >
          <h2 className="text-2xl font-bold">
            {result.label === "Phishing"
              ? "Phishing Email Detected"
              : "Legitimate Email"}
          </h2>

          <p className="mt-2 text-slate-300">
            Confidence: {confidence.toFixed(1)}%
          </p>

          <p className="mt-1 text-slate-300">
  Risk level:{" "}
  {result.label === "Phishing"
    ? result.phishing_probability >= 0.9
      ? "High"
      : result.phishing_probability >= 0.7
      ? "Medium"
      : "Low"
    : "Low"}
</p>

          <div className="mt-4 text-sm text-slate-400">
            <p>
              Phishing probability:{" "}
              {(result.phishing_probability * 100).toFixed(1)}%
            </p>

            <p>
              Legitimate probability:{" "}
              {(result.legitimate_probability * 100).toFixed(1)}%
            </p>
          </div>
          <button
  onClick={downloadReport}
  className="mt-6 w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 rounded-xl"
>
  Download Report
</button>
        </div>
      )}
      <div className="mt-10 p-6 rounded-xl bg-slate-900 border border-slate-700">
        <h2 className="text-xl font-bold mb-3">How PhishGuard AI Works</h2>

        <p className="text-slate-300">
          PhishGuard AI analyzes the text of an email using a machine learning
          model trained to recognize patterns commonly found in phishing
          messages.
        </p>

        <ul className="mt-4 space-y-2 text-slate-400">
          <li>
            The email text is converted into numerical features using TF-IDF.
          </li>
          <li>
            A Logistic Regression model predicts whether the email is phishing
            or legitimate.
          </li>
          <li>
            The model also provides probability scores used to calculate
            confidence and risk level.
          </li>
        </ul>
      </div>
    </section>
  );
}