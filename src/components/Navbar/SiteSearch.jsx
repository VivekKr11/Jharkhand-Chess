import { useEffect, useId, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Search, X } from "lucide-react";
import { FEATURED_EVENTS } from "../../pages/Home/News/News.jsx";

const pages = [
  { title: "Home", to: "/", keywords: "ajca news announcement upcoming tournament" },
  { title: "Latest News", to: "/news", keywords: "news championship reports" },
  { title: "Featured Events", to: "/featured-events", keywords: "featured championship reports" },
  { title: "Image Gallery", to: "/image-gallery", keywords: "images photos photographs chess" },
  { title: "Announcement", to: "/announcements", keywords: "upcoming tournament updates" },
  { title: "About Us", to: "/about", keywords: "association mission vision chess jharkhand" },
  { title: "Contact Us", to: "/contact", keywords: "contact address phone email inquiry" },
  { title: "Office Bearers", to: "/office-bearers", keywords: "president secretary treasurer committee officials" },
  { title: "Affiliated Units", to: "/affiliated-units", keywords: "district associations affiliates" },
  { title: "Arbiters", to: "/arbiters", keywords: "fide international national chess arbiter officials" },
  { title: "Coaches", to: "/coaches", keywords: "trainer instructor coaching fide" },
  { title: "Downloads", to: "/downloads", keywords: "forms documents financial assistance district report bid tournament championship" },
  { title: "Certificates", to: "/certificates", keywords: "event tournament championship certificate" },
  { title: "Event Calendar 2026", to: "/eventcalendar2026", keywords: "tournaments championship schedule dates results brochure" },
  { title: "Privacy Policy", to: "/privacyPolicy", keywords: "privacy data personal information" },
  { title: "Terms & Conditions", to: "/termsAndCondition", keywords: "rules terms conditions" },
  { title: "Player Registration 2026–27", href: "https://jharkhandchess.in/playerregistration.aspx", keywords: "register player ajca fee" },
  { title: "Players List 2026–27", href: "https://jharkhandchess.in/playerlist.aspx", keywords: "registered players list" },
  { title: "AJCA T-Shirt Payment", href: "https://jharkhandchess.in/ajcatshirt.aspx", keywords: "payments t shirt" },
];

const events = FEATURED_EVENTS.map((event) => ({
  title: event.title,
  to: "/",
  state: { featuredEventId: event.id },
  description: `Featured event · ${event.date}`,
  keywords: [event.eventCode, event.date, event.venue, event.shortDesc, ...event.paragraphs, ...event.officials, ...event.winners.flatMap((group) => group.list)].join(" "),
}));

const SiteSearch = () => {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const containerRef = useRef(null);
  const desktopInputRef = useRef(null);
  const mobileInputRef = useRef(null);
  const inputId = useId();

  useEffect(() => {
    if (!open) return undefined;
    const input = window.matchMedia("(min-width: 1024px)").matches
      ? desktopInputRef.current
      : mobileInputRef.current;
    input?.focus();
    const handlePointerDown = (event) => {
      if (!containerRef.current?.contains(event.target)) setOpen(false);
    };
    const handleKeyDown = (event) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  const terms = query.toLowerCase().trim().split(/\s+/).filter(Boolean);
  const matches = terms.length
    ? [...pages, ...events].filter((item) => {
        const text = `${item.title} ${item.keywords}`.toLowerCase();
        return terms.every((term) => text.includes(term));
      })
    : [];
  const close = () => {
    setOpen(false);
    setQuery("");
  };
  const searchInput = (desktop) => (
    <>
      <label htmlFor={`${inputId}-${desktop ? "desktop" : "mobile"}`} className="sr-only">Search pages and featured events</label>
      <input
        ref={desktop ? desktopInputRef : mobileInputRef}
        id={`${inputId}-${desktop ? "desktop" : "mobile"}`}
        type={desktop ? "text" : "search"}
        role={desktop ? "searchbox" : undefined}
        value={query}
        onFocus={() => setOpen(true)}
        onClick={() => setOpen(true)}
        onChange={(event) => {
          setQuery(event.target.value);
          setOpen(true);
        }}
        placeholder={desktop ? "Search..." : "Search pages and events"}
        className={desktop
          ? "w-40 rounded-full border border-[#A94B5C] bg-[#822134] py-2 pl-4 pr-9 text-sm text-[#FFF7F5] placeholder:text-[#F7E8E8] focus:outline focus:outline-2 focus:outline-offset-2 focus:outline-[#E6C6C9] lg:w-52"
          : "w-full rounded-lg border border-[#C89CA2] bg-white px-3 py-2 text-sm text-[#6A0E1B] focus:outline focus:outline-2 focus:outline-[#E6C6C9]"}
      />
    </>
  );

  return (
    <div ref={containerRef} role="search" className="relative">
      <div className="relative hidden lg:block">
        {searchInput(true)}
        <Search className="pointer-events-none absolute right-3 top-1/2 h-5 w-5 -translate-y-1/2 text-[#FFF7F5]" aria-hidden="true" />
      </div>
      <button
        type="button"
        aria-label={open ? "Close site search" : "Open site search"}
        aria-expanded={open}
        onClick={() => open ? close() : setOpen(true)}
        className="flex h-10 w-10 items-center justify-center rounded-full text-[#FFF7F5] hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#E6C6C9] lg:hidden"
      >
        {open ? <X className="h-5 w-5" /> : <Search className="h-5 w-5" />}
      </button>
      {open && (
        <div className="absolute right-0 top-full z-50 mt-2 w-[min(90vw,24rem)] max-w-[calc(100vw-5.5rem)] rounded-xl border border-[#D8B8BC] bg-[#FFF7F5] p-3 text-[#6A0E1B] shadow-xl lg:max-w-none">
          <div className="lg:hidden">{searchInput(false)}</div>
          <div className="max-h-80 overflow-y-auto" aria-live="polite">
            {!terms.length ? (
              <p className="px-2 pt-3 text-sm text-[#77404A]">Search pages and featured championship reports.</p>
            ) : matches.length === 0 ? (
              <p className="px-2 pt-3 text-sm text-[#77404A]">No results found.</p>
            ) : (
              <>
                <ul className="mt-2">
                  {matches.slice(0, 10).map((item) => (
                    <li key={`${item.title}-${item.to || item.href}`}>
                      {item.href ? (
                        <a href={item.href} target="_blank" rel="noopener noreferrer" onClick={close} className="block rounded-lg px-2 py-2 text-sm hover:bg-[#F7E8E8] focus-visible:bg-[#F7E8E8]">
                          {item.title}
                        </a>
                      ) : (
                        <Link to={item.to} state={item.state} onClick={close} className="block rounded-lg px-2 py-2 text-sm hover:bg-[#F7E8E8] focus-visible:bg-[#F7E8E8]">
                          {item.title}
                          {item.description && <span className="mt-1 block text-xs text-[#77404A]">{item.description}</span>}
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
                {matches.length > 10 && <p className="px-2 pt-2 text-xs text-[#77404A]">Showing 10 results. Refine your search for more.</p>}
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default SiteSearch;
