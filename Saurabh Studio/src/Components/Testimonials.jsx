import React, { useEffect, useRef } from 'react';
import { Quote } from 'lucide-react';

// Mock data for testimonials - Wedding themed
const testimonialsData = [
  {
    id: 1,
    name: 'Priya & Arjun',
    title: 'Mumbai Wedding',
    quote: 'Saurabh captured our special day so beautifully. Every emotion, every moment was perfectly preserved. We couldn\\',
    rating: 5,
  },
  {
    id: 2,
    name: 'Meera & Rohit',
    title: 'Destination Wedding, Goa',
    quote: 'The most professional and talented photographer we could have asked for. Our wedding film still brings tears to our eyes every time we watch it.',
    rating: 5,
  },
  {
    id: 3,
    name: 'Kavya & Vikram',
    title: 'Traditional Ceremony',
    quote: 'From pre-wedding to reception, every shot was a masterpiece. Saurabh has an incredible eye for detail and made us feel so comfortable.',
    rating: 5,
  },
  {
    id: 4,
    name: 'Anisha & Dev',
    title: 'Royal Palace Wedding',
    quote: 'Our families are still raving about the photography. The candid moments were captured so naturally, and the formal shots are absolutely stunning.',
    rating: 5,
  },
  {
    id: 5,
    name: 'Shreya & Karan',
    title: 'Garden Wedding',
    quote: 'We were blown away by the creativity and passion Saurabh brought to our wedding. Every photo tells our love story perfectly.',
    rating: 5,
  },
  {
    id: 6,
    name: 'Ritu & Sameer',
    title: 'Beach Wedding',
    quote: 'The golden hour shots were magical! Saurabh knew exactly when and how to capture the most beautiful moments of our special day.',
    rating: 5,
  },
];

// Star Rating Component
const StarRating = ({ rating }) => {
  return (
    <div className="flex items-center justify-center ">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          className={`w-4 h-4 fill-current ${
            i < rating ? 'text-yellow-400' : 'text-gray-300'
          }`}
          viewBox="0 0 20 20"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
};

const Testimonials = () => {
  const sectionRef = useRef(null);
  const cardsRef = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-wake-up');
          }
        });
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    cardsRef.current.forEach((card, index) => {
      if (card) {
        setTimeout(() => {
          observer.observe(card);
        }, index * 100);
      }
    });

    return () => observer.disconnect();
  }, []);

  return (
    <>
      {/* Custom CSS for animations */}
      <style>{`
        .dotted-background {
          background-image: radial-gradient(circle, rgba(0,0,0,0.1) 1px, transparent 1px);
          background-size: 40px 40px;
        }
        
        .gold-gradient-text {
          background: linear-gradient(to right, #B68D40, #8B5E34);
          background-size: 200% 100%;
          -webkit-background-clip: text;
          background-clip: text;
          -webkit-text-fill-color: transparent;
          animation: shimmer 3s ease-in-out infinite;
        }
        
        @keyframes shimmer {
          0%, 100% { background-position: 200% center; }
          50% { background-position: -200% center; }
        }
        
        .floating-element {
          background: linear-gradient(to right, #D4B483, #B68D40);
          animation: float 6s ease-in-out infinite;
        }
        
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-15px) rotate(180deg); }
        }
        
        .animate-wake-up {
          animation: wakeUp 0.8s ease-out forwards;
        }
        
        @keyframes wakeUp {
          0% {
            opacity: 0;
            transform: translateY(25px) scale(0.9);
          }
          100% {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }
        
        .testimonial-card {
          opacity: 0;
          transform: translateY(25px) scale(0.9);
          transition: all 0.6s ease;
        }
        
        .testimonial-card.animate-wake-up {
          opacity: 1;
          transform: translateY(0) scale(1);
        }
      `}</style>

      <section 
        ref={sectionRef}
        className="relative py-12 lg:py-16 px-4 sm:px-6 lg:px-8 overflow-hidden dotted-background"
        style={{ backgroundColor: '#F0E9E0' }}
      >
        {/* Floating Elements - Reduced size */}
        <div className="absolute top-8 left-8 w-14 h-14 rounded-full floating-element opacity-20"></div>
        <div className="absolute top-32 right-16 w-12 h-12 rounded-full floating-element opacity-15" style={{ animationDelay: '-2s' }}></div>
        <div className="absolute bottom-16 left-1/4 w-10 h-10 rounded-full floating-element opacity-25" style={{ animationDelay: '-4s' }}></div>
        <div className="absolute bottom-32 right-1/3 w-16 h-16 rounded-full floating-element opacity-10" style={{ animationDelay: '-1s' }}></div>

        <div className="max-w-6xl mx-auto">
          {/* Header - Reduced font sizes */}
          <div className="text-center mb-12">
            <h2 
              className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 gold-gradient-text"
            >
              Love Stories
            </h2>
            <h3 
              className="text-2xl md:text-3xl font-semibold mb-3"
              style={{ color: '#B68D40' }}
            >
              What Our Couples Say
            </h3>
            <p 
              className="text-lg leading-relaxed max-w-2xl mx-auto"
              style={{ color: '#5A4E3C' }}
            >
              Every wedding is unique, and so are the memories we create together. 
              Here's what our beautiful couples have to say about their experience.
            </p>
          </div>

          {/* Testimonials Grid - Reduced gap and padding */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonialsData.map((testimonial, index) => (
              <div
                key={testimonial.id}
                ref={(el) => cardsRef.current[index] = el}
                className="testimonial-card bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 relative overflow-hidden"
              >
                {/* Quote Icon - Reduced size */}
                <div className="absolute top-4 right-4 opacity-10">
                  <Quote className="w-10 h-10" style={{ color: '#B68D40' }} />
                </div>
                
                {/* Content */}
                <div className="relative z-10">
                  {/* Rating */}
                  <div className="mb-3">
                    <StarRating rating={testimonial.rating} />
                  </div>
                  
                  {/* Quote - Reduced font size */}
                  <blockquote className="mb-5">
                    <p 
                      className="text-base leading-relaxed italic font-light"
                      style={{ color: '#5A4E3C' }}
                    >
                      "{testimonial.quote}"
                    </p>
                  </blockquote>
                  
                  {/* Author - Reduced font sizes */}
                  <div className="border-t pt-3" style={{ borderColor: 'rgba(180, 141, 64, 0.2)' }}>
                    <h4 
                      className="font-bold text-lg mb-1"
                      style={{ color: '#B68D40' }}
                    >
                      {testimonial.name}
                    </h4>
                    <p 
                      className="text-sm font-medium"
                      style={{ color: '#8B5E34' }}
                    >
                      {testimonial.title}
                    </p>
                  </div>
                </div>

                {/* Decorative Elements - Reduced size */}
                <div 
                  className="absolute -bottom-3 -right-3 w-12 h-12 rounded-full opacity-5"
                  style={{ background: 'linear-gradient(to right, #D4B483, #B68D40)' }}
                ></div>
              </div>
            ))}
          </div>

          {/* Bottom CTA - Reduced spacing and font size */}
          <div className="text-center mt-12">
            <p 
              className="text-lg mb-5"
              style={{ color: '#5A4E3C' }}
            >
              Ready to create your own love story?
            </p>
            <button 
              className="px-7 py-3 rounded-full text-white font-bold text-base shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
              style={{ 
                background: 'linear-gradient(to right, #B68D40, #8B5E34)'
              }}
            >
              Book Your Wedding
            </button>
          </div>
        </div>
      </section>
    </>
  );
};

export default Testimonials;
