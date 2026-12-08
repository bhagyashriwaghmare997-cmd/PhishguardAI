import { Link } from "react-router-dom";

export default function Home() {
  return (
    <section className="text-center py-20 px-4">
      <h1 className="text-5xl font-bold">
        Detect <span className="text-green-400">Phishing Emails</span> Instantly
      </h1>
      <p className="text-slate-400 mt-4 max-w-xl mx-auto">
        Paste any suspicious email and PhishGuard AI tells you if it is safe, with a risk score and reasons.
      </p>
      <Link
        to="/analyzer"
        className="inline-block mt-8 px-8 py-3 rounded-xl bg-green-500 hover:bg-green-400 text-slate-950 font-semibold"
      >
        Analyze an Email
      </Link>
    </section>
  );
}