export function Hero() {
  return (
    <section className="text-center py-16 px-4">
      <h1 className="text-5xl font-bold">Detect <span className="text-green-400">Phishing Emails</span> Instantly</h1>
      <p className="text-slate-400 mt-4 max-w-xl mx-auto">
        Paste any suspicious email and PhishGuard AI shows whether it is safe, with a risk score and reasons.
      </p>
    </section>
  );
}

export function HowItWorks() {
  const steps = [
    ["1. Paste", "Copy the email text into the analyzer."],
    ["2. Analyze", "Our system checks words, links and patterns."],
    ["3. Result", "Get a risk score with clear reasons."],
  ];
  return (
    <section id="how" className="max-w-4xl mx-auto py-12 px-4">
      <h2 className="text-3xl font-bold text-center mb-8">How it works</h2>
      <div className="grid md:grid-cols-3 gap-4">
        {steps.map(([t, d]) => (
          <div key={t} className="p-5 rounded-xl bg-slate-900 border border-slate-800">
            <h3 className="font-semibold text-green-400">{t}</h3>
            <p className="text-slate-400 mt-2 text-sm">{d}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function Tips() {
  const tips = [
    "Never share your OTP or password by email.",
    "Check the sender's real email domain.",
    "Do not click links in unexpected emails.",
    "Be careful with urgent or threatening messages.",
  ];
  return (
    <section id="tips" className="max-w-3xl mx-auto py-12 px-4">
      <h2 className="text-3xl font-bold text-center mb-6">Stay safe</h2>
      <ul className="space-y-3">
        {tips.map((t) => (
          <li key={t} className="p-4 rounded-lg bg-slate-900 border border-slate-800 text-slate-300">✅ {t}</li>
        ))}
      </ul>
    </section>
  );
}