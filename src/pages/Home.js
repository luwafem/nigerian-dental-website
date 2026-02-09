import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import SEOHead from '../components/SEOHead';
import ServiceCard from '../components/ServiceCard';
import BookingModal from '../components/BookingModal';
import { websiteData } from '../config/websiteData';
import { 
  Star, 
  Award, 
  Shield, 
  Users, 
  Clock, 
  MapPin, 
  Phone, 
  ChevronRight,
  CheckCircle,
  Calendar,
  MessageCircle
} from 'lucide-react';

const Home = () => {
  const [showBookingModal, setShowBookingModal] = useState(false);
  
  // Get featured services
  const featuredServices = websiteData.services.filter(service => service.featured);
  
  // Get testimonials
  const testimonials = websiteData.testimonials;

  return (
    <>
      <SEOHead />
      
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        {/* Background with gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary-600 via-primary-700 to-primary-800"></div>
        
        {/* Animated background elements */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-64 h-64 bg-white rounded-full -translate-x-32 -translate-y-32"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full translate-x-48 translate-y-48"></div>
          <div className="absolute top-1/2 left-1/2 w-80 h-80 bg-white rounded-full -translate-x-1/2 -translate-y-1/2"></div>
        </div>
        
        <div className="relative container mx-auto px-4 py-20 md:py-32">
          <div className="max-w-3xl">
            {/* Badge */}
            <div className="inline-flex items-center bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 mb-6">
              <Shield size={16} className="mr-2" />
              <span className="text-sm">Lagos' Trusted Dental Clinic Since 2010</span>
            </div>
            
            {/* Main Heading */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
              Experience Premium <span className="text-secondary-300">Dental Care</span> in Lagos
            </h1>
            
            {/* Tagline */}
            <p className="text-xl md:text-2xl text-white/90 mb-8">
              {websiteData.company.tagline} - Where your smile gets the royal treatment it deserves.
            </p>
            
            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4 mb-12">
              <button 
                onClick={() => setShowBookingModal(true)}
                className="bg-white text-primary-700 px-8 py-4 rounded-full font-semibold hover:bg-gray-100 transition-all duration-300 hover:scale-105 flex items-center group"
              >
                <Calendar size={20} className="mr-2" />
                Book Appointment
                <ChevronRight size={20} className="ml-2 group-hover:translate-x-1 transition-transform" />
              </button>
              
              <a 
                href={`tel:${websiteData.company.phone}`}
                className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-full font-semibold hover:bg-white/10 transition-all duration-300 flex items-center group"
              >
                <Phone size={20} className="mr-2" />
                Call Now
              </a>
              
              <a 
                href={`https://wa.me/${websiteData.company.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-green-500 text-white px-8 py-4 rounded-full font-semibold hover:bg-green-600 transition-all duration-300 flex items-center group"
              >
                <MessageCircle size={20} className="mr-2" />
                WhatsApp
              </a>
            </div>
            
            {/* Quick Info */}
            <div className="flex flex-wrap gap-6 pt-8 border-t border-white/20">
              <div className="flex items-center">
                <Clock size={20} className="mr-3 text-white/80" />
                <div>
                  <div className="text-sm text-white/80">Open Today</div>
                  <div className="font-semibold text-white">8:00 AM - 6:00 PM</div>
                </div>
              </div>
              
              <div className="flex items-center">
                <MapPin size={20} className="mr-3 text-white/80" />
                <div>
                  <div className="text-sm text-white/80">Our Location</div>
                  <div className="font-semibold text-white">Victoria Island, Lagos</div>
                </div>
              </div>
              
              <div className="flex items-center">
                <Star size={20} className="mr-3 text-white/80" />
                <div>
                  <div className="text-sm text-white/80">Rating</div>
                  <div className="font-semibold text-white">4.9/5 (250+ Reviews)</div>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Hero Image (optional) */}
        <div className="absolute right-0 bottom-0 w-1/3 h-full hidden lg:block">
          <div className="relative h-full">
            {/* Placeholder for hero image */}
            <div className="absolute inset-0 bg-gradient-to-l from-primary-600/50 to-transparent"></div>
          </div>
        </div>
      </section>

      {/* Quick Stats */}
      <section className="bg-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div className="p-6">
              <div className="text-3xl md:text-4xl font-bold text-primary-600 mb-2">15+</div>
              <div className="text-gray-600">Years Experience</div>
            </div>
            <div className="p-6">
              <div className="text-3xl md:text-4xl font-bold text-primary-600 mb-2">10,000+</div>
              <div className="text-gray-600">Patients Treated</div>
            </div>
            <div className="p-6">
              <div className="text-3xl md:text-4xl font-bold text-primary-600 mb-2">98%</div>
              <div className="text-gray-600">Patient Satisfaction</div>
            </div>
            <div className="p-6">
              <div className="text-3xl md:text-4xl font-bold text-primary-600 mb-2">24/7</div>
              <div className="text-gray-600">Emergency Service</div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              Why Choose SmileCraft Dental?
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              We combine expertise, technology, and compassionate care for your dental health
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {websiteData.features.map((feature, index) => (
              <div key={index} className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow card-hover">
                <div className="text-4xl mb-6">{feature.icon}</div>
                <h3 className="text-xl font-semibold mb-4">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section id="services" className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">Our Dental Services</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Comprehensive dental solutions for you and your family
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredServices.map(service => (
              <ServiceCard key={service.id} service={service} featured />
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Link 
              to="/services" 
              className="inline-flex items-center bg-primary-500 text-white px-8 py-4 rounded-full font-semibold hover:bg-primary-600 transition-colors group"
            >
              View All Services
              <ChevronRight size={20} className="ml-2 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <div className="inline-flex items-center bg-primary-100 text-primary-700 rounded-full px-4 py-2 mb-4">
              <Star size={16} className="mr-2 fill-current" />
              <span className="font-semibold">Rated 4.9/5 by Our Patients</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">What Our Patients Say</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Don't just take our word for it - hear from our satisfied patients
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {testimonials.map(testimonial => (
              <div key={testimonial.id} className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300">
                <div className="flex mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star 
                      key={i} 
                      size={16} 
                      className={`mr-1 ${i < testimonial.rating ? 'text-yellow-400 fill-current' : 'text-gray-300'}`}
                    />
                  ))}
                </div>
                <p className="text-gray-600 mb-6 italic">"{testimonial.content}"</p>
                <div className="border-t pt-4">
                  <h4 className="font-semibold text-gray-800">{testimonial.name}</h4>
                  <div className="flex justify-between items-center mt-2">
                    <span className="text-sm text-primary-600">{testimonial.service}</span>
                    <span className="text-xs text-gray-500">{testimonial.date}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <button 
              onClick={() => setShowBookingModal(true)}
              className="bg-primary-500 text-white px-8 py-4 rounded-full font-semibold hover:bg-primary-600 transition-colors"
            >
              Join Our Happy Patients
            </button>
          </div>
        </div>
      </section>

      {/* Emergency Banner */}
      <section id="emergency" className="py-12 bg-gradient-to-r from-red-600 to-red-700 text-white">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="mb-6 md:mb-0 md:mr-8">
              <h3 className="text-2xl md:text-3xl font-bold mb-2">Dental Emergency?</h3>
              <p className="opacity-90">We provide immediate care for dental emergencies 24/7</p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4">
              <a 
                href={`tel:${websiteData.company.emergencyPhone}`}
                className="bg-white text-red-600 px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition-colors text-center flex items-center justify-center"
              >
                <Phone size={20} className="mr-2" />
                Emergency Hotline
              </a>
              <a 
                href={`https://wa.me/${websiteData.company.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-green-500 text-white px-8 py-3 rounded-full font-semibold hover:bg-green-600 transition-colors text-center flex items-center justify-center"
              >
                <MessageCircle size={20} className="mr-2" />
                WhatsApp Emergency
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Get answers to common questions about our dental services
            </p>
          </div>
          
          <div className="max-w-3xl mx-auto">
            <div className="space-y-6">
              {websiteData.faq.slice(0, 6).map((item, index) => (
                <div key={index} className="bg-gray-50 rounded-xl p-6 hover:shadow-md transition-shadow">
                  <h3 className="text-lg font-semibold text-gray-800 mb-3 flex items-center">
                    <CheckCircle size={20} className="mr-3 text-primary-600 flex-shrink-0" />
                    {item.question}
                  </h3>
                  <p className="text-gray-600 ml-9">{item.answer}</p>
                </div>
              ))}
            </div>
            
            <div className="text-center mt-12">
              <button 
                onClick={() => setShowBookingModal(true)}
                className="bg-primary-500 text-white px-8 py-4 rounded-full font-semibold hover:bg-primary-600 transition-colors"
              >
                Still have questions? Book a consultation
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-gray-900 to-gray-800 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Transform Your Smile?</h2>
          <p className="text-xl opacity-90 mb-8 max-w-2xl mx-auto">
            Book your consultation today and take the first step towards perfect dental health.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <button 
              onClick={() => setShowBookingModal(true)}
              className="bg-white text-gray-900 px-8 py-4 rounded-full font-semibold hover:bg-gray-100 transition-all duration-300 hover:scale-105"
            >
              Book Appointment Online
            </button>
            <a 
              href={`tel:${websiteData.company.phone}`}
              className="border-2 border-white text-white px-8 py-4 rounded-full font-semibold hover:bg-white/10 transition-colors"
            >
              Call for Consultation
            </a>
          </div>
          <p className="mt-6 text-sm opacity-80">
            Or visit us at: {websiteData.company.address}
          </p>
        </div>
      </section>

      {/* Booking Modal */}
      <BookingModal 
        isOpen={showBookingModal} 
        onClose={() => setShowBookingModal(false)} 
      />
    </>
  );
};

export default Home;