export default function Navbar() {
  return (
    <nav className="flex items-center justify-between px-6 py-4 border-b border-slate-800">
      <span className="text-xl font-bold text-green-400">🛡️ PhishGuard AI</span>
      <div className="flex gap-6 text-slate-300 text-sm">
        <a href="#analyzer" className="hover:text-green-400">Analyzer</a>
        <a href="#how" className="hover:text-green-400">How it works</a>
        <a href="#tips" className="hover:text-green-400">Safety tips</a>
      </div>
    </nav>
  );
}