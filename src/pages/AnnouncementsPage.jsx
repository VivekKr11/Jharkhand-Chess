import { useEffect } from "react";
import { Megaphone, Calendar, MapPin, FileText } from "lucide-react";

const UPCOMING_TOURNAMENTS = [
  {
    id: 1,
    title: "1st Chess GuruCool Jharkhand School Open Chess Tournament 2026",
    code: "2026/AJCA/E-23",
    date: "20 December 2026",
    venue: "Ranchi, Jharkhand",
    brochure:
      "https://jharkhandchess.in/pdf/1st%20Chess%20Gurucool%20Jharkhand%20School%20Open2026.pdf",
  },
  {
    id: 2,
    title: "1st Chessmasters Club Bokaro Open Rapid Chess Tournament 2027",
    code: "2026/AJCA/E-25",
    date: "10 January 2027",
    venue: "Bokaro, Jharkhand",
    brochure:
      "https://jharkhandchess.in/pdf/1st%20CHESSMASTERS%20CLUB%20OPEN%20RAPID%20%20Chess%20Tournament%202027.pdf",
  },
];

const AnnouncementsPage = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="reports-page">
      <div className="reports-heading">
        <img src="/logo/horse.png" alt="" />
        <div>
          <h1>Announcements</h1>
          <p>Latest tournament announcements from AJCA</p>
        </div>
        <img src="/logo/horse.png" alt="" className="scale-x-[-1]" />
      </div>
      <article className="mx-auto max-w-3xl overflow-hidden rounded-2xl border border-[#E7CDD0] bg-[#FFF7F5] shadow-md">
        <div className="flex items-center gap-3 bg-[#6A0E1B] px-5 py-4 text-[#FFF7F5]">
          <Megaphone className="h-6 w-6 shrink-0 text-[#E6C6C9]" aria-hidden="true" />
          <h2 className="font-cinzel text-lg font-bold">Upcoming Tournaments</h2>
        </div>
        <div className="space-y-4 p-5 sm:p-7">
          {UPCOMING_TOURNAMENTS.map((ev) => (
            <div
              key={ev.id}
              className="flex flex-col justify-between gap-4 rounded-xl border border-[#E7CDD0] bg-white p-4 shadow-sm sm:flex-row sm:items-center"
            >
              <div className="space-y-1.5">
                <span className="inline-block rounded-full bg-[#FFF7F5] px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#77404A] border border-[#E7CDD0]">
                  {ev.code}
                </span>
                <h3 className="font-cinzel text-base font-bold text-[#6A0E1B]">
                  {ev.title}
                </h3>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-sans text-sm font-medium text-[#1F1F1F]">
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="h-3.5 w-3.5" /> {ev.date}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5" /> {ev.venue}
                  </span>
                </div>
              </div>

              <a
                href={ev.brochure}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-lg bg-[#6A0E1B] px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-[#E6C6C9] transition-colors hover:bg-[#500B17]"
              >
                <FileText className="h-4 w-4" />
                <span>View Brochure</span>
              </a>
            </div>
          ))}
        </div>
      </article>
    </main>
  );
};

export default AnnouncementsPage;
