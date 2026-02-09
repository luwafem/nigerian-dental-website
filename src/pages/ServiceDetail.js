import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import SEOHead from '../components/SEOHead';
import BookingModal from '../components/BookingModal';
import { websiteData } from '../config/websiteData';
import { 
  Calendar, 
  Clock, 
  CheckCircle, 
  ArrowLeft, 
  Users, 
  Award, 
  Shield, 
  DollarSign,
  Star,
  Phone,
  MapPin,
  ChevronRight
} from 'lucide-react';

const ServiceDetail = () => {
  const { id } = useParams();
  const [showBookingModal, setShowBookingModal] = useState(false);
  
  // Find the service
  const service = websiteData.services.find(s => s.id === id);
  
  // Get related services (excluding current one)
  const relatedServices = websiteData.services
    .filter(s => s.id !== id && s.featured)
    .slice(0, 3);
  
  // Get testimonials for this service
  const serviceTestimonials = websiteData.testimonials
    .filter(t => t.service === service?.title)
    .slice(0, 3);

  if (!service) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center max-w-md mx-auto p-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Service Not Found</h2>
          <p className="text-gray-600 mb-6">The service you're looking for doesn't exist or has been moved.</p>
          <Link 
            to="/services" 
            className="inline-flex items-center text-primary-600 hover:text-primary-700 font-medium"
          >
            <ArrowLeft size={20} className="mr-2" />
            Back to Services
          </Link>
        </div>
      </div>
    );
  }

  return (
    <>
      <SEOHead 
        title={`${service.title} | ${websiteData.company.name}`}
        description={`${service.description} - ${websiteData.company.name} in Lagos, Nigeria`}
        service={service}
      />
      
      {/* Hero Section */}
      <div className="relative bg-gradient-to-r from-primary-600 to-primary-700 text-white overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white rounded-full -translate-y-32 translate-x-32"></div>
        </div>
        
        <div className="relative container mx-auto px-4 py-12">
          <div className="max-w-6xl mx-auto">
            {/* Back Button */}
            <Link 
              to="/services" 
              className="inline-flex items-center text-white/90 hover:text-white mb-6 group"
            >
              <ArrowLeft size={20} className="mr-2 group-hover:-translate-x-1 transition-transform" />
              Back to All Services
            </Link>
            
            {/* Service Header */}
            <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
              <div className="flex-1">
                <div className="flex items-center mb-6">
                  <div className="text-6xl mr-6">{service.icon}</div>
                  <div>
                    <h1 className="text-3xl md:text-4xl font-bold mb-2">{service.title}</h1>
                    <p className="text-xl opacity-90">{service.description}</p>
                  </div>
                </div>
                
                {/* Quick Info */}
                <div className="flex flex-wrap gap-4 mb-6">
                  <div className="bg-white/20 backdrop-blur-sm rounded-lg px-4 py-2">
                    <div className="flex items-center">
                      <Clock size={18} className="mr-2" />
                      <span>{service.duration}</span>
                    </div>
                  </div>
                  <div className="bg-white/20 backdrop-blur-sm rounded-lg px-4 py-2">
                    <div className="flex items-center">
                      <DollarSign size={18} className="mr-2" />
                      <span>{service.price}</span>
                    </div>
                  </div>
                  {service.featured && (
                    <div className="bg-yellow-500/20 backdrop-blur-sm rounded-lg px-4 py-2">
                      <div className="flex items-center">
                        <Star size={18} className="mr-2 text-yellow-300" />
                        <span>Most Popular</span>
                      </div>
                    </div>
                  )}
                </div>
                
                {/* Quick Actions */}
                <div className="flex flex-wrap gap-4">
                  <button 
                    onClick={() => setShowBookingModal(true)}
                    className="bg-white text-primary-700 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors flex items-center"
                  >
                    <Calendar size={20} className="mr-2" />
                    Book This Service
                  </button>
                  <a 
                    href={`tel:${websiteData.company.phone}`}
                    className="border-2 border-white text-white px-6 py-3 rounded-lg font-semibold hover:bg-white/10 transition-colors flex items-center"
                  >
                    <Phone size={20} className="mr-2" />
                    Call for Info
                  </a>
                </div>
              </div>
              
              {/* Service Image (Placeholder) */}
              <div className="lg:w-1/3">
                <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8">
                  <div className="text-center">
                    <div className="text-8xl mb-4">{service.icon}</div>
                    <div className="text-2xl font-bold mb-2">{service.title}</div>
                    <div className="opacity-90">{service.duration} • {service.price}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Left Column - Main Content */}
          <div className="lg:col-span-2">
            {/* Service Details */}
            <div className="prose max-w-none">
              <h2 className="text-2xl font-bold text-gray-800 mb-6">About This Service</h2>
              
              <p className="text-lg text-gray-600 leading-relaxed mb-8">
                {service.details?.description || `${service.title} at ${websiteData.company.name} is performed by our team of expert dentists using state-of-the-art equipment to ensure the best possible outcomes. We prioritize patient comfort and safety throughout the procedure.`}
              </p>
              
              {/* Benefits */}
              {service.details?.benefits && (
                <div className="bg-gradient-to-r from-primary-50 to-primary-100 border-l-4 border-primary-500 p-8 mb-8 rounded-r-lg">
                  <h3 className="text-xl font-semibold mb-6">Key Benefits</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {service.details.benefits.map((benefit, index) => (
                      <div key={index} className="flex items-start">
                        <CheckCircle size={20} className="text-green-500 mr-3 mt-1 flex-shrink-0" />
                        <span className="text-gray-700">{benefit}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
              
              {/* Procedures */}
              {service.details?.procedures && (
                <div className="mb-12">
                  <h3 className="text-xl font-semibold mb-6">What's Included</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {service.details.procedures.map((procedure, index) => (
                      <div key={index} className="bg-white border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                        <div className="flex items-center">
                          <div className="w-2 h-2 bg-primary-500 rounded-full mr-3"></div>
                          <span className="font-medium">{procedure}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
              
              {/* What to Expect */}
              <div className="mb-12">
                <h3 className="text-xl font-semibold mb-6">What to Expect</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="text-center p-6 bg-gray-50 rounded-xl">
                    <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Users size={24} className="text-primary-600" />
                    </div>
                    <h4 className="font-semibold mb-2">Consultation</h4>
                    <p className="text-sm text-gray-600">Comprehensive examination and personalized treatment plan</p>
                  </div>
                  <div className="text-center p-6 bg-gray-50 rounded-xl">
                    <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Award size={24} className="text-primary-600" />
                    </div>
                    <h4 className="font-semibold mb-2">Treatment</h4>
                    <p className="text-sm text-gray-600">Expert care using latest dental technology and techniques</p>
                  </div>
                  <div className="text-center p-6 bg-gray-50 rounded-xl">
                    <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Shield size={24} className="text-primary-600" />
                    </div>
                    <h4 className="font-semibold mb-2">Aftercare</h4>
                    <p className="text-sm text-gray-600">Follow-up guidance and maintenance recommendations</p>
                  </div>
                </div>
              </div>
              
              {/* Testimonials for this service */}
              {serviceTestimonials.length > 0 && (
                <div className="mb-12">
                  <h3 className="text-xl font-semibold mb-6">Patient Experiences</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {serviceTestimonials.map(testimonial => (
                      <div key={testimonial.id} className="bg-white border border-gray-200 rounded-xl p-6">
                        <div className="flex mb-4">
                          {[...Array(5)].map((_, i) => (
                            <Star 
                              key={i} 
                              size={16} 
                              className={`mr-1 ${i < testimonial.rating ? 'text-yellow-400 fill-current' : 'text-gray-300'}`}
                            />
                          ))}
                        </div>
                        <p className="text-gray-600 mb-4 italic">"{testimonial.content}"</p>
                        <div className="border-t pt-4">
                          <h4 className="font-semibold">{testimonial.name}</h4>
                          <p className="text-sm text-primary-600">{testimonial.service}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
              
              {/* FAQ Section for this service */}
              <div className="mb-12">
                <h3 className="text-xl font-semibold mb-6">Frequently Asked Questions</h3>
                <div className="space-y-4">
                  {[
                    {
                      q: `Is ${service.title} painful?`,
                      a: `We use modern techniques and anesthesia to ensure ${service.title} is as comfortable as possible. Most patients report minimal to no discomfort.`
                    },
                    {
                      q: `How long do the results last?`,
                      a: `The longevity depends on the specific procedure and your oral hygiene habits. Our team will provide you with maintenance guidelines.`
                    },
                    {
                      q: `Do I need multiple visits?`,
                      a: service.duration.includes('visit') ? service.duration : `Typically, ${service.title} requires ${service.duration}. We'll provide a detailed treatment plan during your consultation.`
                    }
                  ].map((faq, index) => (
                    <div key={index} className="bg-gray-50 rounded-lg p-4">
                      <h4 className="font-semibold mb-2">{faq.q}</h4>
                      <p className="text-gray-600">{faq.a}</p>
                    </div>
                  ))}
                </div>
              </div>
              
              {/* Social Sharing */}
              <div className="border-t pt-8">
                <h3 className="text-lg font-semibold mb-4">Share This Service</h3>
                <div className="flex flex-wrap gap-3">
                  <button
                    onClick={() => {
                      const url = encodeURIComponent(window.location.href);
                      const text = encodeURIComponent(`${service.title} at ${websiteData.company.name}`);
                      window.open(`https://twitter.com/intent/tweet?text=${text}&url=${url}`, '_blank');
                    }}
                    className="bg-[#1DA1F2] text-white px-4 py-2 rounded-lg hover:bg-[#1a8cd8] transition-colors flex items-center"
                  >
                    Twitter
                  </button>
                  <button
                    onClick={() => {
                      const url = encodeURIComponent(window.location.href);
                      window.open(`https://www.facebook.com/sharer/sharer.php?u=${url}`, '_blank');
                    }}
                    className="bg-[#1877F2] text-white px-4 py-2 rounded-lg hover:bg-[#166fe5] transition-colors flex items-center"
                  >
                    Facebook
                  </button>
                  <button
                    onClick={() => {
                      const text = encodeURIComponent(`Check out ${service.title} at ${websiteData.company.name}: ${window.location.href}`);
                      window.open(`https://wa.me/?text=${text}`, '_blank');
                    }}
                    className="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 transition-colors flex items-center"
                  >
                    WhatsApp
                  </button>
                </div>
              </div>
            </div>
          </div>
          
          {/* Right Column - Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 space-y-8">
              {/* Quick Booking */}
              <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
                <h3 className="text-xl font-semibold mb-4">Book Your Appointment</h3>
                <div className="space-y-3">
                  <button 
                    onClick={() => setShowBookingModal(true)}
                    className="w-full bg-primary-500 text-white py-3 rounded-lg font-semibold hover:bg-primary-600 transition-colors"
                  >
                    Book Online Now
                  </button>
                  
                  <a 
                    href={`tel:${websiteData.company.phone}`}
                    className="w-full block text-center border-2 border-primary-500 text-primary-500 py-3 rounded-lg font-semibold hover:bg-primary-50 transition-colors"
                  >
                    Call for Information
                  </a>
                  
                  <a 
                    href={`https://wa.me/${websiteData.company.whatsapp}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full block text-center bg-green-500 text-white py-3 rounded-lg font-semibold hover:bg-green-600 transition-colors"
                  >
                    WhatsApp Consultation
                  </a>
                </div>
                
                <div className="mt-6 pt-6 border-t">
                  <div className="text-sm text-gray-600">
                    <p className="flex items-center mb-2">
                      <Clock size={16} className="mr-2" />
                      <span>Duration: {service.duration}</span>
                    </p>
                    <p className="flex items-center">
                      <DollarSign size={16} className="mr-2" />
                      <span>Price: {service.price}</span>
                    </p>
                  </div>
                </div>
              </div>
              
              {/* Related Services */}
              {relatedServices.length > 0 && (
                <div className="bg-gray-50 rounded-2xl p-6">
                  <h4 className="font-semibold text-gray-800 mb-4">Related Services</h4>
                  <div className="space-y-4">
                    {relatedServices.map(related => (
                      <Link 
                        key={related.id}
                        to={`/services/${related.id}`}
                        className="flex items-center p-3 bg-white rounded-lg hover:shadow-md transition-all duration-300 group"
                      >
                        <div className="text-2xl mr-3 group-hover:scale-110 transition-transform">{related.icon}</div>
                        <div>
                          <h5 className="font-medium text-gray-800 group-hover:text-primary-600">{related.title}</h5>
                          <p className="text-sm text-gray-500">{related.description.substring(0, 50)}...</p>
                        </div>
                        <ChevronRight size={16} className="ml-auto text-gray-400 group-hover:text-primary-600" />
                      </Link>
                    ))}
                  </div>
                </div>
              )}
              
              {/* Contact Info */}
              <div className="bg-primary-50 border border-primary-100 rounded-2xl p-6">
                <h4 className="font-semibold text-gray-800 mb-4">Need Help?</h4>
                <div className="space-y-3">
                  <a 
                    href={`tel:${websiteData.company.phone}`}
                    className="flex items-center text-gray-700 hover:text-primary-600 p-2 rounded-lg hover:bg-white transition-colors"
                  >
                    <Phone size={18} className="mr-3 text-primary-600" />
                    <span>{websiteData.company.phone}</span>
                  </a>
                  <a 
                    href={`mailto:${websiteData.company.email}`}
                    className="flex items-center text-gray-700 hover:text-primary-600 p-2 rounded-lg hover:bg-white transition-colors"
                  >
                    <div className="w-5 h-5 mr-3 text-primary-600">
                      <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
                      </svg>
                    </div>
                    <span>{websiteData.company.email}</span>
                  </a>
                  <div className="flex items-center text-gray-700 p-2 rounded-lg">
                    <MapPin size={18} className="mr-3 text-primary-600" />
                    <div>
                      <div className="font-medium">Location</div>
                      <div className="text-sm text-gray-600">{websiteData.company.address}</div>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Emergency Contact */}
              <div className="bg-red-50 border border-red-100 rounded-2xl p-6">
                <h4 className="font-semibold text-gray-800 mb-2">Dental Emergency?</h4>
                <p className="text-sm text-gray-600 mb-4">We provide 24/7 emergency dental care</p>
                <a 
                  href={`tel:${websiteData.company.emergencyPhone}`}
                  className="w-full block text-center bg-red-500 text-white py-3 rounded-lg font-semibold hover:bg-red-600 transition-colors"
                >
                  Emergency Hotline
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom CTA */}
      <div className="bg-primary-700 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready for Your {service.title}?</h2>
          <p className="text-xl opacity-90 mb-8 max-w-2xl mx-auto">
            Book your appointment today and take the first step towards better dental health.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <button 
              onClick={() => setShowBookingModal(true)}
              className="bg-white text-primary-700 px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition-colors"
            >
              Book Appointment
            </button>
            <a 
              href={`tel:${websiteData.company.phone}`}
              className="border-2 border-white text-white px-8 py-3 rounded-full font-semibold hover:bg-white/10 transition-colors"
            >
              Call for Consultation
            </a>
          </div>
        </div>
      </div>

      {/* Booking Modal */}
      <BookingModal 
        isOpen={showBookingModal} 
        onClose={() => setShowBookingModal(false)} 
        service={service.title}
      />
    </>
  );
};

export default ServiceDetail;