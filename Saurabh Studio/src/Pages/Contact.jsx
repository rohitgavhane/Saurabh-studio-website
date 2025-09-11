import React, { useState } from "react";
import { Mail, Phone, Calendar, User, MapPin, Home, Clock, Send, CheckCircle, AlertCircle } from "lucide-react";
import { motion } from "framer-motion";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    venue: '',
    location: '',
    date: '',
    days: ''
  });
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null); // 'success', 'error', or null

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      const API_BASE_URL = import.meta.env.VITE_API_URL || 'https://saurabhstudiosite.onrender.com';
      
      const response = await fetch(`${API_BASE_URL}/api/contact`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const result = await response.json();

      if (response.ok) {
        setSubmitStatus('success');
        setFormData({
          name: '',
          email: '',
          phone: '',
          venue: '',
          location: '',
          date: '',
          days: ''
        });
      } else {
        throw new Error(result.message || 'Failed to send message');
      }
    } catch (error) {
      console.error('Error submitting form:', error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section 
      className="max-w-8xl mx-auto py-30 px-100"
      style={{ backgroundColor: '#F0E9E0' }} // Apply theme background
    >
      <div className="text-center">
        <h2 className="text-4xl lg:text-5xl font-bold mb-4 tracking-wider" style={{ color: '#5A4E3C' }}>
          Contact Us
        </h2>
        <p className="text-base lg:text-lg mb-4 leading-relaxed paragraph-font" style={{ color: '#5A4E3C' }}>
          Please complete the form below and provide as many details as possible to help us create an accurate estimate.
          We aim to respond within 48 hours. If you do not hear from us or if it is an urgent inquiry, please call us.
        </p>
        <p className="text-sm lg:text-base mb-2 paragraph-font" style={{ color: '#5A4E3C' }}>
          Please review our FAQ section to find answers to some frequently asked questions.
        </p>
        <p className="text-lg font-medium mt-4 paragraph-font" style={{ color: '#5A4E3C' }}>hello@saurabhstudio.in</p>
        <p className="text-lg font-medium paragraph-font" style={{ color: '#5A4E3C' }}>+91 7768922151</p>
        <p className="text-lg font-medium mb-10 paragraph-font" style={{ color: '#5A4E3C' }}>Amalner</p>
      </div>

      {/* Status Messages */}
      {submitStatus === 'success' && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 p-4 bg-green-50 border border-green-200 rounded-lg flex items-center justify-center text-green-800"
        >
          <CheckCircle className="w-5 h-5 mr-2" />
          <span className="text-sm lg:text-base">Thank you! Your message has been sent successfully. We'll get back to you within 48 hours.</span>
        </motion.div>
      )}

      {submitStatus === 'error' && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 p-4 bg-red-50 border border-red-200 rounded-lg flex items-center justify-center text-red-800"
        >
          <AlertCircle className="w-5 h-5 mr-2" />
          <span className="text-sm lg:text-base">Sorry, there was an error sending your message. Please try again or call us directly.</span>
        </motion.div>
      )}

      <form onSubmit={handleSubmit} className="space-y-8 text-left max-w-2xl mx-auto">
        {/* Form Inputs */}
        <div className="flex items-center border-b border-gray-400 pb-2">
          <User className="w-6 h-6 mr-3" style={{ color: '#B68D40' }} />
          <input 
            type="text" 
            name="name"
            placeholder="Name" 
            value={formData.name}
            onChange={handleInputChange}
            required
            className="w-full outline-none bg-transparent text-lg lg:text-xl placeholder-gray-500 paragraph-font" 
            style={{ color: '#3E3E3E' }}
          />
        </div>

        <div className="flex items-center border-b border-gray-400 pb-2">
          <Mail className="w-6 h-6 mr-3" style={{ color: '#B68D40' }} />
          <input 
            type="email" 
            name="email"
            placeholder="Email" 
            value={formData.email}
            onChange={handleInputChange}
            required
            className="w-full outline-none bg-transparent text-lg lg:text-xl placeholder-gray-500 paragraph-font" 
            style={{ color: '#3E3E3E' }}
          />
        </div>

        <div className="flex items-center border-b border-gray-400 pb-2">
          <Phone className="w-6 h-6 mr-3" style={{ color: '#B68D40' }} />
          <input 
            type="tel" 
            name="phone"
            placeholder="Contact No" 
            value={formData.phone}
            onChange={handleInputChange}
            required
            className="w-full outline-none bg-transparent text-lg lg:text-xl placeholder-gray-500 paragraph-font" 
            style={{ color: '#3E3E3E' }}
          />
        </div>

        <div className="flex items-center border-b border-gray-400 pb-2">
          <Home className="w-6 h-6 mr-3" style={{ color: '#B68D40' }} />
          <input 
            type="text" 
            name="venue"
            placeholder="Tell us about your wedding venue or event" 
            value={formData.venue}
            onChange={handleInputChange}
            className="w-full outline-none bg-transparent text-lg lg:text-xl placeholder-gray-500 paragraph-font" 
            style={{ color: '#3E3E3E' }}
          />
        </div>

        <div className="flex items-center border-b border-gray-400 pb-2">
          <MapPin className="w-6 h-6 mr-3" style={{ color: '#B68D40' }} />
          <input 
            type="text" 
            name="location"
            placeholder="Wedding Location" 
            value={formData.location}
            onChange={handleInputChange}
            required
            className="w-full outline-none bg-transparent text-lg lg:text-xl placeholder-gray-500 paragraph-font" 
            style={{ color: '#3E3E3E' }}
          />
        </div>

        <div className="flex items-center border-b border-gray-400 pb-2">
          <Calendar className="w-6 h-6 mr-3" style={{ color: '#B68D40' }} />
          <input 
            type="date" 
            name="date"
            placeholder="Wedding Date" 
            value={formData.date}
            onChange={handleInputChange}
            required
            className="w-full outline-none bg-transparent text-lg lg:text-xl placeholder-gray-500 paragraph-font" 
            style={{ color: '#3E3E3E' }}
          />
        </div>

        <div className="flex items-center border-b border-gray-400 pb-2">
          <Clock className="w-6 h-6 mr-3" style={{ color: '#B68D40' }} />
          <input 
            type="number" 
            name="days"
            placeholder="Number of Days" 
            value={formData.days}
            onChange={handleInputChange}
            min="1"
            className="w-full outline-none bg-transparent text-lg lg:text-xl placeholder-gray-500 paragraph-font" 
            style={{ color: '#3E3E3E' }}
          />
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="mt-6 bg-[#B68D40] text-white px-6 py-4 rounded-xl text-m font-bold hover:bg-[#8B5E34] transition w-[30%] flex items-center justify-center mx-auto disabled:opacity-50 disabled:cursor-not-allowed paragraph-font tracking-wide"
        >
          {isSubmitting ? (
            <>
              <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent mr-2"></div>
              Sending...
            </>
          ) : (
            <>
              <Send className="w-5 h-5 mr-2" />
              Submit
            </>
          )}
        </button>
      </form>
    </section>
  );
};

export default Contact;