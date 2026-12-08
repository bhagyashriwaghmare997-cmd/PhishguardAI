import { Link } from "react-router-dom";

export default function Home() {
  const features = [
    {
      title: "AI-Powered Detection",
      text: "PhishGuard AI uses a machine learning model to identify phishing emails and provide confidence scores.",
    },
    {
      title: "Instant Analysis",
      text: "Paste any suspicious email and receive an immediate prediction with phishing and legitimate probabilities.",
    },
    {
      title: "Risk Assessment",
      text: "Understand the potential danger of an email using confidence and risk-level indicators.",
    },
    {
      title: "Analysis History",
      text: "Review previously analyzed emails and monitor phishing detection trends in your dashboard.",
    },
    {
      title: "Downloadable Reports",
      text: "Save analysis results as a report for documentation, presentations, or further review.",
    },
    {
      title: "Awareness Guidance",
      text: "Learn practical steps to recognize, avoid, and respond to phishing attacks.",
    },
  ];

  return (
    <section className="max-w-6xl mx-auto px-4 py-12">
      <div className="text-center max-w-3xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold mb-6">
          Protect Yourself from Phishing Emails
        </h1>

        <p className="text-slate-400 text-lg mb-8">
          PhishGuard AI helps you analyze suspicious emails using machine
          learning. Get instant predictions, confidence scores, risk levels,
          and downloadable reports.
        </p>

        <div className="flex flex-col md:flex-row justify-center gap-4">
          <Link
            to="/analyzer"
            className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-3 rounded-xl"
          >
            Analyze Email
          </Link>

          <Link
            to="/awareness"
            className="bg-slate-800 hover:bg-slate-700 text-white font-semibold px-8 py-3 rounded-xl border border-slate-700"
          >
            Learn About Phishing
          </Link>
        </div>
      </div>

      <div className="mt-16">
        <h2 className="text-2xl font-bold text-center mb-8">
          What PhishGuard AI Offers
        </h2>

        <div className="grid md:grid-cols-3 gap-6">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="p-6 rounded-xl bg-slate-900 border border-slate-700"
            >
              <h3 className="text-lg font-semibold text-blue-400 mb-2">
                {feature.title}
              </h3>

              <p className="text-slate-300">{feature.text}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-16 p-8 rounded-xl bg-slate-900 border border-blue-500 text-center">
        <h2 className="text-2xl font-bold mb-3">
          Stay Alert Before Clicking
        </h2>

        <p className="text-slate-400 max-w-2xl mx-auto mb-6">
          Phishing emails often create urgency, request sensitive information,
          or include suspicious links. Always verify unexpected messages before
          taking action.
        </p>

        <Link
          to="/analyzer"
          className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-3 rounded-xl"
        >
          Start Analyzing
        </Link>
      </div>
    </section>
  );
}