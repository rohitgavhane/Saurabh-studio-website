import React, { useState } from "react";
import { ChevronDown, ChevronUp, Mail, Phone, MapPin } from "lucide-react";

const faqData = [
  {
    id: 1,
    question: "Where are you based and how far can you travel?",
    answer: "We are based in Mumbai, India, and we're passionate about capturing love stories wherever they unfold. We travel across India and internationally to document your special moments. Whether it's a destination wedding in Goa, a palace ceremony in Rajasthan, or an intimate celebration in your hometown, we're ready to be there. Travel costs are included in our packages for locations within 200km of Mumbai, and we provide transparent pricing for destinations beyond that."
  },
  {
    id: 2,
    question: "How can we book you?",
    answer: "Booking with IVORY FILMS is simple and straightforward! You can reach out to us at hello@ivoryfilms.in or call us directly. We'll start with a consultation call to understand your vision, discuss your wedding details, and see if we're the right fit for your special day. Once you're ready to proceed, we'll send you a detailed proposal with package options. To secure your date, we require a 30% advance payment, and then we're officially part of your wedding journey!"
  },
  {
    id: 3,
    question: "What are your deliverables?",
    answer: "Our comprehensive deliverables include: High-resolution edited photographs (300-500+ images depending on your package), a personalized online gallery for easy sharing with family and friends, professionally edited highlight video (3-5 minutes), full ceremony coverage video, candid moments and behind-the-scenes shots, drone footage (where permitted), and beautifully designed digital albums. We also provide raw files upon request and can create custom photo books, canvas prints, and other keepsakes to help you cherish these memories forever."
  },
  {
    id: 4,
    question: "How much do you charge and what are the payment terms?",
    answer: "Our wedding photography packages start from ₹1,50,000 and vary based on the duration, location, and specific requirements of your celebration. We offer flexible packages including pre-wedding shoots, multiple ceremony coverage, and destination wedding options. Payment terms are convenient: 30% advance to book your date, 40% one month before the wedding, and the remaining 30% upon delivery of your gallery. We accept bank transfers, online payments, and provide detailed invoices for all transactions."
  },
  {
    id: 5,
    question: "What are the delivery timelines?",
    answer: "We understand your excitement to relive those precious moments! Here's our delivery timeline: Sneak peek photos within 48 hours after your wedding, complete edited photo gallery within 4-6 weeks, highlight video within 6-8 weeks, and full ceremony video within 8-10 weeks. For destination weddings or during peak season (October-March), timelines may extend by 1-2 weeks. We keep you updated throughout the process and ensure every image meets our quality standards before delivery."
  },
  {
    id: 6,
    question: "How do you guys work?",
    answer: "Our approach is collaborative, unobtrusive, and story-driven. We begin with a detailed consultation to understand your personalities, preferences, and wedding timeline. On your wedding day, our team arrives early to capture preparation moments and stays until the celebration ends. We blend candid photojournalism with beautiful portraits, ensuring we capture both the big moments and intimate details. Our team is professional, friendly, and works seamlessly with your other vendors. We believe in building relationships, not just taking pictures, which helps everyone feel comfortable and natural in front of the camera."
  }
];

