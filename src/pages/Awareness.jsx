export default function Awareness() {
  const tips = [
    {
      title: "Check the sender address",
      text: "Look carefully at the sender’s email address. Attackers often use addresses that look similar to real companies.",
    },
    {
      title: "Do not click unknown links",
      text: "Avoid clicking links in unexpected emails. Hover over the link first to check the real destination.",
    },
    {
      title: "Never share OTPs or passwords",
      text: "No legitimate bank, company, or government service will ask for your OTP, password, or PIN by email.",
    },
    {
      title: "Watch for urgent language",
      text: "Phishing emails often create panic using phrases like “account blocked”, “urgent action required”, or “verify immediately”.",
    },
    {
      title: "Check for spelling and grammar",
      text: "Poor grammar, unusual formatting, and generic greetings can be signs of a phishing attempt.",
    },
    {
      title: "Verify unexpected requests",
      text: "If an email asks for money, personal details, or account changes, verify directly through the official website or phone number.",
    },
    {
      title: "Use strong, unique passwords",
      text: "Use different passwords for important accounts and enable two-factor authentication wherever available.",
    },
    {
      title: "Report suspicious emails",
      text: "Do not reply to suspicious emails. Report them to your email provider, college IT team, or organization security team.",
    },
  ];

  return (
    <section className="max-w-5xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold text-center mb-4">
        Phishing Awareness
      </h1>

      <p className="text-center text-slate-400 max-w-2xl mx-auto mb-10">
        Phishing attacks try to trick people into revealing sensitive
        information or clicking malicious links. Learn how to recognize and
        avoid them.
      </p>

      <div className="grid md:grid-cols-2 gap-6">
        {tips.map((tip) => (
          <div
            key={tip.title}
            className="p-6 rounded-xl bg-slate-900 border border-slate-700"
          >
            <h2 className="text-lg font-semibold text-blue-400 mb-2">
              {tip.title}
            </h2>

            <p className="text-slate-300">{tip.text}</p>
          </div>
        ))}
      </div>

      <div className="mt-10 p-6 rounded-xl bg-red-900/20 border border-red-500">
        <h2 className="text-xl font-bold text-red-400 mb-3">
          If You Clicked a Suspicious Link
        </h2>

        <ul className="space-y-2 text-slate-300">
          <li>Do not enter any personal information.</li>
          <li>Disconnect from the internet if you suspect malware.</li>
          <li>Change your password immediately from the official website.</li>
          <li>Enable two-factor authentication.</li>
          <li>Report the incident to the relevant IT or security team.</li>
        </ul>
      </div>
    </section>
  );
}