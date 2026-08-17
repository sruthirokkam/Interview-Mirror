import { Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
import History from "./pages/History";
import Home from "./pages/Home";
import Practice from "./pages/Practice";
import SessionDetails from "./pages/SessionDetails";

function App() {
  return (
    <div className="min-h-screen text-violet-50">
      <div className="fixed inset-0 -z-10 bg-hero-grid opacity-70" />
      <div className="pointer-events-none fixed inset-0 -z-10">
        <div className="absolute -top-32 -left-24 h-96 w-96 rounded-full bg-fuchsia-500/20 blur-[120px]" />
        <div className="absolute top-20 right-0 h-80 w-80 rounded-full bg-amber-300/10 blur-[120px]" />
        <div className="absolute bottom-0 left-1/3 h-96 w-96 rounded-full bg-violet-500/20 blur-[140px]" />
      </div>
      <Navbar />
      <main className="pb-16 pt-8 sm:pt-10">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/practice" element={<Practice />} />
          <Route path="/history" element={<History />} />
          <Route path="/history/:id" element={<SessionDetails />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
