import "../assets/styles/main.css";
import logoVideoBelajar from '../assets/Logo.png'


export default function Footer() {
  return (
    <footer className="footer-container">
      <div className="footer-top">
        <div className="footer-brand">
          <img
            className="footer-logo"
            src={logoVideoBelajar}
            alt="logo video Belajar"
          />
          <p className="body-large-bold footer-tagline">
            Gali Potensi Anda Melalui Pembelajaran Video di hariesok.id!
          </p>
          <address className="body-medium-regular footer-address">
            Jl. Usman Effendi No. 50 Lowokwaru, Malang
          </address>
          <p className="body-medium-regular footer-number">+62-877-7123-1234</p>
        </div>
        <nav className="footer-nav">
          <div className="footer-col">
            <h4 className="body-medium-bold footer-col-title">Kategori</h4>
            <ul className="footer-links">
              <li>
                <a href="#">Digital & Teknologi</a>
              </li>
              <li>
                <a href="#">Pemasaran</a>
              </li>
              <li>
                <a href="#">Manajemen Bisnis</a>
              </li>
              <li>
                <a href="#">Pengembangan Diri</a>
              </li>
              <li>
                <a href="#">Desain</a>
              </li>
            </ul>
          </div>
          <div className="footer-col">
            <h4 className="body-medium-bold footer-col-title">Perusahaan</h4>
            <ul className="footer-links">
              <li>
                <a href="#">Tentang Kami</a>
              </li>
              <li>
                <a href="#">FAQ</a>
              </li>
              <li>
                <a href="#">Kebijakan Privasi</a>
              </li>
              <li>
                <a href="#">Ketentuan Layanan</a>
              </li>
              <li>
                <a href="#">Bantuan</a>
              </li>
            </ul>
          </div>
          <div className="footer-col">
            <h4 className="body-medium-bold footer-col-title">Komunitas</h4>
            <ul className="footer-links">
              <li>
                <a href="#">Tips Sukses</a>
              </li>
              <li>
                <a href="#">Blog</a>
              </li>
            </ul>
          </div>
        </nav>
      </div>
      <hr className="footer-divider" />
      <div className="footer-bottom">
        <p className="body-medium-medium footer-copyright">
          @2023 Gerobak Sayur All Rights Reserved.
        </p>
        <div className="footer-socials">
          <a href="#" className="social-icon" aria-label="LinkedIn">
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
              <rect x="2" y="9" width="4" height="12"></rect>
              <circle cx="4" cy="4" r="2"></circle>
            </svg>
          </a>
          <a href="#" className="social-icon" aria-label="Facebook">
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
            </svg>
          </a>
          <a href="#" className="social-icon" aria-label="Instagram">
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
              <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
            </svg>
          </a>
          <a href="#" className="social-icon" aria-label="Twitter">
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"></path>
            </svg>
          </a>
        </div>
      </div>
    </footer>
  );
}
