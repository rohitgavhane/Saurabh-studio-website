import React, { useEffect, useState } from "react";
import { Heart, Camera, ArrowRight } from "lucide-react";
import LandscapeCarousel from "@/Components/LandscapeCarousel";

const CLOUDINARY_CLOUD_NAME = "dv0ah9rip";

// Optimized transformations for better performance
const getImageUrl = (publicId, transformation = "f_auto,q_auto,w_600,h_800,c_fit") =>
  `https://res.cloudinary.com/${CLOUDINARY_CLOUD_NAME}/image/upload/${transformation}/${publicId}`;

// Updated wedding data with 8 weddings
const weddingCards = [
  {
    id: 1,
    slug: "Gaurav-Roshani",
    publicId: "SaurabhStudio/p-wend-u/fyz2dshutttmvbo9scej",
    title: "Gaurav & Roshani",
    subtitle: "A Royal Celebration",
    color: "from-yellow-600 to-yellow-700"
  },
  {
    id: 2,
    slug: "rahul-nikita",
    publicId: "SaurabhStudio/Rahul X Nikita/pkf8krmvlun6hnrzwlzq",
    title: "Rahul & Nikita",
    subtitle: "Garden Romance",
    color: "from-yellow-600 to-yellow-700"
  },
  {
    id: 3,
    slug: "kunal-rutuja",
    publicId: "SaurabhStudio/Kunal X Rutuja/iupfziuwb1rxvyymmvok",
    title: "Kunal & Rutuja",
    subtitle: "Traditional Elegance",
    color: "from-yellow-600 to-yellow-700"
  },
  {
    id: 4,
    slug: "sumit-mansi",
    publicId: "SaurabhStudio/Sumit X Mans/uaesftpttem6oavsunld",
    title: "Sumit & Mansi",
    subtitle: "Coastal Dreams",
    color: "from-yellow-600 to-yellow-700"
  },
  {
    id: 5,
    slug: "prathamesh-samiksha",
    publicId: "SaurabhStudio/Prathamesh X Samiksha/owfw1h8yrgmjvgbyktpu",
    title: "Prathamesh & Samiksha",
    subtitle: "Modern Fairytale",
    color: "from-yellow-600 to-yellow-700"
  },
  {
    id: 6,
    slug: "Kalpesh-Kalyani",
    publicId: "SaurabhStudio/Kalpesh X Kalyani/t3xls4guesclaiecsboi",
    title: "Kalpesh & Kalyani",
    subtitle: "Desert Romance",
    color: "from-yellow-600 to-yellow-700"
  },
  {
    id: 7,
    slug: "rohan-mrunmayee",
    publicId: "SaurabhStudio/Rohan X Mrunmayee/huggg3c1gblbnwrgunlk",
    title: "Rohan & Mrunmayee",
    subtitle: "Vintage Charm",
    color: "from-yellow-600 to-yellow-700"
  },
  {
    id: 8,
    slug: "raj-naina",
    publicId: "SaurabhStudio/p-wend-u/fyz2dshutttmvbo9scej",
    title: "Raj & Naina",
    subtitle: "Mountain Bliss",
    color: "from-yellow-600 to-yellow-700"
  }
];

