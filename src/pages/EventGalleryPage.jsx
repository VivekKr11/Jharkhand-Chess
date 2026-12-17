import { useEffect, useRef, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { CalendarDays, ChevronLeft, ChevronRight, Images, X } from "lucide-react";
import { EVENT_GALLERIES } from "./eventGalleries.js";

const GALLERY_CONTENT_READY = false;

const EventGalleryContent = () => {
  const { eventId } = useParams();
  const navigate = useNavigate();
  const [selectedId, setSelectedId] = useState(eventId || null);
  const dialogRef = useRef(null);
  const triggerRef = useRef(null);
  const event = EVENT_GALLERIES.find((item) => item.id === selectedId);
  const isOpen = Boolean(event);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    setSelectedId(eventId || null);
  }, [eventId]);

  useEffect(() => {
    if (!isOpen) return undefined;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialogRef.current.showModal();
    return () => {
      document.body.style.overflow = previousOverflow;
      if (triggerRef.current?.isConnected) triggerRef.current.focus();
    };
  }, [isOpen]);

  const closeModal = () => {
    setSelectedId(null);
    if (eventId) navigate("/gallery", { replace: true });
  };

  const navigateEvent = (direction) => {
    const index = EVENT_GALLERIES.findIndex((item) => item.id === selectedId);
    const nextIndex = (index + direction + EVENT_GALLERIES.length) % EVENT_GALLERIES.length;
    setSelectedId(EVENT_GALLERIES[nextIndex].id);
  };

  return (
    <main className="reports-page">
      <div className="reports-heading">
        <img src="/logo/horse.png" alt="" />
        <h1>Gallery</h1>
        <img src="/logo/horse.png" alt="" className="scale-x-[-1]" />
      </div>
      {eventId && !event && (
        <div className="mb-8 text-center">
          <p>Gallery not found. This event gallery is unavailable.</p>
          <Link to="/gallery" className="home-pill mt-4">All Events</Link>
        </div>
      )}
      <div className="reports-grid">
        {EVENT_GALLERIES.map((item) => (
          <button
            key={item.id}
            type="button"
            className="report-card w-full text-left"
            onClick={(e) => {
              triggerRef.current = e.currentTarget;
              setSelectedId(item.id);
            }}
          >
            <div className="report-card-image"><img src={item.photos[0]} alt="" loading="lazy" /></div>
            <div className="report-card-body">
              <h2>{item.title}</h2>
              <p className="report-card-gallery-date">{item.date}</p>
              <div className="report-card-footer"><span>View photos</span></div>
            </div>
          </button>
        ))}
      </div>
      {event && (
        <dialog
          ref={dialogRef}
          aria-labelledby="gallery-modal-title"
          onCancel={(e) => {
            e.preventDefault();
            closeModal();
          }}
          onKeyDown={(e) => {
            if (e.key === "Escape") {
              e.preventDefault();
              closeModal();
            }
          }}
          onClick={(e) => {
            if (e.target === e.currentTarget) closeModal();
          }}
          className="m-auto w-[calc(100%-1.5rem)] max-w-4xl overflow-hidden rounded-2xl border border-[#d4a853]/40 bg-[#F8F4E1] p-0 text-[#2c1a0e] shadow-2xl backdrop:bg-black/70 backdrop:backdrop-blur-sm sm:w-[calc(100%-3rem)]"
        >
          <div className="flex max-h-[90vh] flex-col">
            <div className="relative h-56 shrink-0 overflow-hidden bg-[#2c1a0e] sm:h-72">
              <img src={event.photos[0]} alt="" className="h-full w-full object-cover object-[center_35%]" />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#2c1a0e] via-[#2c1a0e]/50 to-black/30" />
              <button type="button" onClick={closeModal} aria-label="Close gallery" className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-black/50 text-white hover:bg-[#2c1a0e]">
                <X className="h-5 w-5" />
              </button>
              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-7">
                <p className="mb-2 text-sm font-semibold text-[#f2d594]">{event.date}</p>
                <h2 id="gallery-modal-title" className="font-playfair text-lg font-bold leading-snug text-white sm:text-2xl md:text-3xl">{event.title}</h2>
              </div>
            </div>
            <div className="flex-1 overflow-y-auto p-5 sm:p-7">
              <h3 className="mb-4 flex items-center gap-2 font-cinzel text-lg font-bold"><CalendarDays className="h-5 w-5 text-[#8b5a2b]" aria-hidden="true" /> Event Photos</h3>
              <div className="gallery-page-grid">
                {event.photos.map((photo, index) => (
                  <a key={photo} href={photo} target="_blank" rel="noreferrer" aria-label={`${event.title}, photograph ${index + 1} (opens in a new tab)`}>
                    <img src={photo} alt={`${event.title}, photograph ${index + 1}`} loading="lazy" />
                  </a>
                ))}
              </div>
            </div>
            <div className="flex items-center justify-between gap-2 border-t border-[#2c1a0e]/10 bg-white p-4">
              <div className="flex gap-2">
                <button type="button" onClick={() => navigateEvent(-1)} className="flex items-center gap-1 rounded-lg bg-[#e9dfca] px-3 py-2 text-xs font-bold"><ChevronLeft className="h-4 w-4" /> Prev Event</button>
                <button type="button" onClick={() => navigateEvent(1)} className="flex items-center gap-1 rounded-lg bg-[#e9dfca] px-3 py-2 text-xs font-bold">Next Event <ChevronRight className="h-4 w-4" /></button>
              </div>
              <button type="button" onClick={closeModal} className="home-pill">Close</button>
            </div>
          </div>
        </dialog>
      )}
    </main>
  );
};

const EventGalleryPage = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  if (GALLERY_CONTENT_READY) return <EventGalleryContent />;

  return (
    <main className="reports-page">
      <div className="reports-heading">
        <img src="/logo/horse.png" alt="" />
        <h1>Gallery</h1>
        <img src="/logo/horse.png" alt="" className="scale-x-[-1]" />
      </div>
      <article className="mx-auto max-w-2xl overflow-hidden rounded-2xl border border-[#d8cdbb] bg-[#F8F4E1] shadow-md">
        <div className="flex items-center gap-3 bg-[#2c1a0e] px-5 py-4 text-[#F8F4E1]">
          <Images className="h-6 w-6 shrink-0 text-[#d4a853]" aria-hidden="true" />
          <h2 className="font-cinzel text-lg font-bold">Event Gallery</h2>
        </div>
        <div className="flex flex-col items-center px-6 py-10 text-center sm:py-12">
          <div className="flex h-24 w-24 items-center justify-center rounded-full border border-[#d4a853]/40 bg-[#F8F4E1] text-[#815b4f]">
            <Images className="h-12 w-12" strokeWidth={1.5} aria-hidden="true" />
          </div>
          <h3 className="mt-5 font-playfair text-xl font-bold text-[#2c1a0e]">No content at the moment.</h3>
          <p className="mt-2 text-sm text-[#815b4f]">Event photographs will appear here once available.</p>
        </div>
      </article>
    </main>
  );
};

export default EventGalleryPage;
