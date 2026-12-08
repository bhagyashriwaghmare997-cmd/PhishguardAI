const tips = [
  "Never share your OTP or password by email.",
  "Check the sender's real email domain.",
  "Do not click links in unexpected emails.",
  "Be careful with urgent or threatening messages.",
  "Verify requests through the official website or app.",
];

export default function Awareness() {
  return (
    <section className="max-w-3xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold text-center mb-6">Stay Safe</h1>
      <ul className="space-y-3">
        {tips.map((t) => (
          <li key={t} className="p-4 rounded-lg bg-slate-900 border border-slate-800 text-slate-300">
            ✅ {t}
          </li>
        ))}
      </ul>
    </section>
  );
}