function WeddingCard({ wedding, index, onImageLoad, onCardClick }) {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const handleImageLoad = () => {
    setImageLoaded(true);
    onImageLoad();
  };

  return (
    <div
      onClick={() => onCardClick(wedding.slug)}
      className="group block cursor-pointer transform transition-all duration-700 hover:-translate-y-3 hover:rotate-1"
      style={{
        animationDelay: `${index * 200}ms`,
        animation: 'morphIn 1.2s cubic-bezier(0.68, -0.55, 0.265, 1.55) forwards',
        opacity: 0
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="relative overflow-hidden rounded-xl shadow-2xl hover:shadow-3xl transition-all duration-700 hover:scale-[1.02] border"
        style={{
          backgroundColor: 'white',
          borderColor: '#B68D40' + '30'  // 30% opacity
        }}>

        {/* Decorative Corner */}
        <div className="absolute top-0 right-0 w-16 h-16 rounded-bl-2xl"
          style={{
            background: 'linear-gradient(to bottom left, #B68D40' + '20, transparent)'
          }}></div>

        {/* Image Container - Reduced size for normal zoom */}
        <div className="relative w-56 sm:w-60 lg:w-56 xl:w-69 h-[340px] sm:h-[380px] lg:h-[340px] xl:h-[380px] overflow-hidden mx-auto">
          {/* Loading placeholder */}
          {!imageLoaded && (
            <div className={`absolute inset-0 animate-pulse flex items-center justify-center`}
              style={{ background: 'linear-gradient(to bottom right, #B68D40, #8B5E34)' }}>
              <div className="relative">
                <Camera className="w-10 h-10 text-white/50 animate-bounce" />
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-white/30 rounded-full animate-ping"></div>
              </div>
            </div>
          )}

          {/* Main Image */}
          <img
            src={getImageUrl(wedding.publicId)}
            alt={wedding.title}
            className={`w-full h-full object-cover transition-all duration-1000 ${imageLoaded ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
              } ${isHovered ? 'scale-105' : 'scale-100'}`}
            onLoad={handleImageLoad}
            loading="lazy"
          />

          {/* Overlay Gradient */}
          <div className={`absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent transition-opacity duration-300 ${isHovered ? 'opacity-100' : 'opacity-0'
            }`} />

          {/* Heart Icon with Pulse */}
          <div className={`absolute top-3 right-3 bg-white/20 backdrop-blur-md rounded-full p-2 transition-all duration-500 border border-white/20 ${isHovered ? 'opacity-100 translate-x-0 scale-110' : 'opacity-0 translate-x-4 scale-95'
            }`}>
            <Heart className={`w-5 h-5 text-white fill-white transition-all duration-300 ${isHovered ? 'animate-pulse' : ''
              }`} />
          </div>

          {/* Hover Content */}
          <div className={`absolute bottom-0 left-0 right-0 p-5 transition-all duration-500 ${isHovered ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0'
            }`}>
            <div className="flex items-center justify-between text-white">
              <div className={`transition-all duration-300 ${isHovered ? 'translate-x-0' : '-translate-x-4'}`}>
                <h3 className="text-lg font-bold mb-1  tracking-wide">{wedding.title}</h3>
                <p className="text-white/80 text-sm paragraph-font tracking-wide">{wedding.subtitle}</p>
              </div>
              <ArrowRight className={`w-5 h-5 transition-all duration-500 ${isHovered ? 'translate-x-2 rotate-12' : 'translate-x-0 rotate-0'
                }`} />
            </div>
          </div>
        </div>

        {/* Card Footer */}
        <div className="p-5 bg-white border-t relative"
          style={{ borderColor: '#B68D40' + '20' }}>
          {/* Shine Effect */}
          <div className={`absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent -skew-x-12 transition-all duration-700 ${isHovered ? 'translate-x-full opacity-100' : '-translate-x-full opacity-0'
            }`}></div>

          <h3 className={`text-lg font-bold mb-2 transition-all duration-300 relative z-10  tracking-wider`}
            style={{ color: isHovered ? '#B68D40' : '#3E3E3E' }}>
            {wedding.title}
          </h3>
          <p className="text-sm relative z-10 paragraph-font tracking-wide"
            style={{ color: '#5A4E3C' }}>
            {wedding.subtitle}
          </p>
        </div>
      </div>
    </div>
  );
}

function WeddingsPage() {
  const [loadedImages, setLoadedImages] = useState(0);
  const [allImagesLoaded, setAllImagesLoaded] = useState(false);

  // Floating elements similar to AboutSection
  const floatingElements = Array.from({ length: 8 }, (_, i) => ({
    id: i,
    size: Math.random() * 3 + 2,
    x: Math.random() * 100,
    y: Math.random() * 100,
    duration: Math.random() * 3 + 4,
    delay: Math.random() * 2
  }));

  useEffect(() => {
    // Scroll to top
    window.scrollTo(0, 0);

    // Add CSS animations
    const style = document.createElement('style');
    style.textContent = `
      @keyframes morphIn {
        0% {
          opacity: 0;
          transform: translateY(60px) scale(0.8) rotate(-8deg);
          filter: blur(8px);
        }
        50% {
          opacity: 0.7;
          transform: translateY(-8px) scale(1.05) rotate(2deg);
          filter: blur(2px);
        }
        100% {
          opacity: 1;
          transform: translateY(0) scale(1) rotate(0deg);
          filter: blur(0px);
        }
      }
      
      @keyframes textReveal {
        from {
          opacity: 0;
          transform: translateY(25px);
        }
        to {
          opacity: 1;
          transform: translateY(0);
        }
      }
      
      @keyframes fadeInUp {
        from {
          opacity: 0;
          transform: translateY(15px);
        }
        to {
          opacity: 1;
          transform: translateY(0);
        }
      }
      
      @keyframes bounceIn {
        0% {
          opacity: 0;
          transform: scale(0.3);
        }
        50% {
          transform: scale(1.05);
        }
        70% {
          transform: scale(0.9);
        }
        100% {
          opacity: 1;
          transform: scale(1);
        }
      }
      
      .shadow-3xl {
        box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
      }
    `;
    document.head.appendChild(style);

    return () => {
      document.head.removeChild(style);
    };
  }, []);

  const handleImageLoad = () => {
    setLoadedImages(prev => {
      const newCount = prev + 1;
      if (newCount === weddingCards.length) {
        setTimeout(() => setAllImagesLoaded(true), 500);
      }
      return newCount;
    });
  };

  const handleCardClick = (slug) => {
    window.location.href = `/weddings/${slug}`;
  };

  const handleBookingClick = () => {
    window.location.href = '/contact';
  };

  return (
    <>
      {/* Mock Landscape Carousel */}
      <LandscapeCarousel></LandscapeCarousel>

      <section className="relative py-12 lg:py-20 overflow-hidden" style={{ backgroundColor: 'white' }}>
        {/* Floating elements matching AboutSection */}
        <div className="absolute inset-0 pointer-events-none">
          {floatingElements.map((el) => (
            <div
              key={el.id}
              className="absolute rounded-full"
              style={{
                background: 'linear-gradient(to right, #D4B483, #B68D40)',
                width: el.size,
                height: el.size,
                left: `${el.x}%`,
                top: `${el.y}%`,
                animation: `float ${el.duration}s ease-in-out infinite`,
                animationDelay: `${el.delay}s`,
                opacity: 0.3
              }}
            />
          ))}
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-12">
            <div
              className="inline-flex items-center gap-2 px-5 py-2 rounded-full text-sm font-semibold mb-6 backdrop-blur-md border paragraph-font tracking-wide"
              style={{
                color: '#5A4E3C',
                backgroundColor: 'white',
                borderColor: '#B68D40' + '40'
              }}
            >
              <Heart className="w-4 h-4" style={{ color: '#B68D40' }} />
              Wedding Collection
            </div>

            <h2
              className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 leading-tight  tracking-wide"
              style={{
                animation: 'textReveal 1.2s ease-out 0.4s forwards',
                opacity: 0,
                color: '#3E3E3E'
              }}
            >
              <span className="block" style={{ color: '#B68D40' }}>
                Our Wedding Stories
              </span>
            </h2>

            <p
              className="text-base lg:text-lg max-w-4xl mx-auto leading-relaxed paragraph-font tracking-wide"
              style={{
                animation: 'fadeInUp 1s ease-out 0.6s forwards',
                opacity: 0,
                color: '#5A4E3C'
              }}
            >
              Here, we present a curated collection of weddings, showcasing the union of two souls
              in the most genuine way imaginable.
            </p>
          </div>

          {/* Loading Progress */}
          {!allImagesLoaded && (
            <div className="mb-6">
              <div className="max-w-md mx-auto">
                <div className="flex justify-between text-sm mb-2 paragraph-font tracking-wide" style={{ color: '#5A4E3C' }}>
                  <span>Loading wedding gallery</span>
                  <span>{loadedImages}/{weddingCards.length}</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="h-2 rounded-full transition-all duration-300"
                    style={{
                      width: `${(loadedImages / weddingCards.length) * 100}%`,
                      background: 'linear-gradient(to right, #B68D40, #D4B483)'
                    }}
                  />
                </div>
              </div>
            </div>
          )}

          {/* Gallery Grid - Optimized spacing for normal zoom */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 lg:gap-8 xl:gap-10 justify-items-center mb-16">
            {weddingCards.map((wedding, index) => (
              <WeddingCard
                key={wedding.id}
                wedding={wedding}
                index={index}
                onImageLoad={handleImageLoad}
                onCardClick={handleCardClick}
              />
            ))}
          </div>

          {/* CTA Button */}
          <div className="text-center">
            <button
              onClick={handleBookingClick}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-base paragraph-font transition-all duration-300 transform hover:scale-105 shadow-xl hover:shadow-2xl paragraph-font tracking-wide backdrop-blur-md border"
              style={{
                backgroundColor: '#B68D40',
                color: '#FFFFFF',
                animation: allImagesLoaded ? 'bounceIn 1s ease-out forwards' : 'none',
                opacity: allImagesLoaded ? 1 : 0,
                borderColor: '#8B5E34'
              }}
            >
              <span>Explore All Weddings</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
          
        </div>
      </section>
    </>
  );
}

export default WeddingsPage;
