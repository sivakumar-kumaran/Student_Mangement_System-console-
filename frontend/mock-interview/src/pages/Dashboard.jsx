import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

export default function Dashboard() {
  const { user } = useContext(AuthContext);

  return (
    <div className="page">
      <h2>User Dashboard</h2>
      <p>Email: {user?.email}</p>
      <p>Completed Interviews: 3</p>
      <p>Average Score: 72%</p>
    </div>
  );
}
