export default function Footer() {
  return (
    <footer className="mt-16 border-t border-slate-800 bg-slate-950">
      <div className="max-w-6xl mx-auto px-4 py-10">
        <div className="grid md:grid-cols-3 gap-8">
          <div>
            <h2 className="text-xl font-bold text-blue-400 mb-3">
              PhishGuard AI
            </h2>

            <p className="text-slate-400">
              An AI-powered phishing email detection system that helps users
              identify suspicious emails and understand potential risks.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-3">Quick Links</h3>

            <ul className="space-y-2 text-slate-400">
              <li>
                <a href="/" className="hover:text-blue-400">
                  Home
                </a>
              </li>

              <li>
                <a href="/analyzer" className="hover:text-blue-400">
                  Analyzer
                </a>
              </li>

              <li>
                <a href="/awareness" className="hover:text-blue-400">
                  Awareness
                </a>
              </li>

              <li>
                <a href="/dashboard" className="hover:text-blue-400">
                  Dashboard
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-3">Project</h3>

            <p className="text-slate-400 mb-3">
              Built using React, Tailwind CSS, FastAPI, and machine learning.
            </p>

            <a
              href="https://github.com/bhagyashriwaghmare997-cmd/PhishguardAI.git"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-semibold px-5 py-2 rounded-xl"
            >
              View GitHub
            </a>
          </div>
        </div>

        <div className="mt-10 border-t border-slate-800 pt-6 text-center">
          <p className="text-slate-500 text-sm">
            © {new Date().getFullYear()} PhishGuard AI. For educational and
            awareness purposes only.
          </p>
        </div>
      </div>
    </footer>
  );
}