import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home.jsx";
import Analyzer from "./pages/Analyzer.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import History from "./pages/History.jsx";
import Awareness from "./pages/Awareness.jsx";
import About from "./pages/About.jsx";
import Footer from "./components/Footer.jsx";

function App() {
  return (
    <div className="min-h-screen bg-gray-900 text-white flex flex-col">
      <nav className="flex gap-6 p-4 bg-gray-800 border-b border-gray-700">
        <a href="/" className="hover:text-blue-400">Home</a>
        <a href="/analyzer" className="hover:text-blue-400">Analyzer</a>
        <a href="/dashboard" className="hover:text-blue-400">Dashboard</a>
        <a href="/history" className="hover:text-blue-400">History</a>
        <a href="/awareness" className="hover:text-blue-400">Awareness</a>
        <a href="/about" className="hover:text-blue-400">About</a>
      </nav>

      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/analyzer" element={<Analyzer />} />
          <Route path="/history" element={<History />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/awareness" element={<Awareness />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </main>

      <Footer />
    </div>
  );
}

export default App;