import React, { useState } from 'react';
import { MapPin, Phone, Mail, MessageSquare, Send, Clock, Plane, Globe, Users, Shield } from 'lucide-react';
import axios from 'axios';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });

  const [status, setStatus] = useState({
    type: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ type: 'loading', message: 'Sending your message...' });

    try {
      const response = await axios.post('http://localhost:3002/api/inquiries', formData);
      
      setStatus({
        type: 'success',
        message: 'Thank you! Your message has been sent successfully. We\'ll get back to you soon!'
      });
      
      // Reset form after submission
      setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
      
      // Clear success message after 5 seconds
      setTimeout(() => {
        setStatus({ type: '', message: '' });
      }, 5000);

    } catch (error) {
      console.error('Error:', error.response?.data || error.message);
      setStatus({
        type: 'error',
        message: error.response?.data?.message || 'Sorry, there was an error sending your message. Please try again.'
      });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-cyan-50" style={{
      backgroundImage: "url('/wheel2.jpg')",
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      backgroundRepeat: 'no-repeat',
    }}>
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-900/80 to-cyan-800/80 backdrop-blur-sm py-16 md:py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 md:mb-6">Let's Plan Your Adventure</h1>
          <p className="text-lg md:text-2xl text-blue-100 max-w-3xl mx-auto">
            Ready to explore Sri Lanka? Our travel experts are here to help you create the perfect journey.
          </p>
        </div>
      </div>

      <div className="container mx-auto max-w-7xl px-4 py-12 md:py-16">
        {/* Contact Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 mb-12 md:mb-16">
          <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 md:p-8 shadow-xl hover:shadow-2xl transition-all duration-300 border border-white/20">
            <div className="bg-gradient-to-r from-blue-500 to-cyan-500 w-14 h-14 md:w-16 md:h-16 rounded-2xl flex items-center justify-center mb-6 mx-auto">
              <Phone className="text-white" size={24} />
            </div>
            <h3 className="text-lg md:text-xl font-bold text-center mb-2 md:mb-4 text-gray-800">Call Us</h3>
            <p className="text-gray-600 text-center mb-2 md:mb-4 text-sm md:text-base">Speak directly with our travel experts</p>
            <p className="text-blue-600 font-semibold text-center">+94 11 234 5678</p>
          </div>

          <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 md:p-8 shadow-xl hover:shadow-2xl transition-all duration-300 border border-white/20">
            <div className="bg-gradient-to-r from-green-500 to-emerald-500 w-14 h-14 md:w-16 md:h-16 rounded-2xl flex items-center justify-center mb-6 mx-auto">
              <Mail className="text-white" size={24} />
            </div>
            <h3 className="text-lg md:text-xl font-bold text-center mb-2 md:mb-4 text-gray-800">Email Us</h3>
            <p className="text-gray-600 text-center mb-2 md:mb-4 text-sm md:text-base">Send us your travel inquiries</p>
            <p className="text-green-600 font-semibold text-center">info@tourlanka.lk</p>
          </div>

          <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 md:p-8 shadow-xl hover:shadow-2xl transition-all duration-300 border border-white/20">
            <div className="bg-gradient-to-r from-orange-500 to-red-500 w-14 h-14 md:w-16 md:h-16 rounded-2xl flex items-center justify-center mb-6 mx-auto">
              <MapPin className="text-white" size={24} />
            </div>
            <h3 className="text-lg md:text-xl font-bold text-center mb-2 md:mb-4 text-gray-800">Visit Us</h3>
            <p className="text-gray-600 text-center mb-2 md:mb-4 text-sm md:text-base">Drop by our office in Colombo</p>
            <p className="text-orange-600 font-semibold text-center">No 123, Galle Road, Colombo 03</p>
          </div>
        </div>

        {/* Main Contact Form */}
        <div className="bg-white/95 backdrop-blur-sm rounded-3xl shadow-2xl overflow-hidden border border-white/30">
          <div className="grid grid-cols-1 lg:grid-cols-2">
            {/* Contact Information */}
            <div className="bg-gradient-to-br from-blue-600 via-blue-700 to-cyan-600 p-8 lg:p-12 text-white relative overflow-hidden">
              <div className="absolute inset-0 bg-black/10"></div>
              <div className="relative z-10">
                <h2 className="text-2xl md:text-3xl font-bold mb-6 md:mb-8">Get In Touch</h2>
                
                <div className="space-y-6 md:space-y-8 mb-8 md:mb-12">
                  <div className="flex items-start group">
                    <div className="bg-white/20 backdrop-blur-sm p-3 md:p-4 rounded-2xl mr-4 group-hover:bg-white/30 transition-all">
                      <MapPin size={22} />
                    </div>
                    <div>
                      <h3 className="font-bold text-base md:text-lg mb-1 md:mb-2">Our Office</h3>
                      <p className="text-blue-100 text-sm md:text-base">No 123, Galle Road<br />Colombo 03, Sri Lanka</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start group">
                    <div className="bg-white/20 backdrop-blur-sm p-3 md:p-4 rounded-2xl mr-4 group-hover:bg-white/30 transition-all">
                      <Phone size={22} />
                    </div>
                    <div>
                      <h3 className="font-bold text-base md:text-lg mb-1 md:mb-2">Phone</h3>
                      <p className="text-blue-100 text-sm md:text-base">+94 11 234 5678</p>
                      <p className="text-blue-100 text-xs md:text-sm">24/7 Travel Support</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start group">
                    <div className="bg-white/20 backdrop-blur-sm p-3 md:p-4 rounded-2xl mr-4 group-hover:bg-white/30 transition-all">
                      <Mail size={22} />
                    </div>
                    <div>
                      <h3 className="font-bold text-base md:text-lg mb-1 md:mb-2">Email</h3>
                      <p className="text-blue-100 text-sm md:text-base">info@tourlanka.lk</p>
                      <p className="text-blue-100 text-xs md:text-sm">support@tourlanka.lk</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start group">
                    <div className="bg-white/20 backdrop-blur-sm p-3 md:p-4 rounded-2xl mr-4 group-hover:bg-white/30 transition-all">
                      <Clock size={22} />
                    </div>
                    <div>
                      <h3 className="font-bold text-base md:text-lg mb-1 md:mb-2">Business Hours</h3>
                      <p className="text-blue-100 text-sm md:text-base">Monday - Friday: 8AM - 8PM</p>
                      <p className="text-blue-100 text-sm md:text-base">Weekend: 9AM - 6PM</p>
                    </div>
                  </div>
                </div>
                
                <div className="pt-6 md:pt-8 border-t border-white/20">
                  <h3 className="font-bold text-base md:text-lg mb-3 md:mb-4">Why Choose Tour Lanka?</h3>
                  <div className="space-y-2 md:space-y-3">
                    <div className="flex items-center">
                      <Shield className="w-4 h-4 md:w-5 md:h-5 mr-3 text-green-300" />
                      <span className="text-blue-100 text-sm md:text-base">Licensed Travel Agent</span>
                    </div>
                    <div className="flex items-center">
                      <Users className="w-4 h-4 md:w-5 md:h-5 mr-3 text-green-300" />
                      <span className="text-blue-100 text-sm md:text-base">Expert Local Guides</span>
                    </div>
                    <div className="flex items-center">
                      <Globe className="w-4 h-4 md:w-5 md:h-5 mr-3 text-green-300" />
                      <span className="text-blue-100 text-sm md:text-base">24/7 Travel Support</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Contact Form */}
            <div className="p-6 md:p-8 lg:p-12">
              <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-6 md:mb-8">Send Us a Message</h2>
              
              {status.message && (
                <div className={`mb-6 p-4 rounded-xl ${
                  status.type === 'success' ? 'bg-green-100 text-green-700 border border-green-200' :
                  status.type === 'error' ? 'bg-red-100 text-red-700 border border-red-200' :
                  'bg-blue-100 text-blue-700 border border-blue-200'
                }`}>
                  {status.message}
                </div>
              )}
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-2">Full Name</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all bg-white/80 backdrop-blur-sm"
                      placeholder="John Doe"
                      required
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">Email Address</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all bg-white/80 backdrop-blur-sm"
                      placeholder="john@example.com"
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="phone" className="block text-sm font-semibold text-gray-700 mb-2">Phone Number</label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all bg-white/80 backdrop-blur-sm"
                      placeholder="+94 71 234 5678"
                      required
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="subject" className="block text-sm font-semibold text-gray-700 mb-2">Subject</label>
                    <select
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all bg-white/80 backdrop-blur-sm"
                      required
                    >
                      <option value="">Select a topic</option>
                      <option value="Tour Booking">Tour Booking</option>
                      <option value="Hotel Reservation">Hotel Reservation</option>
                      <option value="Transportation">Transportation</option>
                      <option value="Custom Itinerary">Custom Itinerary</option>
                      <option value="General Inquiry">General Inquiry</option>
                      <option value="Support">Support</option>
                    </select>
                  </div>
                </div>
                
                <div>
                  <label htmlFor="message" className="block text-sm font-semibold text-gray-700 mb-2">Message</label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows="5"
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all bg-white/80 backdrop-blur-sm"
                    placeholder="Tell us about your travel plans, preferred destinations, or any questions you have about Sri Lanka..."
                    required
                  />
                </div>
                
                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white font-bold py-3 md:py-4 px-8 rounded-xl transition-all duration-300 flex items-center justify-center shadow-lg hover:shadow-xl transform hover:-translate-y-1"
                >
                  <Send size={20} className="mr-2" />
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
        
        {/* FAQ Section */}
        <div className="mt-12 md:mt-20">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-800 mb-8 md:mb-12">Frequently Asked Questions</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 md:p-8 shadow-xl hover:shadow-2xl transition-all duration-300 border border-white/20">
              <h3 className="font-bold text-lg md:text-xl text-gray-800 mb-3 md:mb-4">How do I book a tour?</h3>
              <p className="text-gray-600 text-sm md:text-base">You can book tours through our website, by calling us directly, or by sending us an inquiry. Our travel experts will help you customize your perfect itinerary.</p>
            </div>
            
            <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 md:p-8 shadow-xl hover:shadow-2xl transition-all duration-300 border border-white/20">
              <h3 className="font-bold text-lg md:text-xl text-gray-800 mb-3 md:mb-4">What payment methods do you accept?</h3>
              <p className="text-gray-600 text-sm md:text-base">We accept all major credit cards, bank transfers, and digital payments. We also offer flexible payment plans for longer tours.</p>
            </div>
            
            <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 md:p-8 shadow-xl hover:shadow-2xl transition-all duration-300 border border-white/20">
              <h3 className="font-bold text-lg md:text-xl text-gray-800 mb-3 md:mb-4">Can you arrange airport transfers?</h3>
              <p className="text-gray-600 text-sm md:text-base">Yes! We provide airport pickup and drop-off services. Just let us know your flight details and we'll arrange comfortable transportation.</p>
            </div>
            
            <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 md:p-8 shadow-xl hover:shadow-2xl transition-all duration-300 border border-white/20">
              <h3 className="font-bold text-lg md:text-xl text-gray-800 mb-3 md:mb-4">Do you offer custom itineraries?</h3>
              <p className="text-gray-600 text-sm md:text-base">Absolutely! We specialize in creating personalized travel experiences. Tell us your interests and we'll design the perfect trip for you.</p>
            </div>
          </div>
        </div>
      </div>
      
      {/* Map Section */}
      <div className="mt-12 md:mt-20 container mx-auto px-4">
        <div className="bg-white/95 backdrop-blur-sm rounded-3xl shadow-2xl overflow-hidden border border-white/30">
          <div className="p-6 md:p-8">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-6 md:mb-8 text-center">Find Our Office</h2>
            <div className="w-full h-72 md:h-96 bg-gradient-to-br from-blue-100 to-cyan-100 rounded-2xl overflow-hidden">
              <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-blue-50 to-cyan-50">
                <div className="text-center">
                  <MapPin size={56} className="mx-auto text-blue-500 mb-4" />
                  <h3 className="text-xl md:text-2xl font-bold text-gray-800 mb-2">Tour Lanka Office</h3>
                  <p className="text-gray-600 mb-4">No 123, Galle Road, Colombo 03, Sri Lanka</p>
                  <div className="flex justify-center space-x-4">
                    <div className="bg-blue-100 px-4 py-2 rounded-lg">
                      <p className="text-sm text-blue-700 font-semibold">Open: 8AM - 8PM</p>
                    </div>
                    <div className="bg-green-100 px-4 py-2 rounded-lg">
                      <p className="text-sm text-green-700 font-semibold">24/7 Support</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}