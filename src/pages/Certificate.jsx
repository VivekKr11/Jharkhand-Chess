import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import CertificateViewer from "./Certificates/CertificateViewer";

const EVENTS = [
  {
    id: "state-school-rapid-2025",
    name: "1st Jharkhand State Schools Rapid Chess Championship 2025",
  },
  {
    id: "state-junior-2026",
    name: "25th Jharkhand State Junior Chess Championship 2026 (Open)",
  },
  {
    id: "state-junior-girls-2026",
    name: "25th Jharkhand State Junior Chess Championship 2026 (Girls)",
  },
  {
    id: "state-under7-open-2026",
    name: "25th Jharkhand State Under-7 Open Chess Championship - 2026",
  },
  {
    id: "state-under7-girls-2026",
    name: "25th Jharkhand State Under-7 Girls Chess Championship - 2026",
  },
  {
    id: "state-under11-open-2026",
    name: "25th Jharkhand State Under-11 Open Chess Championship - 2026",
  },
  {
    id: "state-under11-girls-2026",
    name: "25th Jharkhand State Under-11 Girls Chess Championship - 2026",
  },
  {
    id: "state-under9-open-2026",
    name: "25th Jharkhand State Under-9 Open Chess Championship - 2026",
  },
  {
    id: "state-under9-girls-2026",
    name: "25th Jharkhand State Under-9 Girls Chess Championship - 2026",
  },
  {
    id: "state-under13-open-2026",
    name: "25th Jharkhand State Under-13 Open Chess Championship - 2026",
  },
  {
    id: "state-under13-girls-2026",
    name: "25th Jharkhand State Under-13 Girls Chess Championship - 2026",
  },
  {
    id: "state-subjunior-2026",
    name: "25th Jharkhand State Sub-Junior (Under-15) FIDE Rating Chess Championship - 2026",
  },
  {
    id: "state-subjunior-girls-2026",
    name: "25th Jharkhand State Sub-Junior (Under-15) Girls Chess Championship - 2026",
  },
  {
    id: "state-fide-2026",
    name: "25th Aditya Birla Memorial Jharkhand State FIDE Rating Chess Championship - 2026",
  },
  {
    id: "state-fide-girls-2026",
    name: "25th Aditya Birla Memorial Jharkhand State Girls Chess Championship - 2026",
  },
  {
    id: "state-rapid-2026",
    name: "5th Jharkhand State Rapid Chess Championship - 2026",
  },
  {
    id: "state-blitz-2026",
    name: "4th Jharkhand State Blitz Chess Championship - 2026",
  },
  {
    id: "state-school-blitz-2026",
    name: "2nd Jharkhand State Schools Rapid Open & Girls Chess Championship - 2026",
  },
  // {
  //   id: "national-under9-2026",
  //   name: "39th National Under-9 Open and Girls Chess Championships – 2026",
  // },
];

