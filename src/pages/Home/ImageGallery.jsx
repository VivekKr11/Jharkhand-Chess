import { useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import { GALLERY_IMAGES } from "./galleryImages.js";

const ImageGallery = () => {
  const galleryRef = useRef(null);
  const [paused, setPaused] = useState(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const images = [
    ...GALLERY_IMAGES,
  ];

  return (
    <div
      className="home-gallery-row focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#6A0E1B]"
      role="region"
      aria-roledescription="carousel"
      aria-label="Chess image gallery. Use the left and right arrow keys to change images."
      tabIndex={0}
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
          event.preventDefault();
          if (event.key === "ArrowLeft") galleryRef.current?.slidePrev();
          else galleryRef.current?.slideNext();
        }
      }}
    >
      <Swiper
        id="gallery"
        className="home-gallery-images"
        onSwiper={(swiper) => {
          galleryRef.current = swiper;
          if (paused) swiper.autoplay.stop();
        }}
        slidesPerView={1}
        loop
        speed={700}
        autoplay={{ delay: 4000, disableOnInteraction: false, pauseOnMouseEnter: true }}
        modules={[Autoplay]}
      >
          {images.map((image) => (
            <SwiperSlide key={image.src}>
              {({ isActive }) => (
                <a href={image.src} target="_blank" rel="noreferrer" tabIndex={isActive ? 0 : -1} aria-hidden={!isActive}>
                  <img src={image.src} alt={image.alt} loading="lazy" />
                </a>
              )}
            </SwiperSlide>
          ))}
      </Swiper>
      <button
        type="button"
        className="home-gallery-pause"
        aria-label={paused ? "Play image carousel" : "Pause image carousel"}
        onClick={() => {
          if (paused) galleryRef.current?.autoplay.start();
          else galleryRef.current?.autoplay.stop();
          setPaused(!paused);
        }}
      >
        {paused ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
      </button>
    </div>
  );
};

export default ImageGallery;
