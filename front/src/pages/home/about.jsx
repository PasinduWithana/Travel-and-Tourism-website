import React from 'react';
import Header from '../../components/header';
import { Users, Globe, Shield, Star, Award, Heart, MapPin, Phone, Mail, Clock } from 'lucide-react';

export default function About() {
  const teamMembers = [
    {
      name: 'Aravinda Silva',
      role: 'Founder & CEO',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop',
      description: '15+ years in tourism industry'
    },
    {
      name: 'Priya Fernando',
      role: 'Head of Operations',
      image: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=300&h=300&fit=crop',
      description: 'Expert in customer experience'
    },
    {
      name: 'Rajith Perera',
      role: 'Travel Specialist',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=300&fit=crop',
      description: 'Local guide with 10+ years'
    }
  ];

  const stats = [
    { number: '5000+', label: 'Happy Travelers', icon: Users },
    { number: '50+', label: 'Destinations', icon: Globe },
    { number: '100+', label: 'Partner Hotels', icon: Star },
    { number: '24/7', label: 'Support', icon: Shield }
  ];

  const values = [
    {
      icon: Heart,
      title: 'Passion for Travel',
      description: 'We love what we do and it shows in every interaction with our travelers.'
    },
    {
      icon: Shield,
      title: 'Trust & Reliability',
      description: 'Your safety and satisfaction are our top priorities.'
    },
    {
      icon: Globe,
      title: 'Local Expertise',
      description: 'Deep knowledge of Sri Lanka\'s culture, history, and hidden gems.'
    },
    {
      icon: Award,
      title: 'Excellence',
      description: 'Committed to delivering exceptional travel experiences.'
    }
  ];

  return (
    <>
      {/* Hero Section */}
      <div className="relative min-h-[60vh] md:min-h-[70vh] bg-gradient-to-br from-blue-900 via-blue-800 to-cyan-700 overflow-hidden">
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="relative z-10 flex items-center justify-center min-h-[60vh] md:min-h-[70vh]">
          <div className="text-center text-white px-4">
            <h1 className="text-4xl md:text-7xl font-bold mb-6">About Tour Lanka</h1>
            <p className="text-lg md:text-2xl text-blue-100 max-w-3xl mx-auto mb-8">
              Your trusted partner in discovering the wonders of Sri Lanka
            </p>
            <div className="flex justify-center">
              <div className="bg-white/20 backdrop-blur-sm px-6 py-3 rounded-full">
                <span className="text-white font-semibold">Established 2018</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Our Story Section */}
      <div className="py-16 md:py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">Our Story</h2>
              <p className="text-base md:text-lg text-gray-600 mb-6">
                Founded in 2018, Tour Lanka was born from a simple yet powerful vision: to share the beauty and wonder of Sri Lanka with travelers from around the world. What started as a small local travel agency has grown into one of Sri Lanka's most trusted travel platforms.
              </p>
              <p className="text-base md:text-lg text-gray-600 mb-6">
                Our journey began when our founder, Aravinda Silva, realized that many travelers were missing out on the authentic Sri Lankan experience. We set out to change that by creating a platform that connects travelers with the best local experiences, accommodations, and guides.
              </p>
              <p className="text-base md:text-lg text-gray-600">
                Today, we're proud to have helped thousands of travelers create unforgettable memories in Sri Lanka, from the pristine beaches of the south to the misty mountains of the central highlands.
              </p>
            </div>
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&h=400&fit=crop" 
                alt="Sri Lanka Landscape" 
                className="rounded-2xl shadow-2xl w-full h-auto"
              />
              <div className="absolute -bottom-6 -left-6 bg-blue-600 text-white p-4 rounded-xl">
                <p className="font-bold text-lg">5+ Years</p>
                <p className="text-sm">of Excellence</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="py-16 md:py-20 bg-gradient-to-r from-blue-600 to-cyan-600">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-white text-center mb-12 md:mb-16">Our Impact</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="bg-white/20 backdrop-blur-sm w-16 h-16 md:w-20 md:h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <stat.icon className="text-white" size={28} />
                </div>
                <div className="text-white">
                  <div className="text-2xl md:text-4xl font-bold mb-1 md:mb-2">{stat.number}</div>
                  <div className="text-blue-100 text-sm md:text-base">{stat.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Our Values Section */}
      <div className="py-16 md:py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 text-center mb-12 md:mb-16">Our Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {values.map((value, index) => (
              <div key={index} className="bg-white rounded-2xl p-6 md:p-8 shadow-lg hover:shadow-xl transition-all duration-300 text-center">
                <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mb-6 mx-auto">
                  <value.icon className="text-blue-600" size={28} />
                </div>
                <h3 className="text-lg md:text-xl font-bold text-gray-800 mb-4">{value.title}</h3>
                <p className="text-gray-600 text-sm md:text-base">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Team Section */}
      <div className="py-16 md:py-20 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 text-center mb-12 md:mb-16">Meet Our Team</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {teamMembers.map((member, index) => (
              <div key={index} className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden border">
                <img 
                  src={member.image} 
                  alt={member.name} 
                  className="w-full h-56 md:h-64 object-cover"
                />
                <div className="p-6">
                  <h3 className="text-lg md:text-xl font-bold text-gray-800 mb-2">{member.name}</h3>
                  <p className="text-blue-600 font-semibold mb-2">{member.role}</p>
                  <p className="text-gray-600 text-sm md:text-base">{member.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Mission & Vision Section */}
      <div className="py-16 md:py-20 bg-gradient-to-br from-gray-900 to-blue-900">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 md:p-8 border border-white/20">
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-4 md:mb-6">Our Mission</h3>
              <p className="text-blue-100 text-base md:text-lg leading-relaxed">
                To provide exceptional travel experiences that connect visitors with the authentic beauty, culture, and people of Sri Lanka. We strive to make every journey meaningful, memorable, and sustainable.
              </p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 md:p-8 border border-white/20">
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-4 md:mb-6">Our Vision</h3>
              <p className="text-blue-100 text-base md:text-lg leading-relaxed">
                To be the leading travel platform for Sri Lanka, inspiring travelers to explore, connect, and create lifelong memories while supporting local communities and promoting sustainable tourism practices.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Why Choose Us Section */}
      <div className="py-16 md:py-20 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 text-center mb-12 md:mb-16">Why Choose Tour Lanka?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            <div className="text-center p-6">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mb-6 mx-auto">
                <Users className="text-blue-600" size={32} />
              </div>
              <h3 className="text-lg md:text-xl font-bold text-gray-800 mb-4">Expert Local Knowledge</h3>
              <p className="text-gray-600 text-sm md:text-base">Our team of local experts knows every corner of Sri Lanka and can provide insider tips and hidden gems.</p>
            </div>
            <div className="text-center p-6">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mb-6 mx-auto">
                <Shield className="text-green-600" size={32} />
              </div>
              <h3 className="text-lg md:text-xl font-bold text-gray-800 mb-4">Safe & Secure</h3>
              <p className="text-gray-600 text-sm md:text-base">Your safety is our priority. All our partners are vetted and insured for your peace of mind.</p>
            </div>
            <div className="text-center p-6">
              <div className="bg-orange-100 w-16 h-16 rounded-full flex items-center justify-center mb-6 mx-auto">
                <Star className="text-orange-600" size={32} />
              </div>
              <h3 className="text-lg md:text-xl font-bold text-gray-800 mb-4">Best Price Guarantee</h3>
              <p className="text-gray-600 text-sm md:text-base">We offer competitive prices and price match guarantee to ensure you get the best value.</p>
            </div>
            <div className="text-center p-6">
              <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mb-6 mx-auto">
                <Clock className="text-purple-600" size={32} />
              </div>
              <h3 className="text-lg md:text-xl font-bold text-gray-800 mb-4">24/7 Support</h3>
              <p className="text-gray-600 text-sm md:text-base">Round-the-clock customer support to assist you before, during, and after your trip.</p>
            </div>
            <div className="text-center p-6">
              <div className="bg-cyan-100 w-16 h-16 rounded-full flex items-center justify-center mb-6 mx-auto">
                <Globe className="text-cyan-600" size={32} />
              </div>
              <h3 className="text-lg md:text-xl font-bold text-gray-800 mb-4">Sustainable Tourism</h3>
              <p className="text-gray-600 text-sm md:text-base">We promote responsible travel that benefits local communities and preserves our environment.</p>
            </div>
            <div className="text-center p-6">
              <div className="bg-red-100 w-16 h-16 rounded-full flex items-center justify-center mb-6 mx-auto">
                <Heart className="text-red-600" size={32} />
              </div>
              <h3 className="text-lg md:text-xl font-bold text-gray-800 mb-4">Personalized Service</h3>
              <p className="text-gray-600 text-sm md:text-base">Every trip is customized to your preferences, ensuring a truly personal experience.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Contact CTA Section */}
      <div className="py-16 md:py-20 bg-gradient-to-r from-blue-600 to-cyan-600">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Ready to Start Your Journey?</h2>
          <p className="text-lg md:text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Let us help you create the perfect Sri Lankan adventure. Our travel experts are here to assist you every step of the way.
          </p>
          <div className="flex flex-col md:flex-row justify-center gap-4">
            <button className="bg-white text-blue-600 font-bold py-3 md:py-4 px-8 rounded-xl hover:bg-gray-100 transition-colors">
              Contact Us
            </button>
            <button className="border-2 border-white text-white font-bold py-3 md:py-4 px-8 rounded-xl hover:bg-white hover:text-blue-600 transition-colors">
              Browse Tours
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
