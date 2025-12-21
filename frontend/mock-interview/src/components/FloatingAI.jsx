import { useNavigate } from "react-router-dom";

export default function FloatingAI() {
  const navigate = useNavigate();

  return (
    <div className="floating-ai" onClick={() => navigate("/ai")}>
      🤖
    </div>
  );
}
