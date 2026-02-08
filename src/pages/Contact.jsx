import styles from "./Contact.module.css";

function Contact() {
  return (
    <div className={styles.page}>
      <div className={styles.contactSection}>
        <h1 className={styles.title}>Contact Us</h1>
        <div className={styles.underline}></div>

        {/* Info Boxes */}
        <div className={styles.infoRow}>
          <div className={styles.infoBox}>
            <h3>Rajadhani Gardens</h3>
            <p>Location : Kothapet, DilsukhNagar</p>
            <p>Timings : 9:00 AM – 9:00 PM</p>
            <p>Phone No : 9989396354</p>
          </div>

          <div className={styles.infoBox}>
            <h3>JMR Gardens</h3>
            <p>Location : Manneguda</p>
            <p>Timings : 9:00 AM – 9:00 PM</p>
            <p>Phone No : 9989396354</p>
          </div>

          <div className={styles.infoBox}>
            <h3>BMR Convention</h3>
            <p>Location : Manneguda</p>
            <p>Timings : 9:00 AM – 9:00 PM</p>
            <p>Phone No : 9989396354</p>
          </div>
        </div>

        {/* Icons */}
        <div className={styles.iconsSection}>
          <h2 className={styles.iconsTitle}>Connect With Us</h2>

          <div className={styles.contactIcons}>
            <a
              href="https://www.instagram.com/siddhi_vinayaka_decorations?igsh=YWxuOWRibjM4a2lw"
              target="_blank"
              rel="noreferrer"
              className={styles.iconBox}
            >
              <i className="fa-brands fa-instagram"></i>
              <p>Instagram</p>
            </a>

            <a
              href="https://wa.me/9989396354"
              target="_blank"
              rel="noreferrer"
              className={styles.iconBox}
            >
              <i className="fa-brands fa-whatsapp"></i>
              <p>WhatsApp</p>
            </a>

            <a
              href="mailto:siddhivinayakadecorations@gmail.com"
              className={styles.iconBox}
            >
              <i className="fa-solid fa-envelope"></i>
              <p>Mail</p>
            </a>

            <a
              href="tel:+919989396354"
              className={styles.iconBox}
            >
              <i className="fa-solid fa-phone"></i>
              <p>Call Now</p>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Contact;
