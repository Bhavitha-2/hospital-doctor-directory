
function Navbar({ onHome, onDoctors, onAbout, onRegister, onLogin }) {
  return (
    <nav className="navbar">
      <h2>MediFind</h2>

      <div>
        <a href="#home" onClick={onHome}>Home</a>
        <a href="#doctors" onClick={onDoctors}>Doctors</a>
        <a href="#about" onClick={onAbout}>About</a>

        <button onClick={onRegister}>Register</button>
        <button onClick={onLogin}>Login</button>
      </div>
    </nav>
  );
}

export default Navbar;
