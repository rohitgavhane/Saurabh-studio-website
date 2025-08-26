import React from 'react';

// Define Cloudinary URL for the background image
const CLOUDINARY_CLOUD_NAME = "dv0ah9rip";
const CLOUDINARY_TRANSFORMATIONS = "f_auto,q_auto,c_fill,w_1200,h_800"; // Reduced image size
const bgImagePublicId ="SaurabhStudio/Rahul X Nikita/ujb8gcwzrywntccjuayr";

const bgImageUrl = `https://res.cloudinary.com/${CLOUDINARY_CLOUD_NAME}/image/upload/${CLOUDINARY_TRANSFORMATIONS}/${bgImagePublicId}`;

const Footer = () => {
  return (
    <footer style={{ backgroundColor: '#F0E9E0' }} className="mt-auto">
      {/* Top Hero Section with Text Overlay */}
      <div className="relative">
        {/* Background Image - Reduced height */}
        <img
          src={bgImageUrl}
          alt="Footer Banner"
          className="w-full h-[200px] sm:h-[300px] md:h-[400px] object-cover"
        />
        
        {/* Dark Overlay */}
        <div className="absolute inset-0"></div>
        
        {/* Text Content Overlay */}
        <div className="absolute inset-0 flex flex-col justify-center items-end px-4 sm:px-6 md:px-8">
          <div className="text-right max-w-lg md:max-w-xl">
            {/* Main Text - Reduced font size */}
            <p className="text-white text-xs sm:text-sm md:text-base leading-relaxed mb-4 sm:mb-6 font-light paragraph-font tracking-wide">
              We try to get to know our clients and build a genuine connection with them before the big day.
              <br className="hidden sm:block" />
              It's not just about taking the best photos & videos—it's also about how we make our clients feel.
              <br className="hidden sm:block" />
              The experience from the first initial connection to the final deliverables; we make sure everything
              <br className="hidden sm:block" />
              is consistent and flawless.
            </p>
            
            {/* CTA Button - Reduced size */}
            <button 
              className="px-4 sm:px-5 py-2 sm:py-3 text-xs sm:text-sm font-medium text-white transition-all duration-300 hover:bg-opacity-90 rounded-lg paragraph-font tracking-wide backdrop-blur-md shadow-lg"
              style={{ backgroundColor: '#B68D40' }}
            >
              Get In Touch
            </button>
          </div>
        </div>
        
        {/* Bottom Right Logo on Image - Reduced size */}
        <div className="absolute bottom-4 sm:bottom-6 right-4 sm:right-6">
          <div className="text-right">
            <h2 className="text-white text-lg sm:text-xl md:text-2xl font-bold tracking-wider paragraph-font">
              IVORY
            </h2>
            <p className="text-white text-xs tracking-[0.2em] mt-1 paragraph-font">
              FILMS
            </p>
          </div>
        </div>
      </div>

      {/* Main Footer Content - Reduced padding */}
      <div className="py-8 sm:py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          
          {/* Three Column Layout */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 items-center">
            
            {/* Left - Contact Us */}
            <div className="text-center md:text-left">
              <p className="text-base sm:text-lg font-medium paragraph-font tracking-wide" style={{ color: '#3E3E3E' }}>
                Contact Us
              </p>
            </div>

            {/* Center - Large SAURABH Logo - Reduced size */}
            <div className="text-center">
              <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-wide mb-2 paragraph-font" 
                  style={{ color: '#3E3E3E' }}>
                SAURABH
              </h2>
              <p className="text-xs sm:text-sm tracking-[0.3em] font-medium paragraph-font" 
                 style={{ color: '#B68D40' }}>
                PHOTO | FILMS
              </p>
            </div>

            {/* Right - Contact Details */}
            <div className="text-center md:text-right">
              <p className="text-base sm:text-lg mb-2 paragraph-font tracking-wide" style={{ color: '#3E3E3E' }}>
                +91 7788922151
              </p>
              <p className="text-base sm:text-lg paragraph-font tracking-wide" style={{ color: '#3E3E3E' }}>
                hello@saurabhstudio.in
              </p>
            </div>
          </div>

          {/* Bottom Button - Reduced size and spacing */}
          <div className="mt-8 sm:mt-12 flex justify-center">
            <button 
              className="px-6 sm:px-8 py-3 sm:py-4 text-white text-base sm:text-lg font-bold rounded-2xl transition-all duration-300 hover:bg-opacity-90 transform hover:scale-105 shadow-xl paragraph-font tracking-wide backdrop-blur-md border"
              style={{ 
                backgroundColor: '#B68D40',
                borderColor: '#8B5E34'
              }}
            >
              Book Now
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Copyright Bar - Reduced padding */}
      <div 
        className="py-3 sm:py-4 px-4 sm:px-6 lg:px-8 border-t"
        style={{ borderColor: 'rgba(180, 141, 64, 0.3)' }}
      >
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row justify-between items-center text-center md:text-left">
          <p className="text-xs sm:text-sm paragraph-font tracking-wide" style={{ color: '#5A4E3C' }}>
            COPYRIGHTS © 2025, SAURABHSTUDIO.IN, ALL RIGHTS RESERVED.
          </p>
          <p className="text-xs sm:text-sm mt-2 md:mt-0 paragraph-font tracking-wide" style={{ color: '#5A4E3C' }}>
            Designed By SAURABH STUDIO
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
