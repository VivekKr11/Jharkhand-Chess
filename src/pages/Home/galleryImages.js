export const GALLERY_IMAGES = [
  { src: "/events/2.jpg", alt: "Jharkhand chess championship participants" },
  { src: "/props/first.jpg", alt: "Chess gallery photograph 1" },
  { src: "/props/second.jpg", alt: "Chess gallery photograph 2" },
  { src: "/events/3.jpg", alt: "Young chess championship participants" },
  { src: "/props/third.jpg", alt: "Chess gallery photograph 3" },
  { src: "/props/fourth.jpg", alt: "Chess gallery photograph 4" },
  { src: "/props/five.jpg", alt: "Chess gallery photograph 5" },
  ...Array.from({ length: 6 }, (_, index) => ({
    src: `/Gallery/gallery${index + 1}.jpg`,
    alt: `AJCA gallery photograph ${index + 1}`,
  })),
];
