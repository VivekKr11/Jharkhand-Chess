import { useState } from "react";
import { Link } from "react-router-dom";
import { Mail } from "lucide-react";
import SiteSearch from "./SiteSearch.jsx";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [activeSubSubmenu, setActiveSubSubmenu] = useState(null);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
    setActiveDropdown(null);
    setActiveSubSubmenu(null);
  };

  const closeMenu = () => {
    setIsOpen(false);
    setActiveDropdown(null);
    setActiveSubSubmenu(null);
  };

  const toggleDropdown = (dropdown) => {
    setActiveDropdown(activeDropdown === dropdown ? null : dropdown);
    setActiveSubSubmenu(null);
  };

  const toggleSubSubmenu = (subSub) => {
    setActiveSubSubmenu(activeSubSubmenu === subSub ? null : subSub);
  };

  const desktopDropdownItems = [
    {
      title: "Players",
      items: [
        {
          text: "AJCA Player Registration (2026–27)",
          target: "_blank",
          link: "https://jharkhandchess.in/playerregistration.aspx",
        },
        {
          text: "Players List (2026–27)",
          target: "_blank",
          link: "https://jharkhandchess.in/playerlist.aspx",
        },
      ],
    },
    {
      title: "Calendar",
      items: [
        { text: "AJCA 2026", link: "/eventcalendar2026" },
      ],
    },
    {
      title: "Information",
      items: [
        { text: "About Us", link: "/about" },
        { text: "AJCA Office Bearers", link: "/office-bearers" },
        { text: "Affiliated Units", link: "/affiliated-units" },
        { text: "Committees", link: "#" },
        { text: "Arbiters", link: "/arbiters" },
        { text: "Coaches", link: "/coaches" },
        { text: "Download", link: "/downloads" },
        { text: "Certificates", link: "/certificates" },
        { text: "Privacy Policy", link: "/privacyPolicy" },
        { text: "Terms & Conditions", link: "/termsAndCondition" },
      ],
    },
    {
      title: "Payments",
      items: [
        {
          text: "Tournament Entry",
          link: "#",
          inactive: true,
        },
        {
          text: "AJCA T-SHIRT Payment",
          target: "_blank",
          link: "https://jharkhandchess.in/ajcatshirt.aspx",
        },
        {
          text: "Bid Form Payment",
          link: "#",
          inactive: true,
        },
        {
          text: "Other Payments",
          link: "#",
          inactive: true,
        },
      ],
    },
  ];

  return (
    <nav className="site-nav sticky top-0 z-50 w-full shadow-md">
      <div className="site-nav-header">
        <div className="site-nav-branding mx-auto flex items-center justify-between gap-4 px-5 py-3">
          <Link to="/" onClick={closeMenu} className="site-nav-logo flex shrink-0 items-center gap-3">
            <img className="h-[48px] md:h-[64px]" src="/logo/logo.png" alt="All Jharkhand Chess Association logo" />
            <span className="flex flex-col leading-tight">
              <span className="text-xl font-semibold sm:text-2xl">AJCA</span>
            </span>
          </Link>
          <div className="site-nav-title hidden flex-col text-center sm:flex">
            <span className="font-cinzel text-lg font-bold uppercase md:text-2xl lg:text-3xl">All Jharkhand Chess Association</span>
            <span className="font-playfair text-xs italic md:text-base">Jharkhand Society Regn. No. 282 / 2013-14</span>
            <span className="font-playfair text-[10px] italic md:text-sm">Affiliated to AICF &amp; Recognised by Jharkhand Olympic Association</span>
          </div>
          <Link to="/contact" className="site-nav-contact flex shrink-0 items-center gap-2 text-sm font-semibold">
            <Mail className="h-5 w-5" aria-hidden="true" /> Contact Us
          </Link>
        </div>
      </div>

      <div className="site-nav-bar">
       <div className="container mx-auto flex items-center px-5">
        <div className="flex min-h-12 flex-1 items-center justify-start gap-5 md:justify-center">

          {/* Desktop Menu */}
          <div className="hidden items-center justify-start gap-4 md:mx-auto md:flex lg:gap-9">
            <Link to="/" onClick={closeMenu} className="text-sm font-bold text-[#F8F4E1] transition-colors hover:text-[#d4a853] lg:text-base">Home</Link>
            {desktopDropdownItems.map((dropdown) => (
              <div key={dropdown.title} className="relative group">
                <button className="flex items-center gap-1 text-sm font-bold text-[#F8F4E1] transition-colors hover:text-[#d4a853] lg:text-base">
                  {dropdown.title}
                  <svg
                    className={`w-4 h-4 transition-transform duration-200 group-hover:rotate-180 ${activeDropdown === dropdown.title ? "rotate-180" : ""
                      }`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </button>

                {/* Main Dropdown Panel */}
                {(!dropdown.isMultiTournament || dropdown.tournaments.length > 0) && (
                  <div className="absolute hidden group-hover:block top-full left-1/2 -translate-x-1/2 bg-[#F8F4E1] min-w-[330px] overflow-hidden rounded-xl border border-[#2C1B16]/15 py-2 shadow-xl shadow-[#2C1B16]/15 transition-all duration-300 origin-top transform opacity-0 group-hover:opacity-100 group-hover:translate-y-0 -translate-y-2">
                    {!dropdown.isMultiTournament ? (
                      dropdown.items.map((item) =>
                        item.inactive ? (
                          <a
                            key={item.text}
                            href="#"
                            onClick={(e) => e.preventDefault()}
                            className="block px-4 py-2 text-center text-[#2C1B16] hover:text-[#8b5a2b] focus-visible:text-[#8b5a2b] transition-colors duration-150 cursor-pointer"
                          >
                            {item.text}
                          </a>
                        ) : item?.target === "_blank" ? (
                          <a
                            key={item.text}
                            href={item.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="block px-4 py-2 text-center text-[#2C1B16] hover:text-[#8b5a2b] focus-visible:text-[#8b5a2b] transition-colors duration-150"
                          >
                            {item.text}
                          </a>
                        ) : (
                          <Link
                            key={item.text}
                            to={item.link}
                            className="block px-4 py-2 text-center text-[#2C1B16] hover:text-[#8b5a2b] focus-visible:text-[#8b5a2b] transition-colors duration-150"
                          >
                            {item.text}
                          </Link>
                        )
                      )
                    ) : (
                      dropdown.tournaments.map((tournament) => (
                        <div key={tournament.title} className="relative group/sub">
                          <button className="w-full flex justify-center items-center px-4 py-2 text-[#2C1B16] hover:text-[#8b5a2b] focus-visible:text-[#8b5a2b] transition-colors duration-150 font-semibold text-center leading-tight">
                            <span className="pr-2">{tournament.title}</span>
                            <svg
                              className="w-4 h-4 transform group-hover/sub:translate-x-1 transition-transform ml-2 flex-shrink-0"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth="2"
                                d="M9 5l7 7-7 7"
                              />
                            </svg>
                          </button>

                          <div className="absolute hidden group-hover/sub:block left-full top-0 pl-1 origin-left">
                            <div className="bg-[#F8F4E1] w-[260px] overflow-hidden rounded-xl border border-[#2C1B16]/15 shadow-xl shadow-[#2C1B16]/15 py-2 space-y-1">
                              {tournament.items.map((subItem) => (
                                <a
                                  key={subItem.text}
                                  href={subItem.link}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="block px-4 py-2 text-center text-[#2C1B16] hover:text-[#8b5a2b] focus-visible:text-[#8b5a2b] transition-colors duration-150 text-sm font-medium whitespace-normal leading-snug"
                                >
                                  {subItem.text}
                                </a>
                              ))}
                            </div>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                )}
              </div>
            ))}

            <a
              href="#"
              aria-disabled="true"
              onClick={(e) => e.preventDefault()}
              className="cursor-pointer text-sm font-bold text-[#F8F4E1] transition-colors hover:text-[#d4a853] lg:text-base"
            >
              Gallery
            </a>
            <SiteSearch />
          </div>
        </div>

        {/* Mobile Hamburger Menu */}
        <div className="md:hidden flex items-center gap-2">
          <SiteSearch />
          <button
            onClick={toggleMenu}
            className="text-[#F8F4E1] focus:outline-none transition-transform duration-300"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d={isOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16m-7 6h7"}
              />
            </svg>
          </button>
        </div>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {isOpen && (
        <div className="border-t border-[#d8cdbb] bg-[#F8F4E1] p-6 shadow-lg md:hidden">
          {desktopDropdownItems.map((dropdown) => (
            <div key={dropdown.title} className="mb-4">
              <button
                onClick={() => toggleDropdown(dropdown.title)}
                className="w-full text-left text-[#2C1B16] font-bold text-lg py-2 flex justify-between items-center"
              >
                {dropdown.title}
                <svg
                  className={`w-4 h-4 transition-transform duration-200 ${activeDropdown === dropdown.title ? "rotate-180" : ""
                    }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </button>

              {activeDropdown === dropdown.title && (!dropdown.isMultiTournament || dropdown.tournaments.length > 0) && (
                <div className="ml-3 space-y-2 border-l-2 border-[#2C1B16] pl-3 transition-all duration-300 ease-in-out">
                  {!dropdown.isMultiTournament ? (
                    dropdown.items.map((item) =>
                      item.inactive ? (
                        <a
                          key={item.text}
                          href="#"
                          onClick={(e) => {
                            e.preventDefault();
                            closeMenu();
                          }}
                          className="block text-[#2C1B16] text-lg py-1.5 hover:pl-2 transition-all duration-200 cursor-pointer"
                        >
                          {item.text}
                        </a>
                      ) : item?.target === "_blank" ? (
                        <a
                          key={item.text}
                          href={item.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={closeMenu}
                          className="block text-[#2C1B16] text-lg py-1.5 hover:pl-2 transition-all duration-200"
                        >
                          {item.text}
                        </a>
                      ) : (
                        <Link
                          key={item.text}
                          to={item.link}
                          onClick={closeMenu}
                          className="block text-[#2C1B16] text-lg py-1.5 hover:pl-2 transition-all duration-200"
                        >
                          {item.text}
                        </Link>
                      )
                    )
                  ) : (
                    dropdown.tournaments.map((tournament) => (
                      <div key={tournament.title} className="py-1">
                        <button
                          onClick={() => toggleSubSubmenu(tournament.title)}
                          className="w-full text-left text-[#2C1B16] font-semibold text-base py-1.5 flex justify-between items-center opacity-90"
                        >
                          <span className="pr-2">{tournament.title}</span>
                          <svg
                            className={`w-3 h-3 transition-transform duration-200 flex-shrink-0 ${activeSubSubmenu === tournament.title ? "rotate-180" : ""
                              }`}
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth="2"
                              d="M19 9l-7 7-7-7"
                            />
                          </svg>
                        </button>

                        {activeSubSubmenu === tournament.title && (
                          <div className="ml-3 mt-1 space-y-2 border-l border-dashed border-[#2C1B16] pl-3">
                            {tournament.items.map((subItem) => (
                              <a
                                key={subItem.text}
                                href={subItem.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={closeMenu}
                                className="block text-[#2C1B16] text-sm py-1 hover:pl-1 transition-all duration-200"
                              >
                                {subItem.text}
                              </a>
                            ))}
                          </div>
                        )}
                      </div>
                    ))
                  )}
                </div>
              )}
            </div>
          ))}

          <div className="mb-4">
            <a
              href="#"
              aria-disabled="true"
              onClick={(e) => {
                e.preventDefault();
                closeMenu();
              }}
              className="w-full text-left text-[#2C1B16] font-bold text-lg py-2 block cursor-pointer"
            >
              Gallery
            </a>
          </div>

          <Link
            to="/contact"
            onClick={closeMenu}
            className="w-full mt-4 bg-[#2C1B16] p-3 rounded-2xl shadow-lg font-bold cursor-pointer text-[#E1DBD8] hover:bg-[#3a2a24] transition-colors duration-300 text-center block text-lg"
          >
            Contact Us
          </Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
