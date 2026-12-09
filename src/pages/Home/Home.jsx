import { CalendarDays, Megaphone, ChevronRight } from "lucide-react";
import ImageGallery from "./ImageGallery.jsx";
import Info from "./Info/Info.jsx";
import News, { FEATURED_EVENTS } from "./News/News.jsx";
import InfiniteMovingCard from "../InfiniteMovingCard.jsx";

const brochureUrl = "https://jharkhandchess.in/pdf/1st%20Chess%20Gurucool%20Jharkhand%20School%20Open2026.pdf";
const announcement = "Upcoming: 1st Chess GuruCool Jharkhand School Open Chess Tournament 2026 scheduled on 20th December 2026 at Palash Auditorium, Doranda, Ranchi (Event Code: 2026/AJCA/E-23) — Total Cash Prize: ₹50,000 & 42 Trophies | Entry Fee: ₹600.";

const scrollToSection = (id) => {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
};

const Home = () => (
  <>
    <div className="home-updates flex">
      <div className="home-updates-label flex shrink-0 items-center gap-3 px-3 py-2 text-sm font-bold sm:px-8 sm:text-base">
        <Megaphone className="h-6 w-6" aria-hidden="true" /> <span>Latest Updates</span>
      </div>
      <div className="flex-1 overflow-x-hidden">
        <div className="updates-marquee flex w-max py-2 hover:[animation-play-state:paused]">
          {[0, 1].map((copy) => (
            <div key={copy} aria-hidden={copy === 1} className="flex shrink-0 items-center">
              <span className="mx-6 inline-block text-sm">
                {announcement}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>

    <main className="home-main">
      <section aria-label="Association news and announcements" className="home-panels mx-auto grid grid-cols-1 items-stretch gap-3 lg:grid-cols-[0.92fr_2fr_0.84fr]">
        <aside className="home-panel home-news flex flex-col overflow-hidden">
          <h2 className="home-panel-heading">Latest News</h2>
          <ul className="flex flex-1 flex-col divide-y divide-[#2C1B16]/10 px-5">
            {FEATURED_EVENTS.slice(0, 4).map((event) => (
              <li key={event.id} className="flex flex-1">
                <button type="button" onClick={() => scrollToSection("featured-events")} className="group flex w-full items-center gap-3 py-2 text-left text-[#2C1B16]">
                  <ChevronRight className="h-4 w-4 shrink-0 text-[#2C1B16] transition-transform group-hover:translate-x-1" />
                  <span>
                    <span className="block text-sm leading-snug">{event.title}</span>
                    <span className="mt-1 block text-xs text-[#745f54]">{event.date}</span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
          <button type="button" onClick={() => scrollToSection("featured-events")} className="home-pill mx-auto mb-4">
            View More <ChevronRight className="h-4 w-4" />
          </button>
        </aside>

        <section className="home-panel home-about overflow-hidden" aria-labelledby="home-about-title">
          <h1 id="home-about-title" className="home-panel-heading">About Us</h1>
          <img src="/props/chess-hero-bg-hq4.png" alt="Ivory chess pieces on a warm chessboard" className="home-hero-image w-full object-cover" />
          <div className="home-featured">
            <h2 className="home-featured-heading">Featured Events</h2>
            <div className="grid gap-2 px-4 py-2 sm:grid-cols-2">
              {FEATURED_EVENTS.slice(0, 2).map((event) => (
                <button key={event.id} type="button" onClick={() => scrollToSection("featured-events")} className="home-event rounded-lg p-2 text-center transition">
                  <CalendarDays className="mx-auto mb-1 h-6 w-6 text-[#2C1B16]" aria-hidden="true" />
                  <span className="block text-sm font-bold leading-snug">{event.title}</span>
                  <span className="mt-1 block text-xs text-[#745f54]">{event.date}</span>
                </button>
              ))}
            </div>
            <div className="home-gallery-link"><button type="button" onClick={() => scrollToSection("home-gallery")} className="home-pill">Image Gallery</button></div>
          </div>
        </section>

        <aside className="home-panel home-announcement flex flex-col overflow-hidden">
          <h2 className="home-panel-heading">Announcement</h2>
          <div className="flex flex-1 flex-col items-center justify-center px-5 py-5 text-center">
            <Megaphone className="my-3 h-20 w-20 text-[#2C1B16]" strokeWidth={1.7} aria-hidden="true" />
            <h3 className="mt-2 text-lg font-bold text-[#2C1B16]">Upcoming Tournament</h3>
            <p className="mt-2 text-sm leading-snug text-[#2C1B16]">1st Chess GuruCool Jharkhand School Open Chess Tournament 2026</p>
            <p className="mt-1 text-xs text-[#745f54]">20 December 2026 · Palash Auditorium, Doranda, Ranchi</p>
            <p className="mt-1 text-xs text-[#745f54]">₹50,000 prize pool · 42 trophies</p>
            <a href={brochureUrl} target="_blank" rel="noreferrer" className="home-pill mt-4">
              Read More <ChevronRight className="h-4 w-4" />
            </a>
          </div>
        </aside>
      </section>
      <section aria-label="AJCA and affiliated organizations" className="home-partners">
        <div className="home-partners-grid mx-auto">
          {[
            { src: "/logo/logo.png", alt: "All Jharkhand Chess Association", label: "AJCA" },
            { src: "/logo/footerLogo1.png", alt: "All India Chess Federation" },
            { src: "/logo/footeLogo2.png", alt: "International Chess Federation" },
            { src: "/logo/footerLogo3.png", alt: "Chess federation partner" },
            { src: "/logo/footerLogo4.png", alt: "Ministry of Youth Affairs and Sports, Government of India" },
            { src: "/logo/footerLogo5.png", alt: "Sports India" },
          ].map((partner) => (
            <div key={partner.src} className="home-partner">
              <img src={partner.src} alt={partner.alt} />
              {partner.label && <span aria-hidden="true">{partner.label}</span>}
            </div>
          ))}
        </div>
      </section>
    </main>

    <section className="bg-white px-4 py-12 sm:px-6 md:py-16" aria-labelledby="about-ajca-heading">
      <Info />
    </section>
    <News />
    <div id="home-gallery"><ImageGallery /></div>
    <InfiniteMovingCard />
  </>
);

export default Home;
