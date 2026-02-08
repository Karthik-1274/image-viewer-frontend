import styles from "./About.module.css";

function About() {
  return (
    <div className={styles.page}>
      <div className={styles.aboutSection}>
        <h1 className={styles.title}>About Us</h1>
        <div className={styles.underline}></div>

        <div className={styles.aboutContent}>
          Welcome to <strong>SVD Events</strong>, your trusted partner for elegant
          and premium event decoration services. We specialize in transforming
          venues into breathtaking visual experiences that create lasting
          memories. With a passion for creativity and attention to detail, we
          bring your vision to life—whether it's a wedding, birthday, corporate
          event, or any celebration.
        </div>

        {/* 3 Boxes */}
        <div className={styles.aboutBoxes}>
          <div className={styles.box}>
            <h3>🎉 Our Mission</h3>
            <p>
              To deliver stunning, high-quality decoration services that make
              every event unique, beautiful, and memorable, while maintaining
              trust and long-term relationships with our clients.
            </p>
          </div>

          <div className={styles.box}>
            <h3>🌟 Why Choose Us?</h3>
            <p>
              We provide top-class designs, premium materials, creative
              backdrops, and personalized themes—all crafted with dedication and
              perfection. We have experience of over <strong>20 years</strong> in
              this field.
            </p>
          </div>

          <div className={styles.box}>
            <h3>💐 What We Offer</h3>
            <p>
              • Wedding Decorations <br />
              • Birthday Themes <br />
              • Corporate Event Setup <br />
              • Flower Decorations <br />
              • Stage, Mandap, and Lighting Setup
            </p>
          </div>
        </div>

        {/* Team Section */}
        <div className={styles.teamSection}>
          <h2 className={styles.teamTitle}>Meet Our Team</h2>

          <div className={styles.teamMembers}>
            <div className={styles.member}>
              <img src="https://via.placeholder.com/180" alt="Team Member" />
              <h4>N Ramu</h4>
              <p>Founder & Designer</p>
            </div>

            <div className={styles.member}>
              <img src="https://via.placeholder.com/180" alt="Team Member" />
              <h4>N Deepak</h4>
              <p>Event Coordinator</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default About;
