import React, { useState, useRef, useEffect } from "react";
import { motion, useScroll, useTransform, useInView, useSpring, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, Camera, Eye, Heart } from "lucide-react";

// Cloudinary config
const CLOUDINARY_CLOUD_NAME = "dv0ah9rip";
const CLOUDINARY_TRANSFORMATIONS = "f_auto,q_auto";

// Editorial data
const editorialData = {
  title: "Editorial Shoots",
  subtitle: "Where artistry meets emotion",
  description: "Capturing the essence of style, beauty, and storytelling through carefully crafted visual narratives that transcend the ordinary.",
  photos: [
    "SaurabhStudio/Rohan X Mrunmayee/snjjqeah0fstynkoquu9",
    "SaurabhStudio/Rohan X Mrunmayee/nsznbpv3khnyrwu1iq9s",
    "SaurabhStudio/Rohan X Mrunmayee/e72ucsz722gcvmavpmd2",
    "SaurabhStudio/Rohan X Mrunmayee/wmyjjdkzlmrqii1kycwr",
    "SaurabhStudio/Rohan X Mrunmayee/j90svubbmfstxpmvvfrn",
    "SaurabhStudio/Rohan X Mrunmayee/odpsfrmzexfip9pkagk4",
    "SaurabhStudio/Rohan X Mrunmayee/owkks04fhuozq9gcku9n",
    "SaurabhStudio/Rohan X Mrunmayee/egd2vjjoqrk8cq8tradm",
    "SaurabhStudio/Rohan X Mrunmayee/vjsbdpwkelijutderh77",
  ],
};

