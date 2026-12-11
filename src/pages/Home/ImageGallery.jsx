import { useRef } from "react";
import { Link } from "react-router-dom";
import { ChevronLeft, ChevronRight, Images } from "lucide-react";
import { GALLERY_IMAGES } from "./galleryImages.js";

const ImageGallery = () => {
  const galleryRef = useRef(null);

  const scrollGallery = (direction) => {
    const gallery = galleryRef.current;
    if (gallery) {
      gallery.scrollBy({ left: direction * gallery.clientWidth, behavior: "smooth" });
    }
  };

  return (
    <section id="home-gallery" className="home-gallery" aria-labelledby="home-gallery-heading">
      <h2 id="home-gallery-heading" className="home-gallery-heading">
        <Images className="h-5 w-5" aria-hidden="true" /> <Link to="/image-gallery">Image Gallery</Link>
      </h2>
      <div className="home-gallery-row">
        <button type="button" className="home-carousel-arrow" onClick={() => scrollGallery(-1)} aria-label="Previous gallery images">
          <ChevronLeft className="h-5 w-5" />
        </button>
        <div id="gallery" ref={galleryRef} className="home-gallery-images" tabIndex="0" aria-label="Chess image gallery">
          {GALLERY_IMAGES.map((image) => (
            <a key={image.src} href={image.src} target="_blank" rel="noreferrer">
              <img src={image.src} alt={image.alt} loading="lazy" />
            </a>
          ))}
        </div>
        <button type="button" className="home-carousel-arrow" onClick={() => scrollGallery(1)} aria-label="Next gallery images">
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>
      <div className="mt-4 text-center">
        <Link to="/image-gallery" className="home-pill">View More <ChevronRight className="h-4 w-4" aria-hidden="true" /></Link>
      </div>
    </section>
  );
};

export default ImageGallery;
