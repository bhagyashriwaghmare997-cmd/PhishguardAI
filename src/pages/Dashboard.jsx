import { PieChart, Pie, Cell, Tooltip, Legend } from "recharts";

export default function Dashboard() {
  const items = JSON.parse(localStorage.getItem("history") || "[]");
  const count = (l) => items.filter((i) => i.label === l).length;
  const data = [
    { name: "Safe", value: count("Safe"), color: "#4ade80" },
    { name: "Suspicious", value: count("Suspicious"), color: "#facc15" },
    { name: "Phishing", value: count("Phishing"), color: "#f87171" },
  ];

  return (
    <section className="max-w-3xl mx-auto px-4 py-10 text-center">
      <h1 className="text-3xl font-bold mb-6">Dashboard</h1>
      <p className="text-slate-400 mb-6">Total scans: {items.length}</p>
      <div className="flex justify-center">
        <PieChart width={350} height={300}>
          <Pie data={data} dataKey="value" nameKey="name" outerRadius={100} label>
            {data.map((d) => (
              <Cell key={d.name} fill={d.color} />
            ))}
          </Pie>
          <Tooltip />
          <Legend />
        </PieChart>
      </div>
    </section>
  );
}