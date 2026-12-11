import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Megaphone, ChevronRight } from "lucide-react";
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
              {FEATURED_EVENTS.slice(0, 2).map((event) => (
                <span key={event.id} className="mx-6 inline-block whitespace-nowrap text-sm">
                  {event.title} · {event.date}
                </span>
              ))}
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
          <ul className="flex flex-1 flex-col divide-y divide-[#2C1B16]/10 px-5">
            {FEATURED_EVENTS.slice(0, 4).map((event) => (
              <li key={event.id} className="flex flex-1">
                <button type="button" onClick={() => setSelectedEvent(event)} className="group flex w-full items-center gap-3 py-2 text-left text-[#2C1B16]">
                  <ChevronRight className="h-4 w-4 shrink-0 text-[#2C1B16] transition-transform group-hover:translate-x-1" />
                  <span>
                    <span className="block text-sm leading-snug">{event.title}</span>
                    <span className="mt-1 block text-xs text-[#745f54]">{event.date}</span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
          <Link to="/news" className="home-pill mx-auto mb-4">
            View More <ChevronRight className="h-4 w-4" />
          </Link>
        </aside>

        <aside className="home-panel home-announcement flex flex-col overflow-hidden lg:order-3">
          <h2 className="home-panel-heading"><Link to="/announcements">Announcement</Link></h2>
          <div className="flex flex-1 flex-col items-center justify-center px-5 py-5 text-center">
            <Megaphone className="my-3 h-20 w-20 text-[#2C1B16]" strokeWidth={1.7} aria-hidden="true" />
            <h3 className="mt-2 text-lg font-bold text-[#2C1B16]">Upcoming Tournament</h3>
            <p className="mt-2 text-sm leading-snug text-[#2C1B16]">No upcoming announcements at the moment.</p>
            <Link to="/announcements" className="home-pill mt-4">
              Read More <ChevronRight className="h-4 w-4" />
            </Link>
          </div>
        </aside>
      </section>
      <ImageGallery />
    </main>
  </>
  );
};

export default Home;
