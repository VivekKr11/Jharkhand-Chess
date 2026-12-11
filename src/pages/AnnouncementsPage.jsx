import { useEffect } from "react";
import { Megaphone } from "lucide-react";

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
      <article className="mx-auto max-w-3xl overflow-hidden rounded-2xl border border-[#e7dece] bg-[#F8F4E1] shadow-md">
        <div className="flex items-center gap-3 bg-[#2C1B16] px-5 py-4 text-[#F8F4E1]">
          <Megaphone className="h-6 w-6 shrink-0 text-[#d4a853]" aria-hidden="true" />
          <h2 className="font-cinzel text-lg font-bold">Upcoming Tournament</h2>
        </div>
        <div className="space-y-4 p-5 sm:p-7">
          <p className="text-sm text-[#58362b]">No upcoming announcements at the moment.</p>
        </div>
      </article>
    </main>
  );
};

export default AnnouncementsPage;