function FAQs() {
  const [activeItem, setActiveItem] = useState(null);

  const toggleItem = (id) => {
    setActiveItem(activeItem === id ? null : id);
  };

  return (
    <section 
      className="px-6 py-20 min-h-screen"
      style={{ backgroundColor: '#F0E9E0' }}
    >
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="text-center mb-20 mt-10">
          <h1 
            className="text-4xl md:text-6xl font-bold mb-6 tracking-[0.15em] leading-tight"
            style={{ 
              color: '#B68D40',
              fontFamily: 'Casftego'
            }}
          >
            FREQUENTLY ASKED
          </h1>
          <h2 
            className="text-3xl md:text-5xl font-bold mb-12 tracking-[0.2em]"
            style={{ 
              color: '#8B5E34',
              fontFamily: 'Casftego'
            }}
          >
            QUESTIONS
          </h2>
          
          <div className="flex items-center justify-center mb-12">
            <div className="w-20 h-0.5" style={{ backgroundColor: '#B68D40' }}></div>
            <div className="w-2 h-2 rounded-full mx-4" style={{ backgroundColor: '#B68D40' }}></div>
            <div className="w-20 h-0.5" style={{ backgroundColor: '#B68D40' }}></div>
          </div>
          
          <p 
            className="text-lg md:text-xl leading-relaxed max-w-4xl mx-auto mb-12 tracking-wide"
            style={{ 
              color: '#3E3E3E',
              fontFamily: 'dehinted-RazerF5-Regular'
            }}
          >
            We understand that choosing the right team to capture your most precious moments is an important decision. 
            Here are the answers to our most commonly asked questions. For any additional inquiries, we're always here to help.
          </p>

          {/* Contact Information */}
          <div className="flex flex-wrap justify-center gap-4 mb-16">
            <a 
              href="mailto:hello@ivoryfilms.in"
              className="flex items-center gap-3 px-6 py-3 border-2 transition-all duration-300 hover:shadow-lg group hover:scale-105"
              style={{ 
                backgroundColor: 'transparent',
                borderColor: '#B68D40',
                color: '#B68D40',
                fontFamily: 'dehinted-RazerF5-Regular'
              }}
            >
              <Mail className="w-4 h-4" />
              <span className="text-sm tracking-wider group-hover:tracking-widest transition-all duration-300">
                hello@ivoryfilms.in
              </span>
            </a>
            
            <a 
              href="tel:+919876543210"
              className="flex items-center gap-3 px-6 py-3 border-2 transition-all duration-300 hover:shadow-lg group hover:scale-105"
              style={{ 
                backgroundColor: 'transparent',
                borderColor: '#B68D40',
                color: '#B68D40',
                fontFamily: 'dehinted-RazerF5-Regular'
              }}
            >
              <Phone className="w-4 h-4" />
              <span className="text-sm tracking-wider group-hover:tracking-widest transition-all duration-300">
                +91 98765 43210
              </span>
            </a>
            
            <div 
              className="flex items-center gap-3 px-6 py-3 border-2"
              style={{ 
                backgroundColor: 'transparent',
                borderColor: '#8B5E34',
                color: '#8B5E34',
                fontFamily: 'dehinted-RazerF5-Regular'
              }}
            >
              <MapPin className="w-4 h-4" />
              <span className="text-sm tracking-wider">Mumbai, India</span>
            </div>
          </div>
        </div>

        {/* FAQ Items - New Design Without White Boxes */}
        <div className="space-y-8 max-w-4xl mx-auto">
          {faqData.map((item, index) => (
            <div 
              key={item.id}
              className="group transition-all duration-500"
            >
              {/* Question */}
              <button
                onClick={() => toggleItem(item.id)}
                className="w-full text-left flex items-start justify-between py-6 border-b-2 transition-all duration-300 group-hover:border-opacity-100"
                style={{ 
                  borderColor: activeItem === item.id ? '#B68D40' : 'rgba(139, 94, 52, 0.3)',
                  borderBottomWidth: activeItem === item.id ? '3px' : '2px'
                }}
              >
                <h3 
                  className="text-xl md:text-2xl font-medium pr-6 leading-tight tracking-wide flex-grow transition-all duration-300"
                  style={{ 
                    color: activeItem === item.id ? '#B68D40' : '#3E3E3E',
                    fontFamily: 'dehinted-RazerF5-Regular'
                  }}
                >
                  {String(index + 1).padStart(2, '0')}. {item.question}
                </h3>
                <div 
                  className="flex-shrink-0 p-2 transition-all duration-300 group-hover:scale-110"
                  style={{ 
                    color: activeItem === item.id ? '#B68D40' : '#8B5E34'
                  }}
                >
                  {activeItem === item.id ? (
                    <ChevronUp className="w-5 h-5" />
                  ) : (
                    <ChevronDown className="w-5 h-5" />
                  )}
                </div>
              </button>

              {/* Answer */}
              <div 
                className={`overflow-hidden transition-all duration-600 ease-in-out ${
                  activeItem === item.id 
                    ? 'max-h-screen opacity-100 mt-6' 
                    : 'max-h-0 opacity-0 mt-0'
                }`}
              >
                <div className="pb-6">
                  <p 
                    className="text-base md:text-lg leading-relaxed tracking-wide pl-8"
                    style={{ 
                      color: '#5A4E3C',
                      fontFamily: 'dehinted-RazerF5-Regular'
                    }}
                  >
                    {item.answer}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Decorative Element */}
        <div className="mt-24 text-center">
          <div className="flex items-center justify-center space-x-4 mb-8">
            <div className="w-16 h-px" style={{ backgroundColor: '#B68D40' }}></div>
            <div className="w-3 h-3 rounded-full border-2" style={{ borderColor: '#B68D40', backgroundColor: 'transparent' }}></div>
            <div className="w-16 h-px" style={{ backgroundColor: '#B68D40' }}></div>
          </div>
          <p 
            className="text-sm tracking-[0.3em] uppercase"
            style={{ 
              color: '#8B5E34',
              fontFamily: 'dehinted-RazerF5-Regular'
            }}
          >
            Capturing Stories • Creating Memories
          </p>
        </div>
      </div>
    </section>
  );
}

export default FAQs;