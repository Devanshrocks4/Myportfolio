import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { styles } from "../styles";
import { navLinks } from "../constants";
import { logo, menu, close, menu_dark, close_dark } from "../assets";
import {
  FaYoutube,
  FaInstagram,
  FaGithub,
  FaLinkedin,
  FaXTwitter,
} from "react-icons/fa6";

const Navbar = () => {
  const [active, setActive] = useState("");
  const [mobileToggle, setMobileToggle] = useState(false);
  const [desktopToggle, setDesktopToggle] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [darkMode, setDarkMode] = useState(true);

  const mainNavLinks = navLinks.filter(
    (link) => link.id === "about" || link.id === "experience" || link.id === "project" || link.id === "contact"
  );
  const dropdownLinks = navLinks.filter(
    (link) => link.id !== "about" && link.id !== "project" && link.id !== "contact"
  );

  const menuIcon = darkMode ? menu : menu_dark;
  const closeIcon = darkMode ? close : close_dark;

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme) {
      setDarkMode(savedTheme === "dark");
      document.documentElement.classList.toggle("dark", savedTheme === "dark");
    } else {
      document.documentElement.classList.add("dark");
    }

    const handleScroll = () => {
      const scrollTop = window.scrollY;
      if (scrollTop > 100) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleTheme = () => {
    const newDarkMode = !darkMode;
    setDarkMode(newDarkMode);
    localStorage.setItem("theme", newDarkMode ? "dark" : "light");
    document.documentElement.classList.toggle("dark", newDarkMode);
  };

  return (
    <nav
      className={`${styles.paddingX} w-full flex items-center py-5 fixed top-0 z-20 
      ${scrolled 
        ? 'bg-[#FAFAF0]/90 dark:bg-[#1E1E24]/90 backdrop-blur-md' 
        : 'bg-transparent'
      } transition-all duration-300`}
    >
      <div className='w-full flex justify-between items-center max-w-7xl mx-auto'>
        <Link
          to='/'
          className='flex items-center gap-2'
          onClick={() => {
            setActive("");
            window.scrollTo(0, 0);
          }}
        >
          <img src={logo} alt='logo' className='w-9 h-9 object-contain' />
          <p className='text-[#2A2118] dark:text-[#FAFAF0] text-[18px] font-bold cursor-pointer flex'>
            Devansh &nbsp;
            <span className='sm:block hidden'>| Portfolio</span>
          </p>
        </Link>

        <div className="flex items-center gap-6">
          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-10">
            <ul className="list-none flex flex-row gap-10">
              {mainNavLinks.map((link) => (
                <li
                  key={link.id}
                  className={`${
                    active === link.title
                      ? "text-[#915EFF] dark:text-[#B8B8C0]"
                      : "text-[#2A2118] dark:text-[#9999A3]"
                  } hover:text-[#915EFF] dark:hover:text-[#E5E5E8] text-[18px] font-medium cursor-pointer transition-colors duration-200`}
                  onClick={() => setActive(link.title)}
                >
                  <a href={`#${link.id}`}>{link.title}</a>
                </li>
              ))}
            </ul>

            <div className="relative">
              <img
                src={desktopToggle ? closeIcon : menuIcon}
                alt="menu"
                className="w-[28px] h-[28px] object-contain cursor-pointer"
                onClick={() => setDesktopToggle(!desktopToggle)}
              />

              {desktopToggle && (
                <div className="absolute right-0 mt-2 w-48 bg-[#FAFAF0] dark:bg-[#3D3022] rounded-md shadow-lg py-1 z-50">
                  {dropdownLinks.map((link) => (
                    <a
                      key={link.id}
                      href={`#${link.id}`}
                      className={`block px-4 py-2 text-sm ${
                        active === link.title
                          ? "bg-[#E6D5B8] dark:bg-[#2A2118] text-[#2A2118] dark:text-[#E6D5B8]"
                          : "text-[#4A3B2C] dark:text-[#B8A88F] hover:bg-[#F5EFE0] dark:hover:bg-[#4A3B2C]"
                      } transition-colors duration-300`}
                      onClick={() => {
                        setActive(link.title);
                        setDesktopToggle(false);
                      }}
                    >
                      {link.title}
                    </a>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Mobile Navigation */}
          <div className="lg:hidden flex items-center gap-4">
            {/* Theme Toggle */}
            <div className="flex items-center">
              <button
                onClick={toggleTheme}
                className="relative inline-flex items-center h-6 rounded-full w-11 bg-[#E6D5B8] dark:bg-[#2A2118] transition-colors duration-200 focus:outline-none"
                aria-label="Toggle dark mode"
              >
                <span
                  className={`inline-block w-4 h-4 transform transition-transform duration-200 rounded-full bg-[#FAFAF0] dark:bg-[#4A3B2C] ${
                    darkMode ? "translate-x-6" : "translate-x-1"
                  }`}
                />
                <span className="absolute left-1 text-xs">☀️</span>
                <span className="absolute right-1 text-xs">🌙</span>
              </button>
            </div>

            {/* Mobile Menu */}
            <div className="flex justify-end items-center">
              <img
                src={mobileToggle ? closeIcon : menuIcon}
                alt="menu"
                className="w-[28px] h-[28px] object-contain cursor-pointer"
                onClick={() => setMobileToggle(!mobileToggle)}
              />

              <div
                className={`${
                  !mobileToggle ? "hidden" : "flex"
                } p-6 absolute top-20 right-0 mx-4 my-2 min-w-[200px] z-10 rounded-xl flex-col gap-4 bg-[#FAFAF0] dark:bg-[#3D3022] shadow-lg`}
              >
                <ul className="list-none flex flex-col gap-4">
                  {navLinks.map((link) => (
                    <li
                      key={link.id}
                      className={`${
                        active === link.title
                          ? "text-[#2A2118] dark:text-[#E6D5B8]"
                          : "text-[#8B7355] dark:text-[#B8A88F]"
                      } font-medium cursor-pointer text-[16px] transition-colors duration-300`}
                      onClick={() => {
                        setMobileToggle(false);
                        setActive(link.title);
                      }}
                    >
                      <a href={`#${link.id}`}>{link.title}</a>
                    </li>
                  ))}
                </ul>

                {/* Social Icons - Mobile */}
                <div className="flex gap-4 mt-4 justify-center">
                  <a href="https://youtube.com/@yourhandle" target="_blank" rel="noopener noreferrer">
                    <FaYoutube className="text-lg text-[#4A3B2C] dark:text-[#E6D5B8] hover:opacity-80 transition-opacity duration-300" />
                  </a>
                  <a href="https://www.instagram.com/devanshgupta_dev" target="_blank" rel="noopener noreferrer">
                    <FaInstagram className="text-lg text-[#4A3B2C] dark:text-[#E6D5B8] hover:opacity-80 transition-opacity duration-300" />
                  </a>
                  <a href="https://github.com/Devanshrocks4" target="_blank" rel="noopener noreferrer">
                    <FaGithub className="text-lg text-[#4A3B2C] dark:text-[#E6D5B8] hover:opacity-80 transition-opacity duration-300" />
                  </a>
                  <a href="https://www.linkedin.com/in/devansh-gupta-559107255/" target="_blank" rel="noopener noreferrer">
                    <FaLinkedin  className="text-lg text-[#4A3B2C] dark:text-[#E6D5B8] hover:opacity-80 transition-opacity duration-300" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Social Icons + Theme Toggle - Desktop */}
          <div className="hidden lg:flex items-center gap-4">
            <a href="https://youtube.com/@yourhandle" target="_blank" rel="noopener noreferrer">
              <FaYoutube className="text-xl text-[#4A3B2C] dark:text-[#E6D5B8] hover:opacity-80 transition-opacity duration-300" />
            </a>
            <a href="https://www.instagram.com/devanshgupta_dev" target="_blank" rel="noopener noreferrer">
              <FaInstagram className="text-xl text-[#4A3B2C] dark:text-[#E6D5B8] hover:opacity-80 transition-opacity duration-300" />
            </a>
            <a href="https://github.com/Devanshrocks4" target="_blank" rel="noopener noreferrer">
              <FaGithub className="text-xl text-[#4A3B2C] dark:text-[#E6D5B8] hover:opacity-80 transition-opacity duration-300" />
            </a>
            <a href="https://www.linkedin.com/in/devansh-gupta-559107255/" target="_blank" rel="noopener noreferrer">
              <FaLinkedin className="text-xl text-[#4A3B2C] dark:text-[#E6D5B8] hover:opacity-80 transition-opacity duration-300" />
            </a>

            <button
              onClick={toggleTheme}
              className="relative inline-flex items-center h-6 rounded-full w-11 bg-[#E6D5B8] dark:bg-[#2A2118] transition-colors duration-200 focus:outline-none"
              aria-label="Toggle dark mode"
            >
              <span
                className={`inline-block w-4 h-4 transform transition-transform duration-200 rounded-full bg-[#FAFAF0] dark:bg-[#4A3B2C] ${
                  darkMode ? "translate-x-6" : "translate-x-1"
                }`}
              />
              <span className="absolute left-1 text-xs">☀️</span>
              <span className="absolute right-1 text-xs">🌙</span>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
