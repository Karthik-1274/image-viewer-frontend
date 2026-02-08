// import { useEffect, useState } from "react";
// import { useParams, useNavigate } from "react-router-dom";
// import styles from "./Gallery.module.css";

// const CATEGORY_MAP = {
//   mrg: "Marriage Mandaps",
//   hbd: "Birthday",
//   recep: "Reception",
//   haldi: "Haldi Function"
// };

// function Gallery() {
//   const { category } = useParams();
//   const navigate = useNavigate();

//   const [images, setImages] = useState([]);
//   const [selectedImg, setSelectedImg] = useState(null);

//   useEffect(() => {
//     // TEMPORARY: frontend-only (public/images)
//     fetch(`/gallery-data/${category}.json`)
//       .then((res) => res.json())
//       .then((data) => setImages(data))
//       .catch(() => setImages([]));
//   }, [category]);

//   return (
//     <div className={styles.page}>
//       {/* Title Bar */}
//       <div className={styles.titleBar}>
//         SVD DECORATIONS – {CATEGORY_MAP[category]}
//       </div>

//       {/* Back */}
//       <button className={styles.backBtn} onClick={() => navigate("/")}>
//         ← Back
//       </button>

//       {/* Heading */}
//       <h1 className={styles.heading}>
//         {CATEGORY_MAP[category]} Gallery
//       </h1>

//       {/* Gallery */}
//       <div className={styles.gallery}>
//         {images.map((img, index) => (
//           <img
//             key={index}
//             src={`/images/${category}/${img}`}
//             alt=""
//             onClick={() => setSelectedImg(`/images/${category}/${img}`)}
//           />
//         ))}
//       </div>

//       {/* Modal */}
//       {selectedImg && (
//         <div className={styles.modal} onClick={() => setSelectedImg(null)}>
//           <img src={selectedImg} alt="" />
//         </div>
//       )}
//     </div>
//   );
// }

// export default Gallery;

import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import styles from "./Gallery.module.css";

/* Category display names */
const CATEGORY_MAP = {
  mrg: "Marriage Mandaps",
  hbd: "Birthday",
  recep: "Reception",
  haldi: "Haldi Function"
};

/* Flask backend base URL */
const API_BASE = import.meta.env.VITE_API_BASE;


function Gallery() {
  const { category } = useParams();
  const navigate = useNavigate();

  const [images, setImages] = useState([]);
  const [selectedImg, setSelectedImg] = useState(null);
  const [loading, setLoading] = useState(true);

  /* Fetch images from Flask backend */
  useEffect(() => {
    setLoading(true);

    fetch(`${API_BASE}/api/images/${category}`)
      .then((res) => res.json())
      .then((data) => {
        setImages(data);
        setLoading(false);
      })
      .catch(() => {
        setImages([]);
        setLoading(false);
      });

    // Always open gallery from top
    window.scrollTo(0, 0);
  }, [category]);

  return (
    <div className={styles.page}>
      {/* Title Bar */}
      <div className={styles.titleBar}>
        SVD DECORATIONS – {CATEGORY_MAP[category]}
      </div>

      {/* Back Button */}
      <button className={styles.backBtn} onClick={() => navigate("/")}>
        ← Back
      </button>

      {/* Heading */}
      <h1 className={styles.heading}>
        {CATEGORY_MAP[category]} Gallery
      </h1>

      {/* Loading State */}
      {loading && <p style={{ textAlign: "center" }}>Loading images...</p>}

      {/* Empty State */}
      {!loading && images.length === 0 && (
        <p style={{ textAlign: "center" }}>
          No images available for this category.
        </p>
      )}

      {/* Gallery Grid */}
      <div className={styles.gallery}>
        {images.map((img, index) => (
          <img
            key={index}
            src={`${API_BASE}/images/${category}/${img}`}
            alt=""
            onClick={() =>
              setSelectedImg(`${API_BASE}/images/${category}/${img}`)
            }
          />
        ))}
      </div>

      {/* Image Modal */}
      {selectedImg && (
        <div
          className={styles.modal}
          onClick={() => setSelectedImg(null)}
        >
          <img src={selectedImg} alt="" />
        </div>
      )}
    </div>
  );
}

export default Gallery;
