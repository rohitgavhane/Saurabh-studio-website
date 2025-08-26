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
      className="px-6 py-20 min-h-screen font-roboto tracking-wider "
      style={{ backgroundColor: '#F0E9E0' }}
    >
      <div className="max-w-6xl mx-auto mt-15">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 
            className="text-4xl md:text-5xl font-bold mb-6"
            style={{ color: '#b49e64' }}
          >
            We're here to answer all your questions
          </h1>
          <p 
            className="text-lg md:text-xl leading-relaxed max-w-3xl mx-auto mb-8 text-black"
          >
            We try to answer all your questions here. If you have any further questions about IVORY FILMS you can always contact us at{' '}
            <a 
              href="mailto:hello@ivoryfilms.in"
              className="underline hover:no-underline transition-all duration-300 font-medium"
              style={{ color: '#b49e64' }}
            >
              hello@ivoryfilms.in
            </a>
            . We will respond to your inquiry as soon as possible.
          </p>

          {/* Contact Cards */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            <div 
              className="flex items-center gap-2 px-4 py-2 rounded-lg border"
              style={{ 
                backgroundColor: 'rgba(180, 158, 100, 0.1)',
                borderColor: '#b49e64',
                color: '#b49e64'
              }}
            >
              <Mail className="w-4 h-4" />
              <span className="text-sm font-medium">hello@ivoryfilms.in</span>
            </div>
            
            <div 
              className="flex items-center gap-2 px-4 py-2 rounded-lg border"
              style={{ 
                backgroundColor: 'rgba(180, 158, 100, 0.1)',
                borderColor: '#b49e64',
                color: '#b49e64'
              }}
            >
              <Phone className="w-4 h-4" />
              <span className="text-sm font-medium">+91 98765 43210</span>
            </div>
            
            <div 
              className="flex items-center gap-2 px-4 py-2 rounded-lg border"
              style={{ 
                backgroundColor: 'rgba(180, 158, 100, 0.1)',
                borderColor: '#b49e64',
                color: '#b49e64'
              }}
            >
              <MapPin className="w-4 h-4" />
              <span className="text-sm font-medium">Mumbai, India</span>
            </div>
          </div>
        </div>

        {/* FAQ Items */}
        <div className="space-y-4">
          {faqData.map((item, index) => (
            <div 
              key={item.id}
              className="rounded-xl shadow-sm border transition-all duration-300 hover:shadow-md tracking-wider"
              style={{ 
                backgroundColor: 'white',
                borderColor: activeItem === item.id ? '#b49e64' : '#E5D5C3'
              }}
            >
              {/* Question */}
              <button
                onClick={() => toggleItem(item.id)}
                className="w-full px-6 py-6 text-left flex items-center justify-between hover:bg-opacity-50 transition-all duration-300 rounded-xl"
                style={{ 
                  backgroundColor: activeItem === item.id ? 'rgba(180, 158, 100, 0.05)' : 'transparent'
                }}
              >
                <h3 
                  className="text-lg md:text-xl font-semibold pr-4 leading-tight text-black"
                >
                  {item.question}
                </h3>
                <div 
                  className="flex-shrink-0 p-2 rounded-full transition-all duration-300"
                  style={{ 
                    backgroundColor: activeItem === item.id ? '#b49e64' : 'rgba(180, 158, 100, 0.1)',
                    color: activeItem === item.id ? 'white' : '#b49e64'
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
                className={`overflow-hidden transition-all duration-500 ease-in-out ${
                  activeItem === item.id 
                    ? 'max-h-96 opacity-100' 
                    : 'max-h-0 opacity-0'
                }`}
              >
                <div 
                  className="px-6 pb-6 pt-2"
                  style={{ 
                    backgroundColor: 'rgba(180, 158, 100, 0.02)',
                    borderTop: `1px solid rgba(180, 158, 100, 0.1)`
                  }}
                >
                  <p 
                    className="text-base md:text-lg leading-relaxed text-black"
                  >
                    {item.answer}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Line */}
        <div className="mt-16">
          <div 
            className="w-full h-0.5 mx-auto"
            style={{ backgroundColor: '#b49e64' }}
          ></div>
        </div>
      </div>
    </section>
  );
}

export default FAQs;