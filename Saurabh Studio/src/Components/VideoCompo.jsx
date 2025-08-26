import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Play } from 'lucide-react'; // Changed from SVG to Lucide icon

function VideoCompo() {
  const [hoveredIndex, setHoveredIndex] = useState(null);

  // Floating elements similar to AboutSection
  const floatingElements = Array.from({ length: 8 }, (_, i) => ({
    id: i,
    size: Math.random() * 3 + 2,
    x: Math.random() * 100,
    y: Math.random() * 100,
    duration: Math.random() * 3 + 4,
    delay: Math.random() * 2
  }));

  return (
    <div className="relative w-full px-4 sm:px-6 lg:px-8 py-12 lg:py-12 overflow-hidden" style={{ backgroundColor: 'white' }}>
      {/* Floating elements matching AboutSection */}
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
              top: `${el.y}%`,
            }}
            animate={{
              y: [0, -10, 0],
              opacity: [0.3, 0.8, 0.3],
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

      {/* Header Section */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 text-center mb-12"
      >
        <div 
          className="inline-flex items-center gap-2 px-5 py-2 rounded-full text-sm font-semibold mb-6 backdrop-blur-md border tracking-wider"
          style={{ 
            color: '#5A4E3C',
            backgroundColor: 'white',
            borderColor: '#B68D40' + '40'
          }}
        >
          🎬
          Featured Films
        </div>

        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 leading-tight tracking-wide" 
          style={{ color: '#3E3E3E' }}>
          Cinematic <span style={{ color: '#B68D40' }}>Stories</span>
        </h1>
        <p className="text-base lg:text-lg max-w-4xl mx-auto leading-relaxed paragraph-font tracking-wide"
           style={{ color: '#5A4E3C' }}>
          Discover extraordinary stories through our curated collection of cinematic masterpieces
        </p>
      </motion.div>

      {/* Video Grid - Optimized size for normal zoom */}
      <div className="relative z-10 max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10 mb-12">
        {[1, 2].map((item, index) => (
          <motion.div
            key={index}
            className="relative w-full aspect-video shadow-2xl rounded-2xl overflow-hidden"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.2 }}
            whileHover={{ 
              scale: 1.02,
              boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)'
            }}
            onHoverStart={() => setHoveredIndex(index)}
            onHoverEnd={() => setHoveredIndex(null)}
            style={{ maxWidth: '500px', margin: '0 auto' }}
          >
            {/* Decorative Border */}
            <div 
              className="absolute inset-0 rounded-2xl backdrop-blur-md border"
              style={{
                background: `linear-gradient(45deg, #B68D40, #D4B483)`,
                padding: '2px',
                borderColor: '#B68D40' + '30'
              }}
            >
              <div className="w-full h-full bg-white rounded-2xl overflow-hidden">
                <iframe
                  src="https://www.youtube.com/embed/Sq_TvJOR3ZY"
                  title={`YouTube video player ${index + 1}`}
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="w-full h-full"
                ></iframe>
              </div>
            </div>

            {/* Animated Overlay */}
            <motion.div
              className="absolute inset-0 pointer-events-none rounded-2xl"
              initial={{ opacity: 0 }}
              animate={{ opacity: hoveredIndex === index ? 1 : 0 }}
              transition={{ duration: 0.3 }}
              style={{
                background: `linear-gradient(135deg, rgba(182, 141, 64, 0.1), rgba(212, 180, 131, 0.1))`
              }}
            />

            {/* Simplified Floating Animation Elements */}
            <motion.div
              className="absolute -top-1 -left-1 w-4 h-4 rounded-full opacity-40"
              style={{ backgroundColor: '#B68D40' }}
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.4, 0.8, 0.4]
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                delay: index * 0.5
              }}
            />

            <motion.div
              className="absolute -bottom-1 -right-1 w-3 h-3 rounded-full opacity-40"
              style={{ backgroundColor: '#D4B483' }}
              animate={{
                scale: [1, 1.3, 1],
                opacity: [0.4, 0.8, 0.4]
              }}
              transition={{
                duration: 2.5,
                repeat: Infinity,
                delay: index * 0.3
              }}
            />
          </motion.div>
        ))}
      </div>

      // Explore Films Button
<motion.div
  className="relative z-10 text-center"
  initial={{ opacity: 0, y: 30 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.8, delay: 0.6 }}
>
  <motion.button
    className="inline-flex items-center gap-2 px-6 py-3 text-base font-bold text-white rounded-xl shadow-xl group backdrop-blur-md border paragraph-font tracking-wide"
    style={{ 
      backgroundColor: '#B68D40',
      borderColor: '#8B5E34' 
    }}
    whileHover={{ scale: 1.05, backgroundColor: '#8B5E34' }}
    whileTap={{ scale: 0.95 }}
    transition={{ type: "spring", stiffness: 300, damping: 20 }}
  >
    <Play className="w-4 h-4" />
    <span className="relative z-10">Explore Films</span>
  </motion.button>
</motion.div>
    </div>
  );
}

export default VideoCompo;