function PhotoCard({ publicId, index, onClick }) {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const cardRef = useRef(null);
  const isInView = useInView(cardRef, { once: true, margin: "-50px" });
  
  const imgUrl = `https://res.cloudinary.com/${CLOUDINARY_CLOUD_NAME}/image/upload/${CLOUDINARY_TRANSFORMATIONS}/${publicId}`;

  return (
    <motion.div
      ref={cardRef}
      className="break-inside-avoid overflow-hidden rounded-2xl shadow-lg cursor-pointer relative group mb-6"
      style={{ backgroundColor: "#ffffff" }}
      initial={{ opacity: 0, y: 60, scale: 0.9 }}
      animate={isInView ? { 
        opacity: 1, 
        y: 0, 
        scale: 1 
      } : {}}
      transition={{ 
        duration: 0.8, 
        delay: index * 0.1,
        type: "spring",
        stiffness: 100,
        damping: 20
      }}
      whileHover={{ 
        scale: 1.02,
        y: -8,
        transition: { duration: 0.3 }
      }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      onClick={() => onClick(imgUrl, index)}
    >
      {/* Loading skeleton */}
      {!imageLoaded && (
        <div className="w-full h-64 bg-gradient-to-br from-gray-200 to-gray-300 animate-pulse flex items-center justify-center">
          <Camera className="w-8 h-8" style={{ color: '#B68D40' }} />
        </div>
      )}

      {/* Main image */}
      <motion.img
        src={imgUrl}
        alt={`Editorial Photo ${index + 1}`}
        className="w-full h-auto object-cover"
        style={{ maxHeight: "500px" }}
        loading="lazy"
        onLoad={() => setImageLoaded(true)}
        initial={{ scale: 1.1, opacity: 0 }}
        animate={imageLoaded ? { scale: 1, opacity: 1 } : {}}
        transition={{ duration: 0.8 }}
        whileHover={{ scale: 1.05 }}
      />

      {/* Hover overlay */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent flex items-end justify-center p-6"
        initial={{ opacity: 0 }}
        animate={{ opacity: isHovered ? 1 : 0 }}
        transition={{ duration: 0.3 }}
      >
        <div className="text-white text-center">
          <motion.div
            className="flex items-center justify-center gap-2 mb-2"
            initial={{ y: 20, opacity: 0 }}
            animate={isHovered ? { y: 0, opacity: 1 } : { y: 20, opacity: 0 }}
            transition={{ duration: 0.3, delay: 0.1 }}
          >
            <Eye className="w-4 h-4" />
            <span className="text-sm font-medium">View Full Size</span>
          </motion.div>
        </div>
      </motion.div>

      {/* Floating heart icon */}
      <motion.div
        className="absolute top-4 right-4 bg-white/80 backdrop-blur-sm rounded-full p-2 border border-black/10"
        initial={{ opacity: 0, scale: 0, rotate: -180 }}
        animate={isHovered ? { 
          opacity: 1, 
          scale: 1, 
          rotate: 0 
        } : { 
          opacity: 0, 
          scale: 0, 
          rotate: -180 
        }}
        transition={{ duration: 0.4, type: "spring" }}
      >
        <Heart className="w-3 h-3 text-red-500" />
      </motion.div>

      {/* Corner decoration */}
      <div className="absolute top-0 right-0 w-12 h-12 bg-gradient-to-bl from-white/20 to-transparent rounded-bl-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
    </motion.div>
  );
}

function Editorial() {
  const [modalOpen, setModalOpen] = useState(false);
  const [activeImage, setActiveImage] = useState("");
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [loadedImages, setLoadedImages] = useState(0);
  
  const containerRef = useRef(null);
  const headerRef = useRef(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const headerInView = useInView(headerRef, { once: true, margin: "-50px" });
  const springConfig = { stiffness: 100, damping: 30, restDelta: 0.001 };
  const textY = useSpring(useTransform(scrollYProgress, [0, 1], ['0%', '15%']), springConfig);

  // Floating elements matching theme
  const floatingElements = Array.from({ length: 12 }, (_, i) => ({
    id: i,
    size: Math.random() * 1.5 + 0.8,
    x: Math.random() * 100,
    y: Math.random() * 100,
    duration: Math.random() * 4 + 8,
    delay: Math.random() * 4
  }));

  const openModal = (imgUrl, index) => {
    setActiveImage(imgUrl);
    setCurrentImageIndex(index);
    setModalOpen(true);
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    setModalOpen(false);
    setActiveImage("");
    document.body.style.overflow = 'unset';
  };

  const navigateImage = (direction) => {
    const newIndex =
      direction === "next"
        ? (currentImageIndex + 1) % editorialData.photos.length
        : (currentImageIndex - 1 + editorialData.photos.length) %
          editorialData.photos.length;

    const newImgUrl = `https://res.cloudinary.com/${CLOUDINARY_CLOUD_NAME}/image/upload/${CLOUDINARY_TRANSFORMATIONS}/${editorialData.photos[newIndex]}`;
    setActiveImage(newImgUrl);
    setCurrentImageIndex(newIndex);
  };

  // Keyboard navigation
  useEffect(() => {
    const handleKeyPress = (e) => {
      if (!modalOpen) return;
      
      if (e.key === 'Escape') closeModal();
      if (e.key === 'ArrowLeft') navigateImage('prev');
      if (e.key === 'ArrowRight') navigateImage('next');
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [modalOpen]);

  return (
    <section
      ref={containerRef}
      className="relative px-4 sm:px-6 md:px-10 py-16 sm:py-20 lg:py-24 max-w-screen-2xl mx-auto min-h-screen overflow-hidden"
      style={{ backgroundColor: "#F0E9E0" }}
    >
      {/* Background grid pattern */}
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
            className="absolute rounded-full opacity-30"
            style={{
              background: 'linear-gradient(to right, #D4B483, #B68D40)',
              width: `${el.size}px`,
              height: `${el.size}px`,
              left: `${el.x}%`,
              top: `${el.y}%`
            }}
            animate={{
              y: [-8, 8],
              x: [-4, 4],
              opacity: [0.2, 0.4, 0.2],
              scale: [1, 1.03, 1]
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
        ref={headerRef}
        style={{ y: textY }} 
        className="text-center mb-16 sm:mb-20 relative z-10"
      >
        {/* Badge */}
        <motion.div 
          className="inline-flex items-center gap-2 bg-white/60 backdrop-blur-sm px-4 sm:px-6 py-2 sm:py-3 rounded-full text-sm sm:text-base font-semibold mb-6 sm:mb-8 border border-black/10 shadow-lg"
          initial={{ opacity: 0, y: 30 }}
          animate={headerInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          style={{ color: '#5A4E3C' }}
        >
          <Camera className="w-4 h-4 sm:w-5 sm:h-5 tracking-wider" style={{ color: '#B68D40' }} />
          Editorial Collection
        </motion.div>

        {/* Main title */}
        <motion.h1
          className="text-4xl sm:text-5xl lg:text-7xl font-bold mb-6 sm:mb-8 leading-tight"
          initial={{ opacity: 0, y: 50 }}
          animate={headerInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
          style={{ color: '#3E3E3E' }}
        >
          {editorialData.title.split(' ')[0]}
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
            {editorialData.title.split(' ')[1]}
          </motion.span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          className="text-xl sm:text-2xl lg:text-3xl font-light mb-6 italic"
          initial={{ opacity: 0, y: 30 }}
          animate={headerInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          style={{ color: '#B68D40' }}
        >
          {editorialData.subtitle}
        </motion.p>

        {/* Description */}
        <motion.p
          className="paragraph-font tracking-wide text-sm sm:text-base lg:text-lg max-w-4xl mx-auto leading-relaxed px-4"
          initial={{ opacity: 0, y: 30 }}
          animate={headerInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
          style={{ color: '#5A4E3C' }}
        >
          {editorialData.description}
        </motion.p>

     
      </motion.div>

      {/* Gallery Grid */}
      <div className="relative z-10">
        {editorialData.photos.length === 0 ? (
          <motion.div 
            className="text-center py-20"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
          >
            <Camera className="w-16 h-16 mx-auto mb-4" style={{ color: '#B68D40' }} />
            <p className="text-xl paragraph-font tracking-wide" style={{ color: '#5A4E3C' }}>
              No photos found for this collection.
            </p>
          </motion.div>
        ) : (
          <div className="columns-1 sm:columns-2 md:columns-3 lg:columns-4 gap-6">
            {editorialData.photos.map((publicId, index) => (
              <PhotoCard
                key={index}
                publicId={publicId}
                index={index}
                onClick={openModal}
              />
            ))}
          </div>
        )}
      </div>

      {/* Modal */}
      <AnimatePresence>
        {modalOpen && (
          <motion.div 
            className="fixed inset-0 bg-black/95 backdrop-blur-sm flex items-center justify-center z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={closeModal}
          >
            <motion.div 
              className="relative max-w-full max-h-full flex items-center justify-center"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ duration: 0.3, type: "spring" }}
              onClick={(e) => e.stopPropagation()}
            >
              <motion.img
                key={activeImage}
                src={activeImage}
                alt="Full Screen"
                className="max-w-[90vw] max-h-[90vh] object-contain rounded-2xl shadow-2xl"
                initial={{ scale: 1.1, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.3 }}
              />

              {/* Navigation buttons */}
              {editorialData.photos.length > 1 && (
                <>
                  <motion.button
                    onClick={(e) => {
                      e.stopPropagation();
                      navigateImage("prev");
                    }}
                    className="absolute left-4 sm:left-8 top-1/2 transform -translate-y-1/2 p-3 sm:p-4 rounded-full transition-all duration-300 hover:scale-110 group "
                    style={{
                   
                      color: "white",
                    }}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6 group-hover:-translate-x-0.5 transition-transform" />
                  </motion.button>

                  <motion.button
                    onClick={(e) => {
                      e.stopPropagation();
                      navigateImage("next");
                    }}
                    className="absolute right-4 sm:right-8 top-1/2 transform -translate-y-1/2 p-3 sm:p-4 rounded-full transition-all duration-300 hover:scale-110 group"
                    style={{
                    
                      color: "white",
                    }}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6 group-hover:translate-x-0.5 transition-transform" />
                  </motion.button>
                </>
              )}
            </motion.div>

            {/* Close button */}
            <motion.button
              onClick={closeModal}
              className="absolute top-6 right-6 p-3 sm:p-4 rounded-full transition-all duration-300 hover:scale-110 group"
              style={{ 
                backgroundColor: "rgba(180, 158, 100, 0.9)", 
                color: "white" 
              }}
              whileHover={{ 
                scale: 1.1,
                backgroundColor: "rgba(239, 68, 68, 0.9)"
              }}
              whileTap={{ scale: 0.95 }}
            >
              <X className="w-5 h-5 sm:w-6 sm:h-6 group-hover:rotate-90 transition-transform duration-300" />
            </motion.button>

            {/* Counter */}
            <motion.div
              className="absolute bottom-6 left-1/2 transform -translate-x-1/2 px-6 py-3 rounded-full text-white text-sm sm:text-base font-medium backdrop-blur-sm border border-white/20"
              style={{ backgroundColor: "rgba(180, 158, 100, 0.9)" }}
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.3, delay: 0.2 }}
            >
              {currentImageIndex + 1} of {editorialData.photos.length}
            </motion.div>

            {/* Keyboard hints */}
            <motion.div
              className="absolute bottom-6 right-6 text-white/70 text-xs hidden sm:block"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3, delay: 0.5 }}
            >
              <div className="flex flex-col gap-1 text-right">
                <span>← → Navigate</span>
                <span>ESC Close</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

export default Editorial;