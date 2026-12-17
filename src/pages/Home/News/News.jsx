import { useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import {
  Calendar,
  MapPin,
  Users,
  Clock,
  Trophy,
  Award,
  X,
  ChevronLeft,
  ChevronRight,
  FileText,
} from "lucide-react";

import "swiper/css";

export const FEATURED_EVENTS = [
  {
    id: 1,
    image: "/events/2.jpg",
    badge: "State Championship",
    title: "25th Jharkhand State Junior Chess Championship – 2026",
    eventCode: "2026/AJCA/E-11",
    date: "8th – 10th June 2026",
    venue: "Sarala Birla University, Mahilong, Ranchi, Jharkhand",
    shortVenue: "Sarala Birla University, Ranchi",
    participants: "70 Players (51 Boys & 19 Girls)",
    format: "Swiss System | 60 min + 30 sec increment",
    shortDesc:
      "State Junior Chess Championship with 70 participants showcasing growing junior chess talent across Jharkhand.",
    winners: [
      {
        category: "Boys Category",
        list: [
          "Tanishk Kumar",
          "Krishna Kumar Saw",
          "Aditya Tanmay Sharma",
          "Arijit Ghosh",
        ],
      },
      {
        category: "Girls Category",
        list: [
          "Kriti Kumari",
          "Navieka Jaiswal",
          "Soumya Prabha Soy",
          "Samriddhi Priya",
        ],
      },
    ],
    officials: [
      "Tournament Director: Mr. Satish Kumar",
      "Chief Arbiter: IA Deepak Kumar",
      "Arbiters: SNA Arun Kumar, SNA Subham Ashok Singh",
    ],
    paragraphs: [
      "The 25th Jharkhand State Junior Chess Championship – 2026 was organized by the All Jharkhand Chess Association from 8th to 10th June 2026 at Sarala Birla University, Mahilong, Ranchi, Jharkhand.",
      "The championship witnessed enthusiastic participation from a total of 70 players, comprising 51 boys and 19 girls, representing the growing interest and talent in junior chess across the state.",
      "The tournament was conducted under the Swiss System with a time control of 60 minutes plus a 30-second increment from move one, providing an excellent platform for young chess talents to demonstrate strategic abilities, competitive spirit, and sportsmanship.",
      "The All Jharkhand Chess Association extends its congratulations to all the winners and participants and expresses its sincere gratitude to the tournament officials, arbiters, parents, and Sarala Birla University for their valuable support.",
    ],
  },
  {
    id: 2,
    image: "/events/3.jpg",
    badge: "State Championship",
    title:
      "25th Jharkhand State Under-7 & Under-11 Open & Girls Chess Championship – 2026",
    eventCode: "2026/AJCA/E-12",
    date: "10th – 12th June 2026",
    venue: "Sarala Birla University, Mahilong, Ranchi, Jharkhand",
    shortVenue: "Sarala Birla University, Ranchi",
    participants: "90 Players (34 U-7 & 56 U-11)",
    format: "Swiss System | 60 min + 30 sec increment",
    shortDesc:
      "90 young players competed across Under-7 and Under-11 Open & Girls categories at Sarala Birla University.",
    winners: [
      {
        category: "Under-7 Open Category",
        list: ["Mark Ratan Lakra", "Adwitya Raj"],
      },
      {
        category: "Under-7 Girls Category",
        list: ["Mananya Mardi", "Ishanvi Sinha"],
      },
      {
        category: "Under-11 Open Category",
        list: ["Rudra Nil Roy", "Kabir Aditya Anand"],
      },
      {
        category: "Under-11 Girls Category",
        list: ["Naira Aditya", "Zaira Ahmad"],
      },
    ],
    officials: [
      "Chief Arbiter: IA Deepak Kumar",
      "Arbiters: SNA Arun Kumar, SNA Subham Ashok Singh",
    ],
    paragraphs: [
      "The 25th Jharkhand State Under-7 & Under-11 Open & Girls Chess Championship – 2026 was organized by the All Jharkhand Chess Association from 10th to 12th June 2026 at Sarala Birla University, Mahilong, Ranchi, Jharkhand.",
      "The championship witnessed enthusiastic participation from young chess talents across the state in four categories: Under-7 Open, Under-7 Girls, Under-11 Open, and Under-11 Girls.",
      "A total of 90 players participated in the championship, including 34 players in the Under-7 category (22 Open and 12 Girls) and 56 players in the Under-11 category (40 Open and 16 Girls), conducted under the Swiss System with a time control of 60 minutes plus a 30-second increment from move one.",
      "The All Jharkhand Chess Association congratulates all the winners and participants for their performances and extends sincere gratitude to the Chief Arbiter, arbiters, parents, and Sarala Birla University for their valuable cooperation and support.",
    ],
  },
  {
    id: 3,
    image: "/events/4.jpg",
    badge: "State Championship",
    title:
      "25th Jharkhand State Under-9 & Under-13 Open & Girls Chess Championship – 2026",
    eventCode: "2026/AJCA/E-12",
    date: "12th – 14th June 2026",
    venue: "Sarala Birla University, Mahilong, Ranchi, Jharkhand",
    shortVenue: "Sarala Birla University, Ranchi",
    participants: "127 Players (54 U-9 & 73 U-13)",
    format: "Swiss System | 60 min + 30 sec increment",
    shortDesc:
      "Exciting state-level competition across Under-9 & Under-13 Open & Girls categories featuring 127 participants.",
    winners: [
      {
        category: "Under-9 Open Category",
        list: ["Aadvik Bhushan", "Ritwik Khatua"],
      },
      {
        category: "Under-9 Girls Category",
        list: ["T Niharika", "Swastika Prajapati"],
      },
      {
        category: "Under-13 Open Category",
        list: ["Kabir Aditya Anand", "Sachith Arun"],
      },
      {
        category: "Under-13 Girls Category",
        list: ["Aditi", "Bidushi Munshi"],
      },
    ],
    officials: [
      "Chief Arbiter: IA Deepak Kumar",
      "Arbiters: SNA Arun Kumar, SNA Subham Ashok Singh",
    ],
    paragraphs: [
      "The 25th Jharkhand State Under-9 & Under-13 Open & Girls Chess Championship – 2026 was organized by the All Jharkhand Chess Association from 12th to 14th June 2026 at Sarala Birla University, Mahilong, Ranchi, Jharkhand.",
      "The championship witnessed enthusiastic participation from young chess players across the state in four categories: Under-9 Open, Under-9 Girls, Under-13 Open, and Under-13 Girls.",
      "A total of 127 players participated in the championship, including 54 players in the Under-9 category (36 Open and 18 Girls) and 73 players in the Under-13 category (52 Open and 21 Girls), conducted under the Swiss System with a time control of 60 minutes plus a 30-second increment from move one.",
      "The All Jharkhand Chess Association congratulates all the winners and participants for their performances and extends sincere gratitude to the Chief Arbiter, arbiters, parents, and Sarala Birla University for their valuable cooperation and support.",
    ],
  },
  {
    id: 4,
    image: "/events/5.jpg",
    badge: "State Championship",
    title:
      "25th Jharkhand State Sub-Junior (Under-15) FIDE Rating Chess Championship – 2026",
    eventCode: "AICF: 483595/JH(S)/2026 | AJCA: 2026/AJCA/E-13",
    date: "14th – 17th June 2026",
    venue: "Sarala Birla University, Mahilong, Ranchi, Jharkhand",
    shortVenue: "Sarala Birla University, Ranchi",
    participants: "90 Players",
    format: "Swiss System | 60 min + 30 sec increment",
    shortDesc:
      "90 emerging sub-junior players competed in this FIDE Rated state championship at Sarala Birla University.",
    winners: [
      {
        category: "Boys Under-15 Category – Top Five",
        list: [
          "Aditya Kumar Jha",
          "Arijit Ghosh",
          "Aditya Tanmay Sharma",
          "Aarav Raj Mehta",
          "Vedant Rajesh",
        ],
      },
      {
        category: "Girls Under-15 Category – Top Five",
        list: [
          "Navieka Jaiswal",
          "Aditi",
          "Samriddhi Priya",
          "Naira Aditya",
          "Ayushi Prasad",
        ],
      },
    ],
    officials: [
      "Tournament Director: IA Deepak Kumar",
      "Chief Arbiter: IA Vishal Kumar Minz",
      "Deputy Chief Arbiter: SNA Arun Kumar",
      "Sector Arbiters: SNA Binod Kumar Saw, SNA Shubham Ashok Singh",
      "Arbiters: SNA Abhinay Kumar Mandal, SNA Satish Kumar, SNA Kumari Sangita, SNA Apurba Chakraborty",
    ],
    paragraphs: [
      "The 25th Jharkhand State Sub-Junior (Under-15) FIDE Rating Chess Championship – 2026 was organized by the All Jharkhand Chess Association from 14th to 17th June 2026 at Sarala Birla University, Mahilong, Ranchi, Jharkhand.",
      "The championship witnessed the participation of 90 young chess players from across the state, providing an excellent platform for emerging talents to compete, gain valuable tournament experience, and improve their FIDE ratings.",
      "The tournament was conducted under the Swiss System with a time control of 60 minutes plus a 30-second increment from move one.",
      "The All Jharkhand Chess Association congratulates all the winners and participants for their achievements and extends its sincere gratitude to the tournament officials, arbiters, parents, and Sarala Birla University for their valuable cooperation and support.",
    ],
  },
  {
    id: 5,
    image: "/events/6.jpg",
    badge: "State Championship",
    title:
      "25th Aditya Birla Memorial Jharkhand State FIDE Rating Chess Championship – 2026",
    eventCode: "AICF: 483574/JH(S)/2026 | AJCA: 2026/AJCA/E-14",
    date: "17th – 20th June 2026",
    venue: "Sarala Birla University, Mahilong, Ranchi, Jharkhand",
    shortVenue: "Sarala Birla University, Ranchi",
    participants: "113 Players",
    format: "Swiss System | 60 min + 30 sec increment (FIDE Regulations)",
    shortDesc:
      "113 players competed in the prestigious Aditya Birla Memorial FIDE Rating Championship won by Tanishk Kumar.",
    winners: [
      {
        category: "Top Four Players",
        list: [
          "Tanishk Kumar – Champion",
          "Ishant Kumar – Runner-up",
          "Manideep Mukhi – Third Place",
          "Aarav Raj Mehta – Fourth Place",
        ],
      },
    ],
    officials: [
      "Chief Arbiter: IA Deepak Kumar",
      "Deputy Chief Arbiter: IA Vishal Kumar Minz",
      "Sector Arbiter: FA Vikram Kumar",
      "Arbiters: SNA Binod Kumar Saw, SNA Arun Kumar, SNA Shubham Ashok Singh, SNA Satish Kumar, SNA Kumari Sangita, SNA Apurba Chakraborty",
    ],
    paragraphs: [
      "The 25th Aditya Birla Memorial Jharkhand State FIDE Rating Chess Championship – 2026 was organized by the All Jharkhand Chess Association from 17th to 20th June 2026 at Sarala Birla University, Mahilong, Ranchi, Jharkhand.",
      "The championship witnessed enthusiastic participation from 113 players across the state, providing a competitive platform for chess enthusiasts to showcase their skills, strategic abilities, and sportsmanship.",
      "The tournament was conducted under the Swiss System with a time control of 60 minutes plus a 30-second increment from move one, following FIDE regulations, strengthening the competitive chess culture in Jharkhand.",
      "The All Jharkhand Chess Association congratulates all the winners and participants and expresses its sincere gratitude to the tournament officials, arbiters, players, parents, and Sarala Birla University for their valuable cooperation and support.",
    ],
  },
  {
    id: 6,
    image: null,
    badge: "State Championship",
    title: "5th Jharkhand State Rapid Chess Championship – 2026",
    eventCode: "2026/AJCA/E-15",
    date: "20th – 21st June 2026",
    venue: "Sarala Birla University, Mahilong, Ranchi, Jharkhand",
    shortVenue: "Sarala Birla University, Ranchi",
    participants: "109 Players",
    format: "Swiss System | 15 min + 10 sec increment",
    shortDesc:
      "109 players competed in the rapid chess format, won by Champion Abhishek Das and Runner-up Tanishk Kumar.",
    winners: [
      {
        category: "Final Results – Top Two Players",
        list: [
          "Abhishek Das – Champion",
          "Tanishk Kumar – Runner-up",
        ],
      },
    ],
    officials: [
      "Tournament Director: IA Deepak Kumar",
      "Chief Arbiter: IA Jayant Kumar Bhuyan",
      "Deputy Chief Arbiter: IA Vishal Kumar Minz",
      "Sector Arbiter: FA Vikram Kumar",
      "Arbiters: SNA Binod Kumar Saw, SNA Arun Kumar, SNA Shubham Ashok Singh",
    ],
    paragraphs: [
      "The 5th Jharkhand State Rapid Chess Championship – 2026 was organized by the All Jharkhand Chess Association on 20th and 21st June 2026 at Sarala Birla University, Mahilong, Ranchi, Jharkhand.",
      "The championship witnessed enthusiastic participation from 109 players, bringing together chess enthusiasts from across the state to compete in the rapid chess format and showcase their tactical skills, quick decision-making, and competitive spirit.",
      "The tournament was conducted under the Swiss System with a time control of 15 minutes plus a 10-second increment from move one.",
      "The 5th Jharkhand State Rapid Chess Championship – 2026 concluded successfully with exciting games and impressive performances from the participating players. The championship provided an excellent platform for players to demonstrate their tactical abilities, calculation skills, and decision-making under time pressure.",
      "The event further contributed to the promotion and development of rapid chess in Jharkhand, encouraging players of different age groups and experience levels to participate in competitive chess.",
      "The All Jharkhand Chess Association congratulates the champion, runner-up, and all participants and extends its sincere gratitude to the tournament officials, arbiters, players, parents, and Sarala Birla University for their valuable cooperation and support in making the championship a success.",
    ],
  },
  {
    id: 7,
    image: null,
    badge: "State Championship",
    title: "4th Jharkhand State Blitz Chess Championship – 2026",
    eventCode: "2026/AJCA/E-16",
    date: "22nd June 2026",
    venue: "Sarala Birla University, Mahilong, Ranchi, Jharkhand",
    shortVenue: "Sarala Birla University, Ranchi",
    participants: "97 Players",
    format: "Swiss System | 3 min + 2 sec increment",
    shortDesc:
      "97 players showcased tactical reflexes in the blitz chess format, won by Champion Vibhash Kumar Sinha and Runner-up Ankit Kumar Singh.",
    winners: [
      {
        category: "Final Results – Top Two Players",
        list: [
          "Vibhash Kumar Sinha – Champion",
          "Ankit Kumar Singh – Runner-up",
        ],
      },
    ],
    officials: [
      "Tournament Director: IA Deepak Kumar",
      "Chief Arbiter: IA Jayant Kumar Bhuyan",
      "Deputy Chief Arbiter: IA Vishal Kumar Minz",
      "Sector Arbiter: FA Vikram Kumar",
      "Arbiters: SNA Arun Kumar, SNA Shubham Ashok Singh",
    ],
    paragraphs: [
      "The 4th Jharkhand State Blitz Chess Championship – 2026 was organized by the All Jharkhand Chess Association on 22nd June 2026 at Sarala Birla University, Mahilong, Ranchi, Jharkhand.",
      "The championship witnessed enthusiastic participation from 97 players, bringing together chess enthusiasts from across the state to compete in the fast-paced blitz format and showcase their tactical skills, quick thinking, and decision-making abilities.",
      "The tournament was conducted under the Swiss System with a time control of 3 minutes plus a 2-second increment from move one.",
      "The 4th Jharkhand State Blitz Chess Championship – 2026 concluded successfully with exciting and competitive games. The championship provided an excellent platform for players to demonstrate their tactical strength, alertness, quick calculation, and ability to make accurate decisions under extreme time pressure.",
      "The event further contributed to the promotion and development of blitz chess in Jharkhand and encouraged greater participation in competitive chess.",
      "The All Jharkhand Chess Association congratulates the champion, runner-up, and all participants and extends its sincere gratitude to the tournament officials, arbiters, players, parents, and Sarala Birla University for their valuable cooperation and support in making the championship a success.",
    ],
  },
  {
    id: 8,
    image: "/events/1.jpg",
    badge: "National Championship",
    title: "39th National Under-9 Open & Girls Chess Championship – 2026",
    eventCode: "AICF: 478114/JH/2026 (Open) & 478115/JH/2026 (Girls)",
    date: "6th – 12th July 2026",
    venue: "Sarala Birla Public School, Mahilong, Ranchi, Jharkhand",
    shortVenue: "Sarala Birla Public School, Ranchi",
    participants: "430 Players (271 Open & 159 Girls)",
    format: "Swiss System | 90 min + 30 sec increment (FIDE Regulations)",
    shortDesc:
      "National-level championship organized by AJCA featuring 430 young chess talents from across India.",
    winners: [
      {
        category: "Open Category",
        list: ["Champion: Rayaan Mikael Rozario"],
      },
      {
        category: "Girls Category",
        list: ["Champion: Nandi Pritika"],
      },
    ],
    officials: [
      "Tournament Director: Mr. Satish Kumar",
      "Chief Arbiter: IA Asit Baran Choudhury",
      "Deputy Chief Arbiters: IA Deepak Kumar Narendra, IA Jayant Kumar Bhuyan",
      "Pairing Arbiter: IA Vishal Kumar Minz",
      "Arbiters: SNA Arun Kumar, SNA Shubham Ashok Singh, SNA Abhinay Kumar Mandal, SNA Satish Kumar, SNA Deepak Kumar Jha, SNA Ashok Kumar Singh, SNA Manoj Kumar, SNA Apurba Chakraborty, SNA Sunil Kumar Singh",
    ],
    paragraphs: [
      "The 39th National Under-9 Open & Girls Chess Championship – 2026 was organized by the All Jharkhand Chess Association from 6th to 12th July 2026 at Sarala Birla Public School, Mahilong, Ranchi, Jharkhand.",
      "The prestigious national-level championship witnessed an overwhelming participation of 430 young chess players, comprising 271 players in the Open Category and 159 players in the Girls Category, representing different states and regions of the country.",
      "The tournament was conducted under the Swiss System with a time control of 90 minutes plus a 30-second increment from move one, in accordance with FIDE regulations.",
      "The championship was a significant milestone for chess in Jharkhand, bringing together some of the finest young chess talents from across India and highlighting Jharkhand's growing contribution to the development and promotion of chess.",
      "The All Jharkhand Chess Association extends its heartfelt congratulations to Open Champion Rayaan Mikael Rozario and Girls Champion Nandi Pritika, along with all participating players, and expresses sincere gratitude to AICF, tournament officials, arbiters, participating state associations, parents, Sarala Birla Public School, and all supporters.",
    ],
  },
  {
    id: 9,
    image: null,
    badge: "State Championship",
    title: "2nd Jharkhand State Schools Rapid Open & Girls Chess Championship – 2026",
    eventCode: "2026/AJCA/E-18",
    date: "30th August 2026",
    venue: "Sarala Birla Public School, Mahilong, Ranchi, Jharkhand",
    shortVenue: "Sarala Birla Public School, Ranchi",
    participants: "307 Players (12 Categories)",
    format: "Swiss System | 10 min + 5 sec increment",
    shortDesc:
      "307 young school chess players competed across 12 age categories in rapid format at Sarala Birla Public School, Ranchi.",
    winners: [
      {
        category: "Under-7 Open Category",
        list: ["Vihaan Pradip More – Champion", "Avyan Saraf – Runner-up"],
      },
      {
        category: "Under-7 Girls Category",
        list: ["Ishanvi Sinha – Champion", "Saanvi Agrawal – Runner-up"],
      },
      {
        category: "Under-9 Open Category",
        list: ["Krishank Ridit – Champion", "Bhargav Daksh Shandilya – Runner-up"],
      },
      {
        category: "Under-9 Girls Category",
        list: ["T Niharika – Champion", "Ojasvi Dharnidharka – Runner-up"],
      },
      {
        category: "Under-11 Open Category",
        list: ["Vivaan Basak – Champion", "Rudra Nil Roy – Runner-up"],
      },
      {
        category: "Under-11 Girls Category",
        list: ["Naira Aditya – Champion", "Rhesa Myra Lakra – Runner-up"],
      },
      {
        category: "Under-13 Open Category",
        list: ["Shashish Kumar Singh – Champion", "Sachith Arun – Runner-up"],
      },
      {
        category: "Under-13 Girls Category",
        list: ["Eshani Choudhury – Champion", "Soujanya Subhasini Pal – Runner-up"],
      },
      {
        category: "Under-15 Open Category",
        list: ["Aarav Raj Mehta – Champion", "Arijit Ghosh – Runner-up"],
      },
      {
        category: "Under-15 Girls Category",
        list: ["Tanisha Saren – Champion", "Samriddhi Priya – Runner-up"],
      },
      {
        category: "Under-17 Open Category",
        list: ["Abeer Dhingra – Champion", "Sankalp Kumar – Runner-up"],
      },
      {
        category: "Under-17 Girls Category",
        list: ["Soumya Prabha Soy – Champion", "Kyna Malhotra – Runner-up"],
      },
    ],
    officials: [
      "Chief Arbiter: IA Deepak Kumar",
      "Deputy Chief Arbiter: SNA Arun Kumar",
      "Arbiters: SNA Satish Kumar, SNA Ashok Kumar Singh, SNA Palak Sinha, SNA Apurba Chakrabortty, SNA Sunil Kumar, SNA Deepak Kumar Jha, SNA Sangeeta, SNA Sangam Kumar, MM Jha, Mansi Singh",
    ],
    paragraphs: [
      "The 2nd Jharkhand State Schools Rapid Open & Girls Chess Championship – 2026 was organized by the All Jharkhand Chess Association at Sarala Birla Public School, Mahilong, Ranchi, Jharkhand.",
      "The championship witnessed an impressive participation of 307 young chess players from various schools across the state. The event provided an excellent platform for school-going children to showcase their chess skills, strategic thinking, quick decision-making, and competitive spirit.",
      "The tournament was conducted under the Swiss System with a time control of 10 minutes plus a 5-second increment per move.",
      "The 2nd Jharkhand State Schools Rapid Open & Girls Chess Championship – 2026 concluded successfully with enthusiastic participation and outstanding performances across all age categories. With 307 participants competing in 12 different categories, the championship highlighted the growing popularity of chess among school students in Jharkhand.",
      "The event provided young players with a valuable opportunity to develop their competitive skills, gain tournament experience, and demonstrate discipline, concentration, and sportsmanship.",
      "The All Jharkhand Chess Association congratulates all the winners, runners-up, and participants for their achievements and extends its sincere gratitude to the arbiters, participating schools, parents, and Sarala Birla Public School for their valuable support and cooperation in making the championship a grand success.",
    ],
  },
];

export default function News({ selectedEvent, setSelectedEvent }) {
  const swiperRef = useRef(null);
  const { pathname } = useLocation();
  const pageTitle = pathname === "/news" ? "Latest News" : pathname === "/featured-events" ? "Featured Events" : null;

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") setSelectedEvent(null);
    };

    if (selectedEvent) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
      swiperRef.current?.autoplay?.stop();
    } else {
      document.body.style.overflow = "";
      swiperRef.current?.autoplay?.start();
    }

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedEvent, setSelectedEvent]);

  const currentIndex = selectedEvent
    ? FEATURED_EVENTS.findIndex((ev) => ev.id === selectedEvent.id)
    : -1;

  const handleNavigateModal = (dir) => {
    if (currentIndex === -1) return;
    const nextIndex =
      (currentIndex + dir + FEATURED_EVENTS.length) % FEATURED_EVENTS.length;
    setSelectedEvent(FEATURED_EVENTS[nextIndex]);
  };

  return (
    <section id={pageTitle ? undefined : "featured-events"} className={pageTitle ? "reports-page" : "home-featured"} aria-labelledby="featured-events-heading">
      {pageTitle ? (
        <>
          <div className="reports-heading">
            <img src="/logo/horse.png" alt="" />
            <div>
              <h1 id="featured-events-heading">{pageTitle}</h1>
              <p>Official Highlights &amp; Championship Reports 2026</p>
            </div>
            <img src="/logo/horse.png" alt="" className="scale-x-[-1]" />
          </div>
          <div className="reports-grid">
            {FEATURED_EVENTS.map((event) => (
              <article key={event.id} className="report-card">
                <div className="report-card-image">
                  {event.image ? (
                    <img src={event.image} alt="" loading="lazy" />
                  ) : (
                    <div className="report-card-placeholder">
                      <span className="home-event-icon"><Trophy className="h-5 w-5" aria-hidden="true" /></span>
                      <span>AJCA Championship</span>
                    </div>
                  )}
                  <span className="report-card-badge">{event.badge}</span>
                  <span className="report-card-date"><Calendar className="h-3 w-3" aria-hidden="true" /> {event.date}</span>
                </div>
                <div className="report-card-body">
                  <h2>{event.title}</h2>
                  <div className="report-card-meta">
                    <span><MapPin className="h-4 w-4" aria-hidden="true" /> {event.shortVenue}</span>
                    <span><Users className="h-4 w-4" aria-hidden="true" /> {event.participants}</span>
                  </div>
                  <p>{event.shortDesc}</p>
                  <div className="report-card-footer">
                    <span>{event.eventCode}</span>
                    <button type="button" onClick={() => setSelectedEvent(event)} className="home-pill">
                      Read More <ChevronRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </>
      ) : (
      <>
      <h2 id="featured-events-heading" className="home-featured-heading"><Link to="/featured-events">Featured Events</Link></h2>
      <div className="home-events-carousel">
          <button
            type="button"
            onClick={() => swiperRef.current?.slidePrev()}
            aria-label="Previous event"
            className="home-carousel-arrow"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={() => swiperRef.current?.slideNext()}
            aria-label="Next event"
            className="home-carousel-arrow home-carousel-next"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          <Swiper
            onSwiper={(swiper) => {
              swiperRef.current = swiper;
            }}
            slidesPerView={2}
            spaceBetween={12}
            loop={true}
            speed={700}
            autoplay={{
              delay: 3500,
              disableOnInteraction: false,
              pauseOnMouseEnter: true,
            }}
            modules={[Autoplay]}
            breakpoints={{
              0: { slidesPerView: 1 },
              480: { slidesPerView: 2 },
            }}
            className="featured-events-swiper"
          >
          {FEATURED_EVENTS.map((ev) => (
            <SwiperSlide key={ev.id}>
              <button type="button" onClick={() => setSelectedEvent(ev)} className="home-event">
                <Calendar className="h-5 w-5" aria-hidden="true" />
                <span className="min-w-0">
                  <span className="block text-sm font-bold leading-snug">{ev.title}</span>
                  <span className="mt-1 block font-sans text-sm font-medium text-[#1F1F1F]">{ev.date}</span>
                </span>
              </button>
            </SwiperSlide>
          ))}
          </Swiper>
      </div>
      <Link to="/featured-events" className="home-featured-more">View More <ChevronRight className="h-4 w-4" aria-hidden="true" /></Link>
      </>
      )}

      {/* Event Details Modal */}
      {selectedEvent && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-6 bg-black/70 backdrop-blur-sm"
          onClick={() => setSelectedEvent(null)}
        >
          <div
            className="relative w-full max-w-4xl max-h-[90vh] bg-[#F8F4E1] border border-[#d4a853]/40 rounded-2xl shadow-2xl overflow-hidden flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Hero Banner */}
            <div className="relative h-56 sm:h-72 shrink-0 bg-[#2c1a0e] overflow-hidden">
              {selectedEvent.image ? (
                <img
                  src={selectedEvent.image}
                  alt={selectedEvent.title}
                  onError={(e) => {
                    if (e.target.src.endsWith(".jpg")) {
                      e.target.src = e.target.src.replace(".jpg", ".jpeg");
                    } else if (e.target.src.endsWith(".jpeg")) {
                      e.target.src = e.target.src.replace(".jpeg", ".jpg");
                    }
                  }}
                  className="w-full h-full object-cover object-[center_35%] opacity-90"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#2c1a0e] via-[#3a2415] to-[#1f120a] text-[#d4a853] pb-14 sm:pb-16">
                  <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-white/10 border border-[#d4a853]/40 flex items-center justify-center shadow-lg mb-2">
                    <Trophy className="w-8 h-8 sm:w-10 sm:h-10 text-[#d4a853]" />
                  </div>
                  <span className="font-cinzel text-xs font-bold uppercase tracking-[0.25em] text-[#d4a853]">
                    Official Championship Report
                  </span>
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-[#2c1a0e] via-[#2c1a0e]/50 to-black/30 pointer-events-none" />

              {/* Close Button */}
              <button
                type="button"
                onClick={() => setSelectedEvent(null)}
                aria-label="Close modal"
                className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/50 hover:bg-[#2c1a0e] text-white border border-white/20 flex items-center justify-center transition-colors backdrop-blur-sm"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Banner Text */}
              <div className="absolute bottom-0 inset-x-0 p-5 sm:p-7">
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase tracking-wider bg-[#d4a853] text-[#2c1a0e]">
                    {selectedEvent.badge}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono bg-white/15 text-[#F8F4E1] backdrop-blur-sm border border-white/20">
                    {selectedEvent.eventCode}
                  </span>
                </div>
                <h2 className="font-playfair font-bold text-lg sm:text-2xl md:text-3xl text-white leading-snug">
                  {selectedEvent.title}
                </h2>
              </div>
            </div>

            {/* Modal Scrollable Body */}
            <div className="flex-1 overflow-y-auto p-5 sm:p-7 space-y-6 text-[#2c1a0e]">
              {/* Quick Highlights Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="flex items-start gap-3 p-3.5 rounded-xl bg-white border border-[#2c1a0e]/10 shadow-sm">
                  <div className="p-2 rounded-lg bg-[#2c1a0e]/5 text-[#815b4f]">
                    <Calendar className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#815b4f]">
                      Event Dates
                    </p>
                    <p className="text-sm font-semibold text-[#2c1a0e] mt-0.5">
                      {selectedEvent.date}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3.5 rounded-xl bg-white border border-[#2c1a0e]/10 shadow-sm">
                  <div className="p-2 rounded-lg bg-[#2c1a0e]/5 text-[#815b4f]">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#815b4f]">
                      Venue
                    </p>
                    <p className="text-sm font-semibold text-[#2c1a0e] mt-0.5">
                      {selectedEvent.venue}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3.5 rounded-xl bg-white border border-[#2c1a0e]/10 shadow-sm">
                  <div className="p-2 rounded-lg bg-[#2c1a0e]/5 text-[#815b4f]">
                    <Users className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#815b4f]">
                      Participation
                    </p>
                    <p className="text-sm font-semibold text-[#2c1a0e] mt-0.5">
                      {selectedEvent.participants}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3.5 rounded-xl bg-white border border-[#2c1a0e]/10 shadow-sm">
                  <div className="p-2 rounded-lg bg-[#2c1a0e]/5 text-[#815b4f]">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#815b4f]">
                      System & Time Control
                    </p>
                    <p className="text-sm font-semibold text-[#2c1a0e] mt-0.5">
                      {selectedEvent.format}
                    </p>
                  </div>
                </div>
              </div>

              {/* Winners / Final Results */}
              <div className="rounded-xl bg-white border border-[#d4a853]/40 p-5 shadow-sm">
                <div className="flex items-center gap-2 mb-4 pb-2 border-b border-[#2c1a0e]/10">
                  <Trophy className="w-5 h-5 text-[#d4a853]" />
                  <h3 className="font-cinzel font-bold text-base sm:text-lg text-[#2c1a0e]">
                    Championship Winners & Final Results
                  </h3>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {selectedEvent.winners.map((group, idx) => (
                    <div
                      key={idx}
                      className="rounded-lg bg-[#F8F4E1] border border-[#2c1a0e]/10 p-3.5"
                    >
                      <h4 className="text-xs font-bold uppercase tracking-wider text-[#815b4f] mb-2">
                        {group.category}
                      </h4>
                      <ul className="space-y-1.5">
                        {group.list.map((player, pIdx) => (
                          <li
                            key={pIdx}
                            className="flex items-center gap-2 text-sm font-semibold text-[#2c1a0e]"
                          >
                            <span className="w-5 h-5 rounded-full bg-[#2c1a0e] text-[#d4a853] text-[11px] font-bold flex items-center justify-center shrink-0">
                              {pIdx + 1}
                            </span>
                            <span>{player}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              {/* Event Summary Paragraphs */}
              <div className="rounded-xl bg-white border border-[#2c1a0e]/10 p-5 shadow-sm space-y-3">
                <div className="flex items-center gap-2 mb-2 pb-2 border-b border-[#2c1a0e]/10">
                  <FileText className="w-5 h-5 text-[#815b4f]" />
                  <h3 className="font-cinzel font-bold text-base sm:text-lg text-[#2c1a0e]">
                    Event Brief & Official Report
                  </h3>
                </div>
                {selectedEvent.paragraphs.map((para, idx) => (
                  <p
                    key={idx}
                    className="text-sm sm:text-[15px] text-[#815b4f] leading-relaxed text-justify"
                  >
                    {para}
                  </p>
                ))}
                {selectedEvent.reportUrl && (
                  <a
                    href={selectedEvent.reportUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-sm font-bold text-[#2c1a0e] hover:underline"
                  >
                    <FileText className="h-4 w-4" aria-hidden="true" /> View Full Report
                  </a>
                )}
              </div>

              {/* Tournament Officials & Arbiters */}
              <div className="rounded-xl bg-[#2c1a0e]/5 border border-[#2c1a0e]/10 p-5">
                <div className="flex items-center gap-2 mb-3">
                  <Award className="w-5 h-5 text-[#815b4f]" />
                  <h3 className="font-cinzel font-bold text-base text-[#2c1a0e]">
                    Tournament Officials & Arbiters
                  </h3>
                </div>
                <ul className="space-y-1.5 text-xs sm:text-sm text-[#815b4f]">
                  {selectedEvent.officials.map((official, idx) => (
                    <li key={idx} className="leading-relaxed">
                      • {official}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="px-5 py-3.5 bg-white border-t border-[#2c1a0e]/10 flex items-center justify-between gap-3 shrink-0">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleNavigateModal(-1)}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-bold text-[#2c1a0e] bg-[#2c1a0e]/5 hover:bg-[#2c1a0e]/10 transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" />
                  Prev Event
                </button>
                <button
                  type="button"
                  onClick={() => handleNavigateModal(1)}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-bold text-[#2c1a0e] bg-[#2c1a0e]/5 hover:bg-[#2c1a0e]/10 transition-colors"
                >
                  Next Event
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>

              <button
                type="button"
                onClick={() => setSelectedEvent(null)}
                className="px-5 py-2 rounded-lg text-xs font-bold uppercase tracking-wider bg-[#2c1a0e] text-[#d4a853] hover:bg-[#3d2412] transition-colors shadow-sm"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
