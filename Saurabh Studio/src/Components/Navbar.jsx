// Navbar.jsx
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Instagram } from 'lucide-react';

const navLinks = [
  { href: '/', text: 'Photography' },
  { href: '/films', text: 'Films' },
  { href: '/editorial', text: 'Editorial' },
  { href: '/contact', text: 'Contact Us' },
  { href: '/faqs', text: 'FAQs' },
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleInstagramClick = () => {
    window.open('https://www.instagram.com/saurabh.studio_/', '_blank');
  };

  return (
    <nav className="absolute top-0 left-0 w-full z-20 paragraph-font tracking-wide">
      <div className="flex justify-between items-center px-4 md:px-10 pt-6 md:pt-8">
        {/* Left: Nav Links */}
        <ul className="hidden md:flex gap-8 items-center">
          {navLinks.map((link) => (
            <li key={link.text}>
              <Link
                to={link.href}
                className="text-black text-base font-normal hover:text-orange-300 transition-colors"
              >
                {link.text}
              </Link>
            </li>
          ))}
        </ul>

        {/* Right: Get In Touch Button and Instagram */}
        <div className="hidden md:flex items-center gap-4">
          <Link to="/contact">
            <button
              className="px-6 py-2.5 text-white text-sm font-medium rounded-full shadow-md transition-all duration-300 hover:scale-105 hover:-translate-y-0.5"
              style={{
                backgroundColor: '#B68D40',
                borderColor: '#8B5E34',
                fontFamily: 'dehinted-RazerF5-Regular',
              }}
            >
              Get In Touch
            </button>
          </Link>

          <button
            onClick={handleInstagramClick}
            className="text-[#B68D40] hover:text-[#e6a843] transition-colors p-2"
            aria-label="Visit our Instagram"
          >
            <Instagram size={20} />
          </button>
        </div>

        {/* Hamburger Icon for Mobile */}
        <button
          className="md:hidden flex flex-col justify-center items-center w-10 h-10 focus:outline-none z-30"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span
            className={`block w-6 h-0.5 bg-black mb-1 transition-all duration-300 ${
              menuOpen ? 'rotate-45 translate-y-1.5' : ''
            }`}
          ></span>
          <span
            className={`block w-6 h-0.5 bg-black mb-1 transition-all duration-300 ${
              menuOpen ? 'opacity-0' : ''
            }`}
          ></span>
          <span
            className={`block w-6 h-0.5 bg-black transition-all duration-300 ${
              menuOpen ? '-rotate-45 -translate-y-1.5' : ''
            }`}
          ></span>
        </button>
      </div>

      {/* Mobile Menu - Full Screen Overlay */}
      {menuOpen && (
        <div className="md:hidden fixed inset-0 bg-black bg-opacity-95 flex flex-col items-center justify-center z-20 animate-fade-in-down">
          <ul className="flex flex-col items-center gap-6 mb-8">
            {navLinks.map((link, index) => (
              <li key={link.text}>
                <Link
                  to={link.href}
                  className="text-white text-xl font-normal hover:text-[#FFBC4C] transition-colors transform hover:scale-105 duration-300"
                  onClick={() => setMenuOpen(false)}
                  style={{
                    animationDelay: `${index * 100}ms`,
                    animation: 'fadeInUp 0.6s ease-out forwards',
                  }}
                >
                  {link.text}
                </Link>
              </li>
            ))}
          </ul>

          {/* Mobile Buttons Container */}
          <div className="flex flex-col items-center gap-4">
            <Link to="/contact" onClick={() => setMenuOpen(false)}>
              <button
                className="px-6 py-2.5 text-white text-base font-medium rounded-full shadow-md transition-all duration-300 hover:scale-105 hover:-translate-y-0.5"
                style={{
                  backgroundColor: '#B68D40',
                  borderColor: '#8B5E34',
                  fontFamily: 'dehinted-RazerF5-Regular',
                }}
              >
                Get In Touch
              </button>
            </Link>

            <button
              onClick={() => {
                handleInstagramClick();
                setMenuOpen(false);
              }}
              className="flex items-center gap-2 text-white hover:text-[#FFBC4C] transition-colors transform hover:scale-105 duration-300"
              aria-label="Visit our Instagram"
            >
              <Instagram size={24} />
              <span className="text-base">Follow Us</span>
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
