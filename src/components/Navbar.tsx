import { Link, useLocation } from "react-router-dom";
import { topics } from "../data/topics";
import "../css/navbar.css"

export default function Navbar() {
  const location = useLocation();

  return (
    <nav className="navbar">
      <div className="nav-left">
        <Link to="/" className="brand">
          Optimization Lab
        </Link>
      </div>

      <div className="nav-right">
        {topics.map((t) => (
          <Link
            key={t.id}
            to={`/algorithm/${t.id}`}
            className={
              location.pathname.includes(t.id)
                ? "nav-link active"
                : "nav-link"
            }
          >
            {t.name}
          </Link>
        ))}

        <Link
          to="/about"
          className={
            location.pathname === "/about"
              ? "nav-link active"
              : "nav-link"
          }
        >
          About
        </Link>
      </div>
    </nav>
  );
}