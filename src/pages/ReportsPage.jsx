import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { Newspaper } from "lucide-react";
import News from "./Home/News/News.jsx";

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
          <h1>Latest News</h1>
          <img src="/logo/horse.png" alt="" className="scale-x-[-1]" />
        </div>
        <div className="flex flex-col items-center gap-4 py-8 text-center">
          <Newspaper className="h-20 w-20 text-[#2C1B16]" strokeWidth={1.7} aria-hidden="true" />
          <p>No news at the moment.</p>
        </div>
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
