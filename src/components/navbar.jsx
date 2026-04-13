import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <span className="navbar-kicker  text-red-500">ShadowGarden</span>
        <h2>The Garden</h2>
      </div>

      <div className="links">
        <Link to="/homepage">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>
      </div>
    </nav>
  );
}
