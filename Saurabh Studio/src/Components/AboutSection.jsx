import React, { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform, useInView, useSpring } from 'framer-motion';
import { Play, MapPin, Clock } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

function AboutSection() {
  const containerRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);
  const [screenSize, setScreenSize] = useState('desktop');
  const navigate = useNavigate();

  // Screen size detection for responsive Cloudinary URLs
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth <= 768) setScreenSize('mobile');
      else if (window.innerWidth <= 1024) setScreenSize('tablet');
      else setScreenSize('desktop');
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const isInView = useInView(containerRef, { once: true, margin: "-50px" });

  const springConfig = { stiffness: 100, damping: 30, restDelta: 0.001 };
  const imageY = useSpring(useTransform(scrollYProgress, [0, 1], ['0%', '-20%']), springConfig);
  const textY = useSpring(useTransform(scrollYProgress, [0, 1], ['0%', '15%']), springConfig);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0.6, 1, 1, 0.6]);

  const CLOUDINARY_CLOUD_NAME = "dv0ah9rip";
  const imagePublicId = "SaurabhStudio/Kunal X Rutuja/wtka1i652mt5wkzu5oqq";
  
  // Responsive Cloudinary URLs based on screen size
  const getCloudinaryUrl = () => {
    const baseParams = "f_auto,q_auto:best,c_fill";
    switch (screenSize) {
      case 'mobile':
        return `https://res.cloudinary.com/${CLOUDINARY_CLOUD_NAME}/image/upload/${baseParams},w_400,h_500/${imagePublicId}`;
      case 'tablet':
        return `https://res.cloudinary.com/${CLOUDINARY_CLOUD_NAME}/image/upload/${baseParams},w_500,h_600/${imagePublicId}`;
      default:
        return `https://res.cloudinary.com/${CLOUDINARY_CLOUD_NAME}/image/upload/${baseParams},w_600,h_700/${imagePublicId}`;
    }
  };

  const floatingElements = Array.from({ length: 6 }, (_, i) => ({
    id: i,
    size: Math.random() * 3 + 2,
    x: Math.random() * 100,
    y: Math.random() * 100,
    duration: Math.random() * 3 + 4,
    delay: Math.random() * 2
  }));

  const handleWatchStoryClick = () => {
    navigate('/films');
  };

  return (
    <section ref={containerRef} className="relative min-h-screen overflow-hidden" style={{ backgroundColor: '#F0E9E0' }}>
      {/* Light background grid */}
      <div className="absolute inset-0 opacity-8">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, rgba(0,0,0,0.08) 1px, transparent 0)`,
            backgroundSize: '40px 40px'
          }}
        />
      </div>

      {/* Floating elements */}
      <div className="absolute inset-0 pointer-events-none">
        {floatingElements.map((el) => (
          <motion.div
            key={el.id}
            className="absolute rounded-full"
            style={{
              background: 'linear-gradient(to right, #D4B483, #B68D40)',
              width: el.size,
              height: el.size,
              left: `${el.x}%`,
              top: `${el.y}%`
            }}
            animate={{
              y: [-15, 15],
              x: [-8, 8],
              opacity: [0.3, 0.7, 0.3],
              scale: [1, 1.1, 1]
            }}
            transition={{
              duration: el.duration,
              repeat: Infinity,
              ease: "easeInOut",
              delay: el.delay
            }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 md:px-8 py-12 sm:py-16 lg:py-10">
        {/* Heading */}
        <motion.div style={{ y: textY }} className="text-center mb-12 sm:mb-16 lg:mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 50 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-4xl sm:text-3xl lg:text-6xl font-bold mb-4 sm:mb-6 leading-tight tracking-wide"
            style={{ color: '#3E3E3E' }}
          >
            Where Dreams
            <br />
            <motion.span
              className="text-transparent bg-clip-text"
              style={{
                backgroundImage: 'linear-gradient(to right, #B68D40, #8B5E34)',
                backgroundSize: '200% 200%'
              }}
              animate={{ backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'] }}
              transition={{ duration: 5, repeat: Infinity }}
            >
              Come Alive
            </motion.span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="paragraph-font tracking-wide text-sm sm:text-base lg:text-lg max-w-2xl mx-auto leading-relaxed px-4"
            style={{ color: '#5A4E3C' }}
          >
            Transforming precious moments into eternal memories through the art of visual storytelling
          </motion.p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-8 lg:gap-12 xl:gap-16 items-start">
          {/* Story Column */}
          <motion.div style={{ y: textY, opacity }} className="lg:col-span-2 space-y-8 lg:space-y-12">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="relative"
            >
              <div className="absolute -left-4 top-0 w-1 h-full rounded-full"
                style={{ background: 'linear-gradient(to bottom, #B68D40, transparent)' }}
              />

              <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-4 sm:mb-6 leading-tight" style={{ color: '#3E3E3E' }}>
                Crafting Visual
                <span className="block" style={{ color: '#B68D40' }}>Poetry</span>
              </h3>

              <div className="space-y-4 sm:space-y-6 text-sm sm:text-base leading-relaxed" style={{ color: '#5A4E3C' }}>
                <p className="paragraph-font tracking-wide">
                  Since 2013, <strong style={{ color: '#B68D40' }}>Saurabh Studio</strong> has been
                  the silent narrator of love stories, capturing the unspoken emotions and fleeting moments that define a lifetime.
                </p>
                <p className="paragraph-font tracking-wide">
                  Our lens doesn't just capture images; it freezes time, preserves laughter, and immortalizes the essence of your most treasured celebrations.
                </p>
                <p className="paragraph-font tracking-wide">
                  From intimate ceremonies to grand celebrations, we weave together frames that tell your unique story with authenticity and artistic vision.
                </p>
              </div>

              {/* CTA Button */}
              <motion.button
                onClick={handleWatchStoryClick}
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="mt-6 sm:mt-8  group relative overflow-hidden px-5 sm:px-6 py-3 rounded-2xl font-bold text-sm sm:text-base shadow-2xl transition-all duration-300"
                style={{ background: 'linear-gradient(to right, #B68D40, #8B5E34)', color: '#FFF' }}
              >
                <span className="relative z-10 flex items-center gap-2 tracking-wider">
                  <Play className="w-4 h-4 sm:w-5 sm:h-5 " />
                  Watch Our Story
                </span>
              </motion.button>
            </motion.div>
          </motion.div>

          {/* Image Column */}
          <motion.div
            className="lg:col-span-3 relative"
            style={{ y: imageY }}
            onHoverStart={() => setIsHovered(true)}
            onHoverEnd={() => setIsHovered(false)}
          >
            <motion.div
              className="relative group overflow-hidden rounded-2xl sm:rounded-3xl shadow-2xl"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 1, delay: 0.7 }}
              whileHover={{ scale: 1.02 }}
            >
              {/* Responsive image container */}
              <div className="relative w-full" style={{ minHeight: '300px' }}>
                <img
                  src={getCloudinaryUrl()}
                  alt="Saurabh Studio Photography"
                  className="w-full h-auto max-h-[400px] sm:max-h-[500px] md:max-h-[600px] lg:max-h-[650px] object-cover rounded-2xl sm:rounded-3xl"
                  style={{ 
                    aspectRatio: '4/5',
                    maxWidth: '100%'
                  }}
                  loading="lazy"
                />
              </div>

              {/* Floating Info Cards */}
              <motion.div
                initial={{ opacity: 0, y: 20, x: 20 }}
                animate={isInView ? { opacity: 1, y: 0, x: 0 } : {}}
                transition={{ duration: 0.8, delay: 1.2 }}
                className="absolute top-4 sm:top-8 right-4 sm:right-8 bg-white/80 backdrop-blur-md rounded-xl sm:rounded-2xl p-3 sm:p-4 border border-black/10 shadow-lg"
              >
                <div className="flex items-center gap-2" style={{ color: '#3E3E3E' }}>
                  <MapPin className="w-3 h-3 sm:w-4 sm:h-4" style={{ color: '#B68D40' }} />
                  <span className="text-xs sm:text-sm font-medium">Based in Mumbai</span>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20, x: -20 }}
                animate={isInView ? { opacity: 1, y: 0, x: 0 } : {}}
                transition={{ duration: 0.8, delay: 1.4 }}
                className="absolute bottom-4 sm:bottom-8 left-4 sm:left-8 bg-white/80 backdrop-blur-md rounded-xl sm:rounded-2xl p-3 sm:p-4 border border-black/10 shadow-lg"
              >
                <div className="flex items-center gap-2" style={{ color: '#3E3E3E' }}>
                  <Clock className="w-3 h-3 sm:w-4 sm:h-4" style={{ color: '#B68D40' }} />
                  <span className="text-xs sm:text-sm font-medium">10+ Years Experience</span>
                </div>
              </motion.div>

              {/* Center Quote - Hidden on mobile for cleaner look */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.8, delay: 1.6 }}
                className="absolute inset-0 flex items-center justify-center hidden sm:flex"
              >
                <div className="bg-white/70 backdrop-blur-sm rounded-2xl sm:rounded-3xl p-4 sm:p-6 max-w-xs sm:max-w-sm text-center border border-black/10 shadow-lg mx-4">
                  <motion.p
                    className="text-sm sm:text-lg font-light italic mb-2"
                    style={{ color: '#3E3E3E' }}
                    animate={{ opacity: isHovered ? 1 : 0.8 }}
                  >
                    "Every frame tells a story, every story deserves to be eternal"
                  </motion.p>
                  <p className="text-xs sm:text-sm" style={{ color: '#B68D40', fontWeight: '600' }}>- Saurabh Studio</p>
                </div>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default AboutSection;
