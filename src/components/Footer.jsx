import { Link } from "react-router-dom";
import styles from "./Footer.module.css";

function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.footerTop}>
        {/* Column 1 */}
        <div className={styles.footerCol}>
          <h3>SVD Events</h3>
          <p>
            We make your special moments elegant, beautiful, and unforgettable
            with our premium decoration services.
          </p>
        </div>

        {/* Column 2 */}
        <div className={styles.footerCol}>
          <h3>Quick Links</h3>
          <p><Link to="/">Home</Link></p>
          <p><Link to="/about">About Us</Link></p>
          <p><Link to="/services">Services</Link></p>
          <p><Link to="/contact">Contact Us</Link></p>
        </div>

        {/* Column 3 */}
        <div className={styles.footerCol}>
          <h3>Contact Info</h3>
          <p>📍 Location: Amberpet, Hyderabad</p>
          <p>📞 Phone: +91 99893 96354</p>
          <p>📧 Email: siddhivinayakadecorations@gmail.com</p>
        </div>
      </div>

      <div className={styles.footerBottom}>
        © 2025 SVD Events. All Rights Reserved.
      </div>
    </footer>
  );
}

export default Footer;
