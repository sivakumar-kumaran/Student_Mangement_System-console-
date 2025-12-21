import { Link } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import ThemeToggle from "./ThemeToggle";

export default function Header() {
  const { user, logout } = useContext(AuthContext);

  return (
    <header className="header">
      <h2>MockInterview</h2>

      <nav>
        <Link to="/">Home</Link>
        <Link to="/practice">Practice</Link>
        <Link to="/interview">Interview</Link>
        <Link to="/progress">Progress</Link>

        {!user && <Link to="/login">Login</Link>}

        {user && (
          <>
            <span>{user.email}</span>
            {user.isAdmin && <Link to="/admin">Admin</Link>}
            <button onClick={logout}>Logout</button>
          </>
        )}
        <ThemeToggle />
      </nav>
    </header>
  );
}
