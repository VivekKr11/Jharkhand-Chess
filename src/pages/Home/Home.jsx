import React from "react";
import { Megaphone } from "lucide-react";
import EmblaCarousel from "../../js/EmblaCarousel.jsx";
import ImageGallery from "./ImageGallery.jsx";
import Info from "./Info/Info.jsx";
import News from "./News/News.jsx";
import InfiniteMovingCard from "../InfiniteMovingCard.jsx";
import "../../css/embla.css";

const OPTIONS = { align: "start", loop: true };
const tournamentTitle = "1st Chess GuruCool Jharkhand School Open Chess Tournament 2026";
const brochureUrl = "https://jharkhandchess.in/pdf/1st%20Chess%20Gurucool%20Jharkhand%20School%20Open2026.pdf";
const announcement = "Upcoming: 1st Chess GuruCool Jharkhand School Open Chess Tournament 2026 scheduled on 20th December 2026 at Palash Auditorium, Doranda, Ranchi (Event Code: 2026/AJCA/E-23) — Total Cash Prize: ₹50,000 & 42 Trophies | Entry Fee: ₹600.";
const SLIDES = Array.from({ length: 4 }, (_, index) => ({
  title: tournamentTitle,
  img: "./gotis/tournaments.svg",
  info: "20 December 2026 · Ranchi",
  brochure: brochureUrl,
  id: index,
}));

const Home = () => (
  <>
    <div className="flex border-y border-[#2C1B16]/10 bg-[#F8F4E1]">
      <div className="flex shrink-0 items-center gap-2 bg-[#2C1B16] px-3 py-2.5 text-xs font-bold text-[#F8F4E1] sm:px-5 sm:text-sm">
        <Megaphone className="h-4 w-4" /> <span>Latest Updates</span>
      </div>
      <div className="custom-gradient flex-1 overflow-x-hidden py-0 md:py-1">
        <div className="updates-marquee flex w-max py-2 hover:[animation-play-state:paused]">
          {[0, 1].map((copy) => (
            <div key={copy} aria-hidden={copy === 1} className="flex shrink-0 items-center">
              <span className="mx-6 inline-block text-xs font-bold text-[#2C1B16] md:text-sm">
                <img src="/star.svg" alt="" className="mr-2 inline-block h-4 w-4 align-[-3px]" />{announcement}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>

    <main>
      <section className="home-showcase relative isolate h-[calc(100svh-10rem)] min-h-[560px] overflow-hidden md:h-[calc(100svh-12rem)] md:min-h-[600px]" aria-label="Upcoming chess tournaments">
        <img src="/props/chess-hero-bg-hq.jpg" alt="A row of chess pieces on a warm ivory chessboard" className="home-showcase-image absolute inset-0 h-full w-full object-cover" />
        <div className="home-showcase-overlay absolute inset-0" />
        <div className="home-tournament-band absolute inset-x-0 bottom-0 px-4 py-4 sm:px-8 md:py-6">
          <div className="mx-auto max-w-7xl">
            <div className="mb-2 flex items-center justify-between gap-4 px-1">
              <h1 id="upcoming-tournaments-title" className="font-playfair text-xl font-bold text-[#2C1B16] sm:text-2xl">Upcoming Tournaments</h1>
              <span className="hidden text-xs font-semibold text-[#5b4037] sm:block">Swipe to explore&nbsp; →</span>
            </div>
            <div className="home-tournament-carousel">
              <EmblaCarousel slides={SLIDES} options={OPTIONS} />
            </div>
          </div>
        </div>
      </section>
      <section className="bg-white py-12 md:py-16" aria-labelledby="about-ajca-heading">
        <Info />
      </section>
    </main>

    <News />
    <div id="home-gallery"><ImageGallery /></div>
    <InfiniteMovingCard />
  </>
);

export default Home;
