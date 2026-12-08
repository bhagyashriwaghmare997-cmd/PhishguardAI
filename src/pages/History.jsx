export default function History() {
  const items = JSON.parse(localStorage.getItem("history") || "[]");
  const color = { Safe: "text-green-400", Suspicious: "text-yellow-400", Phishing: "text-red-400" };

  return (
    <section className="max-w-3xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold text-center mb-6">Scan History</h1>
      {items.length === 0 && <p className="text-slate-400 text-center">No scans yet.</p>}
      <div className="space-y-3">
        {items.map((it, i) => (
          <div key={i} className="p-4 rounded-lg bg-slate-900 border border-slate-800">
            <div className="flex justify-between">
              <span className={`font-bold ${color[it.label]}`}>{it.label}</span>
              <span className="text-slate-500 text-sm">{it.date}</span>
            </div>
            <p className="text-slate-400 text-sm mt-1">{it.preview}...</p>
            <p className="text-slate-500 text-xs mt-1">Risk score: {it.score}/100</p>
          </div>
        ))}
      </div>
    </section>
  );
}