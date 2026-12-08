export default function About() {
  return (
    <section className="max-w-3xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold text-center mb-6">About PhishGuard AI</h1>
      <p className="text-slate-300">
        PhishGuard AI is a CEP project that analyzes email content and tells whether it is safe or a phishing attempt.
      </p>
      <h2 className="text-xl font-semibold text-green-400 mt-6">Tech stack</h2>
      <p className="text-slate-400 mt-2">React, Tailwind CSS, Python, FastAPI, scikit-learn.</p>
    </section>
  );
}