import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Mail, Phone } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

// Define Cloudinary URL for the background image
const CLOUDINARY_CLOUD_NAME = "dv0ah9rip";
// FIXED: Simplified the transformations for better reliability
const CLOUDINARY_TRANSFORMATIONS = "f_auto,q_auto,c_fill,w_1200,h_800"; 
const bgImagePublicId = "SaurabhStudio/Rahul X Nikita/ujb8gcwzrywntccjuayr";
const bgImageUrl = `https://res.cloudinary.com/${CLOUDINARY_CLOUD_NAME}/image/upload/${CLOUDINARY_TRANSFORMATIONS}/${encodeURIComponent(bgImagePublicId)}`;


const Footer = () => {
  const heroRef = useRef(null);
  const contentRef = useRef(null);
  const navigate = useNavigate();
  const isHeroInView = useInView(heroRef, { once: true, margin: "-100px" });
  const isContentInView = useInView(contentRef, { once: true, margin: "-100px" });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: 'spring',
        stiffness: 100,
        damping: 15
      }
    }
  };

  const handleNavigation = (path) => {
    navigate(path);
  };

  return (
    <footer style={{ backgroundColor: '#F0E9E0' }} className="mt-auto overflow-hidden">
      {/* Top Hero Section with Text Overlay */}
      <motion.div ref={heroRef} className="relative">
        <div className="relative w-full h-[300px] sm:h-[400px] md:h-[500px] overflow-hidden">
          <motion.div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${bgImageUrl})` }}
            initial={{ scale: 1 }}
            animate={isHeroInView ? { scale: 1.05 } : {}}
            transition={{ duration: 15, ease: "easeInOut" }}
            aria-label="Couple posing for a wedding photo"
          />
          <div className="absolute inset-0 bg-black/40"></div>
        </div>
        
        <div className="absolute inset-0 flex flex-col justify-center items-end p-6 sm:p-10 lg:p-16">
          <div className="text-right max-w-xl">
            <motion.p 
              className="text-white text-lg sm:text-xl md:text-2xl leading-relaxed mb-6 sm:mb-8 font-light tracking-wider"
              initial={{ opacity: 0, x: 50 }}
              animate={isHeroInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.3, type: 'spring' }}
            >
              It's not just about taking the best photos—it's about how we make you feel.
              <br />
              -Saurabh
            </motion.p>
  
          </div>
        </div>
      </motion.div>

      {/* Main Footer Content */}
      <div ref={contentRef} className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8 items-center">
            {/* Left - Contact Details */}
            <div className="text-center md:text-left">
              <h3
                className="text-lg font-semibold mb-4 tracking-wider"
                style={{
                  color: '#3E3E3E',
                 fontFamily: 'Casftego'
                }}
              >
                REACH OUT
              </h3>
              <a
                href="tel:+917788922151"
                className="flex items-center justify-center md:justify-start gap-3 text-lg mb-2 group transition-all duration-300"
                style={{
                  color: '#5A4E3C',
                 fontFamily: 'dehinted-RazerF5-Regular'
                }}
              >
                <Phone className="w-5 h-5 transition-colors group-hover:text-[#B68D40]" />
                <span className="transition-colors group-hover:text-[#B68D40] tracking-wide">+91 7788922151</span>
              </a>
              <a
                href="mailto:hello@saurabhstudio.in"
                className="flex items-center justify-center md:justify-start gap-3 text-lg group transition-all duration-300"
                style={{
                  color: '#5A4E3C',
                 fontFamily: 'dehinted-RazerF5-Regular'
                }}
              >
                <Mail className="w-5 h-5 transition-colors group-hover:text-[#B68D40]" />
                <span className="transition-colors group-hover:text-[#B68D40] tracking-wide">hello@saurabhstudio.in</span>
              </a>
            </div>
            {/* Center - Large SAURABH Logo */}
            <div className="text-center order-first md:order-none">
              <h2
                className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-wide mb-2"
                style={{
                  color: '#3E3E3E',
                 fontFamily: 'Casftego'
                }}
              >
                SAURABH
              </h2>
              <p
                className="text-sm tracking-[0.3em] font-medium"
                style={{
                  color: '#B68D40',
                 fontFamily: 'dehinted-RazerF5-Regular'
                }}
              >
                PHOTO | FILMS
              </p>
            </div>
            {/* Right - Quick Links */}
            <div className="text-center md:text-right">
              <h3
                className="text-lg font-semibold mb-4 tracking-wider"
                style={{
                  color: '#3E3E3E',
                 fontFamily: 'Casftego'
                }}
              >
                EXPLORE
              </h3>
              <a
                href="/gallery"
                className="block text-lg mb-2 transition-colors hover:text-[#B68D40] tracking-wide"
                style={{
                  color: '#5A4E3C',
                 fontFamily: 'dehinted-RazerF5-Regular'
                }}
              >
                Gallery
              </a>
              <a
                href="/about"
                className="block text-lg transition-colors hover:text-[#B68D40] tracking-wide"
                style={{
                  color: '#5A4E3C',
                 fontFamily: 'dehinted-RazerF5-Regular'
                }}
              >
                About Us
              </a>
            </div>
          </div>
          <div className="mt-16 sm:mt-24 flex justify-center">
            <button
              onClick={() => handleNavigation('/contact')}
             className="px-8 py-3 text-white text-lg font-bold rounded-xl shadow-2xl tracking-wider border transition-all duration-300 hover:scale-105 hover:-translate-y-1 hover:shadow-3xl"
             style={{
                backgroundColor: '#B68D40',
                borderColor: '#8B5E34',
               fontFamily: 'dehinted-RazerF5-Regular'
             }}
            >
              Book Your Date
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Copyright Bar */}
      <div 
        className="py-4 px-4 sm:px-6 lg:px-8 border-t"
        style={{ borderColor: 'rgba(180, 141, 64, 0.2)' }}
      >
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center text-center">
          <p className="text-sm" style={{ color: '#5A4E3C' }}>
            COPYRIGHT © 2025 SAURABH STUDIO. ALL RIGHTS RESERVED.
          </p>
          <p className="text-sm mt-2 md:mt-0" style={{ color: '#5A4E3C' }}>
            DESIGNED BY SAURABH
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

