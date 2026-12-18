import "../assets/styles/main.css";
import logoVideoBelajar from "../assets/Logo.png";

export default function NavbarAuth() {
  return (
    <header className="navbar-container">
      <div className="navbar-main">
        <a className="box-logo-videobelajar" href="/">
          <img
            className="logo-videobelajar"
            src={logoVideoBelajar}
            alt="logo video belajar"
          />
        </a>
      </div>
    </header>
  );
}
