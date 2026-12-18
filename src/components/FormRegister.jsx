import "../assets/styles/main.css";
import ButtonGoogle from "./ButtonGoogle";
import { Link } from "react-router";


export default function FormRegister() {
  return (
    <main className="auth-main">
      <section className="auth-card">
        <div className="auth-header">
          <h3 className="heading-3 auth-title">Pendaftaran Akun</h3>
          <p className="body-medium-regular auth-subtitle">
            Yuk, daftarkan akunmu sekarang juga!
          </p>
        </div>

        <form className="auth-form" action="#">
          <div className="auth-fields">
            <div className="form-group">
              <label
                className="body-medium-regular form-label"
                htmlFor="fullname"
              >
                Nama Lengkap <span className="form-required">*</span>
              </label>
              <input
                className="form-input"
                type="text"
                id="fullname"
                name="fullname"
                required
              />
            </div>

            <div className="form-group">
              <label className="body-medium-regular form-label" htmlFor="email">
                E-Mail <span className="form-required">*</span>
              </label>
              <input
                className="form-input"
                type="email"
                id="email"
                name="email"
                required
              />
            </div>

            <div className="form-group">
              <label className="body-medium-regular form-label" htmlFor="phone">
                No. Hp <span className="form-required">*</span>
              </label>
              <div className="form-phone">
                <div className="form-phone-code">
                  <span className="form-phone-flag" aria-hidden="true"></span>
                  <select
                    className="form-select"
                    name="country-code"
                    aria-label="Kode negara"
                  >
                    <option value="+62">+62</option>
                    <option value="+60">+60</option>
                    <option value="+65">+65</option>
                  </select>
                </div>
                <input
                  className="form-input"
                  type="tel"
                  id="phone"
                  name="phone"
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label
                className="body-medium-regular form-label"
                htmlFor="password"
              >
                Kata Sandi <span className="form-required">*</span>
              </label>
              <div className="form-password">
                <input
                  className="form-input"
                  type="password"
                  id="password"
                  name="password"
                  required
                />
                <button
                  type="button"
                  className="form-password-toggle"
                  aria-label="Tampilkan kata sandi"
                >
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"></path>
                    <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"></path>
                    <path d="M14.12 14.12a3 3 0 1 1-4.24-4.24"></path>
                    <line x1="1" y1="1" x2="23" y2="23"></line>
                  </svg>
                </button>
              </div>
            </div>

            <div className="form-group">
              <label
                className="body-medium-regular form-label"
                htmlFor="confirm-password"
              >
                Konfirmasi Kata Sandi <span className="form-required">*</span>
              </label>
              <div className="form-password">
                <input
                  className="form-input"
                  type="password"
                  id="confirm-password"
                  name="confirm-password"
                  required
                />
                <button
                  type="button"
                  className="form-password-toggle"
                  aria-label="Tampilkan konfirmasi kata sandi"
                >
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"></path>
                    <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"></path>
                    <path d="M14.12 14.12a3 3 0 1 1-4.24-4.24"></path>
                    <line x1="1" y1="1" x2="23" y2="23"></line>
                  </svg>
                </button>
              </div>
            </div>

            <a className="body-medium-regular auth-forgot" href="#">
              Lupa Password?
            </a>
          </div>

          <div className="auth-actions">
            <button
              type="submit"
              className="btn button-primary-contained auth-btn"
            >
              Daftar
            </button>
            <Link className="btn button-primary-shadow auth-btn" to="/login">
              Masuk
            </Link>
          </div>
        </form>

        <ButtonGoogle text="Daftar dengan Google" />
      </section>
    </main>
  );
}
