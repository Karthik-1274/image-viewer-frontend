import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import styles from "./Home.module.css";
import Footer from "../components/Footer";
const categories = {
  mrg: "Marriage Mandaps",
  hbd: "Birthday",
  recep: "Reception",
  haldi: "Haldi Function"
};

const sliderImages = [
  "img1.jpg",
  "img2.jpg",
  "img3.jpg",
  "img4.jpg"
];

function Home() {
  const navigate = useNavigate();
  const [active, setActive] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActive((prev) => (prev + 1) % sliderImages.length);
    }, 3500);

    return () => clearInterval(interval);
  }, []);

  return (
    <>
      {/* TITLE */}
      <div className={styles.titleContainer}>
        <h1 className={styles.title}>
          SIDDHI VINAYAKA FLOWER DECORATION
        </h1>
        <div className={styles.subtitle}>
          Make your moments memorable with elegance & beauty
        </div>
      </div>

      {/* SLIDER */}
      <div className={styles.sliderContainer}>
        <div className={styles.slider}>
          <div
            className={styles.list}
            style={{ transform: `translateX(-${active * 100}%)` }}
          >
            {sliderImages.map((img, index) => (
              <div className={styles.item} key={index}>
                <img src={`/images/${img}`} alt="" />
//
              </div>
            ))}
          </div>

          <div className={styles.buttons}>
            <button
              onClick={() =>
                setActive(
                  active > 0 ? active - 1 : sliderImages.length - 1
                )
              }
            >
              &#10094;
            </button>

            <button
              onClick={() =>
                setActive((active + 1) % sliderImages.length)
              }
            >
              &#10095;
            </button>
          </div>

          <ul className={styles.dots}>
            {sliderImages.map((_, index) => (
              <li
                key={index}
                className={`${styles.dot} ${
                  active === index ? styles.active : ""
                }`}
                onClick={() => setActive(index)}
              />
            ))}
          </ul>
        </div>
      </div>

      {/* CATEGORIES */}
      <h2 className={styles.sectionTitle}>Event Categories</h2>

      <div className={styles.categoryGrid}>
        {Object.entries(categories).map(([key, value]) => (
          <div
            key={key}
            className={styles.categoryCard}
            onClick={() => navigate(`/gallery/${key}`)}
          >
            {value}
          </div>
        ))}
      </div>
      <Footer />
    </>
  );
}

export default Home;
