import { Routes, Route } from "react-router-dom";

import Header from "./components/Header";
import FloatingAI from "./components/FloatingAI";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Practice from "./pages/Practice";
import Interview from "./pages/Interview";
import Progress from "./pages/Progress";
import Admin from "./pages/Admin";
import AIChat from "./pages/AIChat";

function App() {
  return (
    <>
      <Header />
      <FloatingAI />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/practice" element={<Practice />} />
        <Route path="/interview" element={<Interview />} />
        <Route path="/progress" element={<Progress />} />
        <Route path="/admin" element={<Admin />} />
        <Route path="/ai" element={<AIChat />} />
      </Routes>
    </>
  );
}

export default App;
