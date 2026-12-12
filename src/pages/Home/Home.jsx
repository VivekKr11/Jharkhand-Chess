import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Megaphone, Newspaper, ChevronRight, Calendar, MapPin, FileText } from "lucide-react";
import ImageGallery from "./ImageGallery.jsx";
import Info from "./Info/Info.jsx";
import News, { FEATURED_EVENTS } from "./News/News.jsx";

const Home = () => {
  const [selectedEvent, setSelectedEvent] = useState(null);
  const location = useLocation();

  useEffect(() => {
    if (location.state?.featuredEventId) {
      const event = FEATURED_EVENTS.find((item) => item.id === location.state.featuredEventId);
      if (event) setSelectedEvent(event);
    }
  }, [location.state]);

  return (
  <>
    <div className="home-updates flex">
      <div className="home-updates-label flex shrink-0 items-center gap-3 px-3 py-2 text-sm font-bold sm:px-8 sm:text-base">
        <Megaphone className="h-6 w-6" aria-hidden="true" /> <span>Latest Updates</span>
      </div>
      <div className="flex-1 overflow-x-hidden">
        <div className="updates-marquee flex w-max py-2 hover:[animation-play-state:paused]">
          {[0, 1].map((copy) => (
            <div key={copy} aria-hidden={copy === 1} className="flex shrink-0 items-center">
              <span className="mx-6 inline-block whitespace-nowrap text-sm">
                Upcoming: 1st Chess GuruCool Jharkhand School Open Chess Tournament 2026 scheduled on 20 December 2026 at Palash Auditorium, Doranda, Ranchi (Event Code: 2026/AJCA/E-23) — Total Cash Prize: ₹50,000 &amp; 42 Trophies | Entry Fee: ₹600.
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>

    <main className="home-main">
      <section aria-label="Association news and announcements" className="home-panels mx-auto grid grid-cols-1 items-stretch gap-3 lg:grid-cols-[0.92fr_2fr_0.84fr]">
        <section className="home-panel home-about overflow-hidden lg:order-2" aria-labelledby="home-about-title">
          <h1 id="home-about-title" className="home-panel-heading">About Us</h1>
          <Info />
          <News selectedEvent={selectedEvent} setSelectedEvent={setSelectedEvent} />
        </section>

        <aside className="home-panel home-news flex flex-col overflow-hidden lg:order-1">
          <h2 className="home-panel-heading"><Link to="/news">Latest News</Link></h2>
          <div className="flex flex-1 flex-col items-center justify-center px-5 py-5 text-center">
            <Newspaper className="my-3 h-20 w-20 text-[#2C1B16]" strokeWidth={1.7} aria-hidden="true" />
            <h3 className="mt-2 text-lg font-bold text-[#2C1B16]">News Updates</h3>
            <p className="mt-2 text-sm leading-snug text-[#2C1B16]">No news at the moment.</p>
            <Link to="/news" className="home-pill mt-4">
              View More <ChevronRight className="h-4 w-4" />
            </Link>
          </div>
        </aside>

        <aside className="home-panel home-announcement flex flex-col overflow-hidden lg:order-3">
          <h2 className="home-panel-heading"><Link to="/announcements">Announcement</Link></h2>
          <div className="flex flex-1 flex-col justify-between px-4 py-4 text-left">
            <div className="space-y-3">
              <div className="flex items-center justify-center gap-2 text-center">
                <Megaphone className="h-5 w-5 shrink-0 text-[#2C1B16]" aria-hidden="true" />
                <h3 className="text-base font-bold text-[#2C1B16]">Upcoming Tournaments</h3>
              </div>

              <div className="space-y-2.5">
                <div className="rounded-xl border border-[#2C1B16]/15 bg-white/80 p-3 shadow-sm">
                  <p className="text-xs font-bold leading-snug text-[#2C1B16]">
                    1st Chess GuruCool Jharkhand School Open Chess Tournament 2026
                  </p>
                  <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-[#58362b]">
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="h-3 w-3" /> 20 Dec 2026
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-3 w-3" /> Ranchi
                    </span>
                  </div>
                  <a
                    href="https://jharkhandchess.in/pdf/1st%20Chess%20Gurucool%20Jharkhand%20School%20Open2026.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-[#6A0E1B] hover:underline"
                  >
                    <FileText className="h-3 w-3" /> View Brochure
                  </a>
                </div>

                <div className="rounded-xl border border-[#2C1B16]/15 bg-white/80 p-3 shadow-sm">
                  <p className="text-xs font-bold leading-snug text-[#2C1B16]">
                    1st Chessmasters Club Bokaro Open Rapid Chess Tournament 2027
                  </p>
                  <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-[#58362b]">
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="h-3 w-3" /> 10 Jan 2027
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-3 w-3" /> Bokaro
                    </span>
                  </div>
                  <a
                    href="https://jharkhandchess.in/pdf/1st%20CHESSMASTERS%20CLUB%20OPEN%20RAPID%20%20Chess%20Tournament%202027.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-[#6A0E1B] hover:underline"
                  >
                    <FileText className="h-3 w-3" /> View Brochure
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-4 flex justify-center">
              <Link to="/announcements" className="home-pill">
                Read More <ChevronRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </aside>
      </section>
      <ImageGallery />
    </main>
  </>
  );
};

export default Home;
