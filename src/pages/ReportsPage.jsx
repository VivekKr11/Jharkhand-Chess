import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { Newspaper } from "lucide-react";
import News from "./Home/News/News.jsx";
import { LATEST_NEWS } from "../data/latestNews.js";

const ReportsPage = () => {
  const [selectedEvent, setSelectedEvent] = useState(null);
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  if (pathname === "/news") {
    return (
      <main className="reports-page">
        <div className="reports-heading">
          <img src="/logo/horse.png" alt="" />
          <div>
            <h1>Latest News</h1>
            <p>Latest achievements &amp; updates from Jharkhand Chess</p>
          </div>
          <img src="/logo/horse.png" alt="" className="scale-x-[-1]" />
        </div>
        <article className="mx-auto max-w-3xl overflow-hidden rounded-2xl border border-[#d8cdbb] bg-[#F8F4E1] shadow-md">
          <div className="flex items-center gap-3 bg-[#6A0E1B] px-5 py-4 text-[#FFF7F5]">
            <Newspaper className="h-6 w-6 shrink-0" aria-hidden="true" />
            <h2 className="font-cinzel text-lg font-bold">News Updates</h2>
          </div>
          <div className="space-y-4 p-5 sm:p-7">
            {LATEST_NEWS.map((item) => (
              <div
                key={item.id}
                className="flex items-start gap-3.5 rounded-xl border border-[#d8cdbb] bg-white p-4 shadow-sm"
              >
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#6A0E1B] font-sans text-xs font-bold text-[#FFF7F5]">
                  {item.id}
                </span>
                <p className="font-sans text-sm leading-relaxed text-[#2C1B16] sm:text-base">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </article>
      </main>
    );
  }

  return (
    <main>
      <News selectedEvent={selectedEvent} setSelectedEvent={setSelectedEvent} />
    </main>
  );
};

export default ReportsPage;
