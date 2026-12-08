export default function About() {
  const technologies = [
    "React",
    "Vite",
    "Tailwind CSS",
    "JavaScript",
    "FastAPI",
    "Python",
    "Scikit-learn",
    "TF-IDF",
    "Logistic Regression",
  ];

  return (
    <section className="max-w-5xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold text-center mb-6">About PhishGuard AI</h1>

      <p className="text-slate-300 text-center max-w-3xl mx-auto mb-10">
        PhishGuard AI is a web-based phishing email detection system that uses
        machine learning to analyze email content and identify potential
        phishing threats.
      </p>

      <div className="p-6 rounded-xl bg-slate-900 border border-slate-700 mb-8">
        <h2 className="text-xl font-bold mb-3">Project Purpose</h2>

        <p className="text-slate-300">
          Phishing attacks often trick users into sharing passwords, OTPs,
          banking details, or personal information. PhishGuard AI helps users
          quickly analyze suspicious emails and understand whether the content
          shows phishing-related patterns.
        </p>
      </div>

      <div className="p-6 rounded-xl bg-slate-900 border border-slate-700 mb-8">
        <h2 className="text-xl font-bold mb-3">How It Works</h2>

        <ul className="space-y-3 text-slate-300">
          <li>
            The user pastes an email into the Analyzer page.
          </li>

          <li>
            The frontend sends the email text to the FastAPI backend.
          </li>

          <li>
            The backend converts the text into numerical features using TF-IDF.
          </li>

          <li>
            A trained Logistic Regression model predicts whether the email is
            phishing or legitimate.
          </li>

          <li>
            The result includes a prediction, confidence score, probability
            values, and risk level.
          </li>
        </ul>
      </div>

      <div className="p-6 rounded-xl bg-slate-900 border border-slate-700 mb-8">
        <h2 className="text-xl font-bold mb-3">Technologies Used</h2>

        <div className="flex flex-wrap gap-3">
          {technologies.map((tech) => (
            <span
              key={tech}
              className="px-4 py-2 rounded-full bg-slate-800 border border-slate-700 text-sm text-blue-300"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      <div className="p-6 rounded-xl bg-slate-900 border border-slate-700 mb-8">
        <h2 className="text-xl font-bold mb-3">Limitations</h2>

        <ul className="space-y-2 text-slate-300">
          <li>
            The model analyzes email text only; it does not inspect attachments
            or embedded links.
          </li>

          <li>
            Results are predictions and should not be treated as guaranteed
            security decisions.
          </li>

          <li>
            Users should still verify unexpected requests through official
            websites or trusted contacts.
          </li>
        </ul>
      </div>

      <div className="p-6 rounded-xl bg-slate-900 border border-blue-500">
        <h2 className="text-xl font-bold mb-3 text-blue-400">
          Future Improvements
        </h2>

        <ul className="space-y-2 text-slate-300">
          <li>
            Add URL and attachment scanning.
          </li>

          <li>
            Identify phishing categories such as banking, job, lottery, and
            account verification scams.
          </li>

          <li>
            Add user accounts and cloud-based history storage.
          </li>

          <li>
            Improve the model using a larger and more diverse phishing dataset.
          </li>
        </ul>
      </div>
    </section>
  );
}