export default function Certificate() {
  const { eventId: urlEventId } = useParams();
  const navigate = useNavigate();
  const [activeEventId, setActiveEventId] = useState("");
  const [isEventDropdownOpen, setIsEventDropdownOpen] = useState(false);

  useEffect(() => {
    if (urlEventId && EVENTS.some((e) => e.id === urlEventId)) {
      setActiveEventId(urlEventId);
    } else {
      const savedEvent = localStorage.getItem("selectedCertificateEvent");
      if (savedEvent && EVENTS.some((e) => e.id === savedEvent)) {
        setActiveEventId(savedEvent);
      }
    }
  }, [urlEventId]);

  const activeEvent = EVENTS.find((e) => e.id === activeEventId);

  const handleEventChange = (eventId) => {
    setActiveEventId(eventId);
    if (eventId) {
      // Save to localStorage for persistence
      localStorage.setItem("selectedCertificateEvent", eventId);
      navigate(`/certificates/${eventId}`);
    } else {
      localStorage.removeItem("selectedCertificateEvent");
      navigate("/certificates");
    }
  };

  return (
    <div className="min-h-screen bg-[#F8F4E1] font-serif mt-0">
      <div className="site-page-heading relative bg-[#2c1a0e] overflow-hidden py-12 px-4 text-center">
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "repeating-conic-gradient(#fff 0% 25%, transparent 0% 50%)",
            backgroundSize: "40px 40px",
          }}
        />
        <span className="absolute left-[6%] top-1/2 -translate-y-1/2 text-[80px] text-[#d4a853] opacity-10 select-none">
          ♟
        </span>
        <span className="absolute right-[6%] top-1/2 -translate-y-1/2 text-[80px] text-[#d4a853] opacity-10 select-none">
          ♛
        </span>

        <div className="relative container mx-auto px-4">
          <p className="text-[#d4a853] text-xs tracking-[0.3em] uppercase mb-3">
            All Jharkhand Chess Association (AJCA)
          </p>
          <h1 className="text-white text-3xl md:text-4xl font-bold uppercase tracking-wider leading-tight mb-1">
            Championship Certificates
          </h1>
          <div className="w-16 h-0.5 bg-[#d4a853] mx-auto mb-4" />
          <p className="text-[#a89070] text-sm">
            Select your event · Search by name · Download your certificate
          </p>
        </div>
      </div>

      <div className="bg-[#F8F4E1] border-b border-[#d8cdbb]">
        <div className="max-w-4xl mx-auto px-4 py-8">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-7 h-7 rounded-full bg-[#3d2412] text-[#d4a853] flex items-center justify-center text-sm font-bold shrink-0">
              1
            </div>
            <h3 className="text-[#2c1a0e] text-sm font-bold uppercase tracking-widest">
              Select Event
            </h3>
          </div>

          <div
            className="relative w-full"
            onBlur={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget)) {
                setIsEventDropdownOpen(false);
              }
            }}
            onKeyDown={(e) => {
              if (e.key === "Escape") {
                setIsEventDropdownOpen(false);
              }
            }}
          >
            <button
              type="button"
              aria-expanded={isEventDropdownOpen}
              aria-controls="certificate-event-options"
              onClick={() => setIsEventDropdownOpen((open) => !open)}
              className="flex w-full items-center justify-between rounded border-2 border-[#a89070] bg-white px-4 py-3 text-left font-serif text-base text-[#2c1a0e] transition-colors duration-150 focus:border-[#d4a853] focus:outline-none"
            >
              <span>{activeEvent?.name || "-- Select an Event --"}</span>
              <span aria-hidden="true" className="ml-3 text-lg text-[#a89070]">
                ▼
              </span>
            </button>
            {isEventDropdownOpen && (
              <div
                id="certificate-event-options"
                role="group"
                aria-label="Select an event"
                className="absolute left-0 top-full z-30 mt-1 max-h-72 w-full overflow-y-auto rounded border border-[#d8cdbb] bg-white shadow-lg"
              >
                <button
                  type="button"
                  aria-pressed={!activeEventId}
                  onClick={() => {
                    setIsEventDropdownOpen(false);
                    handleEventChange("");
                  }}
                  className="block w-full px-4 py-2 text-left font-serif text-[#2c1a0e] hover:bg-[#f2ead8] focus:bg-[#f2ead8] focus:outline-none"
                >
                  -- Select an Event --
                </button>
                {EVENTS.map((event) => (
                  <button
                    key={event.id}
                    type="button"
                    aria-pressed={activeEventId === event.id}
                    onClick={() => {
                      setIsEventDropdownOpen(false);
                      handleEventChange(event.id);
                    }}
                    className="block w-full px-4 py-2 text-left font-serif text-[#2c1a0e] hover:bg-[#f2ead8] focus:bg-[#f2ead8] focus:outline-none"
                  >
                    {event.name}
                  </button>
                ))}
              </div>
            )}
          </div>

          {activeEvent && (
            <div className="mt-6 p-4 bg-[#F8F4E1] border border-[#d8cdbb] rounded">
              <p className="text-[#a89070] text-xs uppercase tracking-wider font-bold mb-1">
                Selected Event
              </p>
              <p className="text-[#2c1a0e] text-base font-serif font-bold">
                {activeEvent.name}
              </p>
            </div>
          )}
        </div>
      </div>

      <div className="bg-[#F8F4E1]">
        {activeEvent && <CertificateViewer eventId={activeEvent.id} />}
      </div>
    </div>
  );
}
