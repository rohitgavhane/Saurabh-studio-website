import React from "react";
import ImageCursorTrail from "@/ui/image-cursortrail";

const CLOUDINARY_CLOUD_NAME = "dv0ah9rip";
const CLOUDINARY_TRANSFORMATIONS = "f_auto,q_auto";

// Your Cloudinary public IDs
const publicIds = [
  "SaurabhStudio/Sumit X Mans/e3npx6c7qvitpxsl4dt6",
  "SaurabhStudio/Sumit X Mans/fy2juejtlp5nho0xzh3x"
];

const images = publicIds.map(
  (id) =>
    `https://res.cloudinary.com/${CLOUDINARY_CLOUD_NAME}/image/upload/${CLOUDINARY_TRANSFORMATIONS}/${id}`
);

export default function CursorTrail() {
  // Floating elements similar to AboutSection
  const floatingElements = Array.from({ length: 6 }, (_, i) => ({
    id: i,
    size: Math.random() * 3 + 2,
    x: Math.random() * 100,
    y: Math.random() * 100,
    duration: Math.random() * 3 + 4,
    delay: Math.random() * 2
  }));

  return (
    <div className="relative flex justify-center items-center min-h-screen py-12 lg:py-16 px-4 sm:px-6 lg:px-8 overflow-hidden" 
         style={{ backgroundColor: 'white' }}>
      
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

      {/* Background grid pattern */}
      <div className="absolute inset-0 opacity-10">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, rgba(182, 141, 64, 0.1) 1px, transparent 0)`,
            backgroundSize: '40px 40px'
          }}
        />
      </div>

      <ImageCursorTrail
        items={images}
        maxNumberOfImages={2}
        distance={15}
        imgClass="sm:w-20 w-16 sm:h-26 h-20 rounded-xl shadow-lg border"
        className="max-w-2xl rounded-2xl backdrop-blur-md border relative z-10"
        style={{ 
          backgroundColor: 'rgba(255, 255, 255, 0.8)',
          borderColor: '#B68D40' + '30'
        }}
      >
        <article className="relative z-50 text-center p-8 lg:p-12">
          {/* Badge */}
          <div 
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold mb-6 backdrop-blur-md border paragraph-font tracking-wide"
            style={{ 
              color: '#5A4E3C',
              backgroundColor: 'rgba(255, 255, 255, 0.9)',
              borderColor: '#B68D40' + '40'
            }}
          >
            ✨ Interactive Experience
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-4 paragraph-font tracking-wide" 
              style={{ color: '#3E3E3E' }}>
            Wedding Visuals That 
            <span className="block" style={{ color: '#B68D40' }}>
              Follow You
            </span>
          </h1>
          
          <p className="text-base lg:text-lg paragraph-font tracking-wide max-w-lg mx-auto"
             style={{ color: '#5A4E3C' }}>
            Interactive and elegant image trail showcasing our beautiful wedding photography
          </p>

          {/* Decorative elements */}
          <div className="mt-6 flex justify-center space-x-2">
            {[...Array(3)].map((_, i) => (
              <div
                key={i}
                className="w-2 h-2 rounded-full"
                style={{
                  backgroundColor: '#B68D40',
                  opacity: 0.6,
                  animation: `pulse ${2 + i * 0.5}s ease-in-out infinite`,
                  animationDelay: `${i * 0.2}s`
                }}
              />
            ))}
          </div>
        </article>
      </ImageCursorTrail>

      {/* Add CSS for animations */}
      <style jsx>{`
        @keyframes float {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-10px);
          }
        }
        
        @keyframes pulse {
          0%, 100% {
            opacity: 0.6;
            transform: scale(1);
          }
          50% {
            opacity: 1;
            transform: scale(1.2);
          }
        }
      `}</style>
    </div>
  );
}
