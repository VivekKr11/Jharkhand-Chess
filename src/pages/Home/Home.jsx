import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Megaphone, Newspaper, ChevronRight, Calendar, MapPin, FileText, Images } from "lucide-react";
import ImageGallery from "./ImageGallery.jsx";
import Info from "./Info/Info.jsx";
import News, { FEATURED_EVENTS } from "./News/News.jsx";
import { LATEST_NEWS } from "../../data/latestNews.js";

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
      <div className="home-updates">
        <div className="home-updates-inner mx-auto w-full">
          <div className="home-updates-bar flex w-full">
            <div className="home-updates-label flex shrink-0 items-center gap-3 py-2 pl-0 pr-3 text-sm font-bold sm:pr-5 sm:text-base">
              <Megaphone className="h-6 w-6" aria-hidden="true" /> <span>Latest Updates</span>
            </div>
            <div className="flex-1 overflow-x-hidden">
              <div className="updates-marquee flex w-max py-2 hover:[animation-play-state:paused]">
                {[0, 1].map((copy) => (
                  <div key={copy} aria-hidden={copy === 1} className="flex shrink-0 items-center">
                    <span className="updates-marquee-text mx-6 inline-block whitespace-nowrap">
                      Upcoming: Chess Tournament 6.0 scheduled on 03 January 2027 in Ranchi (Event Code: 2026/AJCA/E-27) &nbsp;|&nbsp; Upcoming: 1st Chessmasters Club Bokaro Open Rapid Chess Tournament 2027 scheduled on 10 January 2027 at Chinmaya Vidyalaya Bokaro, Sector-5, B.S. City, Jharkhand (Event Code: 2026/AJCA/E-25).
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <main className="home-main">
          <section aria-label="Association news and announcements" className="home-panels mx-auto grid grid-cols-1 items-stretch gap-3 lg:grid-cols-[0.92fr_2fr_0.84fr]">
            <section id="home-gallery" className="home-panel home-gallery overflow-hidden lg:order-2" aria-labelledby="home-gallery-heading">
              <h1 id="home-gallery-heading" className="home-panel-heading">
                <Images className="h-5 w-5" aria-hidden="true" /> <Link to="/image-gallery">Image Gallery</Link>
              </h1>
              <ImageGallery />
              <News selectedEvent={selectedEvent} setSelectedEvent={setSelectedEvent} />
            </section>

            <aside className="home-panel home-news flex flex-col overflow-hidden lg:order-1">
              <h2 className="home-panel-heading"><Link to="/news">Latest News</Link></h2>
              <div className="flex flex-1 flex-col px-4 py-4 text-left">
                <ul className="divide-y divide-[#d8cdbb]">
                  {LATEST_NEWS.map((item) => (
                    <li key={item.id} className="flex items-start gap-2 py-3 first:pt-0 last:pb-0">
                      <ChevronRight className="mt-0.5 h-4 w-4 shrink-0 text-[#6A0E1B]" aria-hidden="true" />
                      <p className="font-sans text-[13px] font-medium leading-relaxed text-[#2C1B16] line-clamp-4">
                        {item.text}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="flex justify-center px-4 pb-4">
                <Link to="/news" className="home-pill">
                  View More <ChevronRight className="h-4 w-4" aria-hidden="true" />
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
                <div className="rounded-xl border border-[#d8cdbb] bg-[#F8F4E1] p-3 shadow-sm transition-colors hover:bg-[#f2ead8]">
                  <p className="text-xs font-bold leading-snug text-[#2C1B16]">
                    Chess Tournament 6.0
                  </p>
                  <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 font-sans text-[13px] font-medium text-[#58362b]">
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="h-3 w-3" /> 03 Jan 2027
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-3 w-3" /> Ranchi
                    </span>
                  </div>
                  <a
                    href="https://jharkhandchess.in/pdf/Chess%20Tournament%206.0.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-[#2C1B16] hover:underline"
                  >
                    <FileText className="h-3 w-3" /> View Brochure
                  </a>
                </div>

                <div className="rounded-xl border border-[#d8cdbb] bg-[#F8F4E1] p-3 shadow-sm transition-colors hover:bg-[#f2ead8]">
                  <p className="text-xs font-bold leading-snug text-[#2C1B16]">
                    1st Chessmasters Club Bokaro Open Rapid Chess Tournament 2027
                  </p>
                  <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 font-sans text-[13px] font-medium text-[#58362b]">
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="h-3 w-3" /> 10 Jan 2027
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-3 w-3" /> Bokaro
                    </span>
                  </div>
                  <a
                    href="https://jharkhandchess.in/pdf/1st%20Chessmasters%20Club%20Bokaro%20Open%20Rapid%20Chess%20Tournament%202027.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-[#2C1B16] hover:underline"
                  >
                    <FileText className="h-3 w-3" /> View Brochure
                  </a>
                </div>
              </div>
                </div>

                <div className="mt-4 flex justify-center">
                  <Link to="/announcements" className="home-pill">
                    Read More <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </aside>
          </section>
          <section className="home-about" aria-labelledby="home-about-heading">
            <h2 id="home-about-heading" className="home-about-heading">About Us</h2>
            <Info />
          </section>
        </main>
      </>
      );
};

      export default Home;
