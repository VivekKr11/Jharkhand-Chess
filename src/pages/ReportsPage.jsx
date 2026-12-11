import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import News from "./Home/News/News.jsx";

const ReportsPage = () => {
  const [selectedEvent, setSelectedEvent] = useState(null);
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <main>
      <News selectedEvent={selectedEvent} setSelectedEvent={setSelectedEvent} />
    </main>
  );
};

export default ReportsPage;
