import { useEffect } from "react";
import { GALLERY_IMAGES } from "./Home/galleryImages.js";

const GalleryPage = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="reports-page">
      <div className="reports-heading">
        <img src="/logo/horse.png" alt="" />
        <div>
          <h1>Image Gallery</h1>
          <p>Moments from chess in Jharkhand</p>
        </div>
        <img src="/logo/horse.png" alt="" className="scale-x-[-1]" />
      </div>
      <div className="gallery-page-grid">
        {GALLERY_IMAGES.map((image) => (
          <a key={image.src} href={image.src} target="_blank" rel="noreferrer" aria-label={`${image.alt} (opens in a new tab)`}>
            <img src={image.src} alt={image.alt} loading="lazy" />
          </a>
        ))}
      </div>
    </main>
  );
};

export default GalleryPage;
