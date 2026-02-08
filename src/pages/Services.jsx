import styles from "./Services.module.css";

function Services() {
  return (
    <div className={styles.page}>
      <div className={styles.servicesSection}>
        <h1 className={styles.title}>Our Services</h1>
        <div className={styles.underline}></div>

        <p className={styles.introText}>
          At <strong>SVD Events</strong>, we provide a wide range of premium
          decoration services crafted with creativity, passion, and perfection.
          Whether it’s a wedding, birthday celebration, corporate event, or a
          special gathering, our team transforms your venue into a stunning and
          unforgettable experience.
        </p>

        <div className={styles.serviceGrid}>
          <div className={styles.serviceCard}>
            <h3>Wedding Decorations</h3>
            <p>
              Elegant and luxurious wedding setups tailored to your theme,
              style, and tradition.
            </p>
          </div>

          <div className={styles.serviceCard}>
            <h3>Birthday Themes</h3>
            <p>
              Creative and personalized birthday decoration themes for all
              ages and styles.
            </p>
          </div>

          <div className={styles.serviceCard}>
            <h3>Corporate Events</h3>
            <p>
              Professional decorations for office functions, inaugurations,
              conferences, and events.
            </p>
          </div>

          <div className={styles.serviceCard}>
            <h3>Flower Decorations</h3>
            <p>
              Premium floral arrangements for stages, entrances, and event
              venues.
            </p>
          </div>

          <div className={styles.serviceCard}>
            <h3>Stage & Mandap Setup</h3>
            <p>
              Beautiful designer stages and mandaps crafted with lighting and
              decor.
            </p>
          </div>

          <div className={styles.serviceCard}>
            <h3>Customized Decoration</h3>
            <p>
              Have a vision? We bring your unique decoration ideas to life with
              creativity.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Services;
