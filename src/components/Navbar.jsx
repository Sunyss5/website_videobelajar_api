import { useState } from "react";
import { Link } from "react-router";
import "../assets/styles/main.css";
import logoVideoBelajar from "../assets/Logo.png";
import profilePicture from "../assets/profile.png";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => setIsMenuOpen((prev) => !prev);
  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header className="navbar-container">
      <div className="navbar-main">
        <Link className="box-logo-videobelajar" to="/">
          <img
            className="logo-videobelajar"
            src={logoVideoBelajar}
            alt="logo video belajar"
          />
        </Link>
        <a className="kategori body-medium-medium" href="#koleksi-kelas">
          Kategori
        </a>
      </div>

      <div className="navbar-profile-wrapper">
        <button
          type="button"
          className="profile-trigger"
          onClick={toggleMenu}
          aria-expanded={isMenuOpen}
          aria-label="Menu profil"
        >
          <img
            className="profile-picture"
            src={profilePicture}
            alt="foto profile"
          />
        </button>

        <button
          type="button"
          className="navbar-hamburger"
          onClick={toggleMenu}
          aria-expanded={isMenuOpen}
          aria-label="Menu navigasi"
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <line x1="3" y1="12" x2="21" y2="12"></line>
            <line x1="3" y1="6" x2="21" y2="6"></line>
            <line x1="3" y1="18" x2="21" y2="18"></line>
          </svg>
        </button>

        {isMenuOpen && (
          <div className="navbar-dropdown" role="menu">
            <a
              href="#koleksi-kelas"
              className="navbar-dropdown-item body-medium-medium"
              onClick={closeMenu}
            >
              Profil Saya
            </a>
            <a
              href="#koleksi-kelas"
              className="navbar-dropdown-item body-medium-medium"
              onClick={closeMenu}
            >
              Kelas Saya
            </a>
            <a
              href="#koleksi-kelas"
              className="navbar-dropdown-item body-medium-medium"
              onClick={closeMenu}
            >
              Pesanan Saya
            </a>
            <Link
              to="/login"
              className="navbar-dropdown-item navbar-dropdown-logout body-medium-medium"
              onClick={closeMenu}
            >
              <span>Keluar</span>
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                <polyline points="16 17 21 12 16 7" />
                <line x1="21" y1="12" x2="9" y2="12" />
              </svg>
            </Link>
          </div>
        )}
      </div>
    </header>
  );
}
