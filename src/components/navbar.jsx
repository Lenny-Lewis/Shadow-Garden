export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <span className="navbar-kicker">ShadowGarden</span>
        <h2>The Garden</h2>
      </div>

      <div className="links">
        <a href="#home">Home</a>
        <a href="#games">Games</a>
        <a href="#about">About</a>
      </div>
    </nav>
  );
}
