import "../assets/styles/main.css";

export default function Cta() {
    return(
        <section className="cta-container">
            <div className="cta-content">
                <span className="body-large-medium cta-content-span">NEWSLETTER</span>
                <h3 className="heading-3 cta-content-header">Mau Belajar Lebih Banyak?</h3>
                <p className="body-medium-regular cta-content-desc">Daftarkan dirimu untuk mendapatkan informasi terbaru dan penawaran spesial dari program-program terbaik hariesok.id</p>
            </div>
            <form className="cta-form-container">
                <input className="cta-email-input" type="email" placeholder="Masukkan Emailmu"/>
                <button type="submit" className="btn button-secondary-contained cta-email-button">Subscribe</button>
            </form>
        </section>
    )
}