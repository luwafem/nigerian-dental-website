import React, { useState } from 'react';
import SEOHead from '../components/SEOHead';
import { websiteData } from '../config/websiteData';
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  Send, 
  CheckCircle, 
  AlertCircle,
  Facebook,
  Instagram,
  Twitter,
  Linkedin,
  Youtube
} from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
  
  const [status, setStatus] = useState({ type: '', message: '' });
  const [loading, setLoading] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus({ type: '', message: '' });

    // Basic validation
    if (!formData.name || !formData.email || !formData.message) {
      setStatus({ type: 'error', message: 'Please fill in all required fields' });
      setLoading(false);
      return;
    }

    try {
      const formDataToSend = new FormData();
      Object.entries({
        ...formData,
        _subject: `Contact Form: ${formData.subject || 'General Inquiry'}`,
        _replyto: formData.email,
        _cc: websiteData.company.email,
        source: 'contact_page',
        timestamp: new Date().toISOString()
      }).forEach(([key, value]) => {
        formDataToSend.append(key, value);
      });

      const response = await fetch(`https://formspree.io/f/${websiteData.company.formspreeId}`, {
        method: 'POST',
        body: formDataToSend,
        headers: {
          'Accept': 'application/json'
        }
      });

      if (response.ok) {
        setStatus({ 
          type: 'success', 
          message: 'Thank you for your message! We will get back to you within 24 hours.' 
        });
        setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
      } else {
        throw new Error('Failed to send message');
      }
    } catch (error) {
      setStatus({ 
        type: 'error', 
        message: 'Failed to send message. Please try again or call us directly.' 
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <SEOHead 
        title="Contact Us | SmileCraft Dental Clinic"
        description="Get in touch with SmileCraft Dental Clinic in Lagos, Nigeria. Book appointments, ask questions, or visit our clinic at Victoria Island."
      />
      
      {/* Hero Section */}
      <div className="relative bg-gradient-to-r from-primary-600 to-primary-700 text-white py-16">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white rounded-full -translate-y-32 translate-x-32"></div>
        </div>
        <div className="relative container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Contact Us</h1>
          <p className="text-xl opacity-90 max-w-2xl">Get in touch with our dental team. We're here to help with all your dental needs.</p>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Contact Information */}
          <div className="lg:col-span-1">
            <div className="space-y-8">
              {/* Contact Card */}
              <div className="bg-white rounded-2xl shadow-lg p-8">
                <h2 className="text-2xl font-bold text-gray-800 mb-6">Contact Information</h2>
                
                {/* Phone */}
                <div className="mb-6">
                  <div className="flex items-center mb-3">
                    <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center mr-4">
                      <Phone size={24} className="text-primary-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-800">Phone Number</h3>
                      <a 
                        href={`tel:${websiteData.company.phone}`}
                        className="text-primary-600 hover:text-primary-700 text-lg font-medium"
                      >
                        {websiteData.company.phone}
                      </a>
                    </div>
                  </div>
                  <p className="text-sm text-gray-600 pl-16">Call us for appointments or inquiries</p>
                </div>
                
                {/* Email */}
                <div className="mb-6">
                  <div className="flex items-center mb-3">
                    <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center mr-4">
                      <Mail size={24} className="text-primary-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-800">Email Address</h3>
                      <a 
                        href={`mailto:${websiteData.company.email}`}
                        className="text-primary-600 hover:text-primary-700 text-lg font-medium"
                      >
                        {websiteData.company.email}
                      </a>
                    </div>
                  </div>
                  <p className="text-sm text-gray-600 pl-16">Email us for non-urgent inquiries</p>
                </div>
                
                {/* Address */}
                <div className="mb-6">
                  <div className="flex items-center mb-3">
                    <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center mr-4">
                      <MapPin size={24} className="text-primary-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-800">Clinic Address</h3>
                      <p className="text-gray-700">{websiteData.company.address}</p>
                    </div>
                  </div>
                  <p className="text-sm text-gray-600 pl-16">Visit our clinic in Victoria Island</p>
                </div>
                
                {/* Hours */}
                <div>
                  <div className="flex items-center mb-3">
                    <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center mr-4">
                      <Clock size={24} className="text-primary-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-800">Working Hours</h3>
                      <div className="space-y-1">
                        <p className="text-gray-700">Mon - Fri: 8:00 AM - 6:00 PM</p>
                        <p className="text-gray-700">Saturday: 9:00 AM - 4:00 PM</p>
                        <p className="text-gray-700">Sunday: Emergency Only</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Emergency Contact */}
              <div className="bg-red-50 border border-red-100 rounded-2xl p-8">
                <h3 className="text-xl font-bold text-gray-800 mb-4">Dental Emergency?</h3>
                <p className="text-gray-600 mb-6">We provide 24/7 emergency dental care. Don't wait if you're in pain.</p>
                <a 
                  href={`tel:${websiteData.company.emergencyPhone}`}
                  className="w-full bg-red-500 text-white py-3 rounded-lg font-semibold hover:bg-red-600 transition-colors flex items-center justify-center"
                >
                  <Phone size={20} className="mr-2" />
                  Emergency Hotline: {websiteData.company.emergencyPhone}
                </a>
              </div>
              
              {/* Social Media */}
              <div className="bg-gray-50 rounded-2xl p-8">
                <h3 className="text-xl font-bold text-gray-800 mb-4">Follow Us</h3>
                <p className="text-gray-600 mb-6">Stay connected for updates and dental tips</p>
                <div className="flex space-x-4">
                  <a 
                    href={websiteData.social.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center hover:bg-blue-700 transition-colors"
                  >
                    <Facebook size={24} />
                  </a>
                  <a 
                    href={websiteData.social.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 bg-pink-600 text-white rounded-full flex items-center justify-center hover:bg-pink-700 transition-colors"
                  >
                    <Instagram size={24} />
                  </a>
                  <a 
                    href={websiteData.social.twitter}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 bg-blue-400 text-white rounded-full flex items-center justify-center hover:bg-blue-500 transition-colors"
                  >
                    <Twitter size={24} />
                  </a>
                  <a 
                    href={websiteData.social.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 bg-blue-700 text-white rounded-full flex items-center justify-center hover:bg-blue-800 transition-colors"
                  >
                    <Linkedin size={24} />
                  </a>
                </div>
              </div>
            </div>
          </div>
          
          {/* Contact Form */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-6">Send Us a Message</h2>
              <p className="text-gray-600 mb-8">
                Fill out the form below and we'll get back to you as soon as possible. 
                For immediate assistance, please call us directly.
              </p>
              
              {/* Status Message */}
              {status.message && (
                <div className={`mb-6 p-4 rounded-lg ${
                  status.type === 'success' 
                    ? 'bg-green-50 text-green-800 border border-green-200' 
                    : 'bg-red-50 text-red-800 border border-red-200'
                }`}>
                  <div className="flex items-center">
                    {status.type === 'success' ? (
                      <CheckCircle size={20} className="mr-2" />
                    ) : (
                      <AlertCircle size={20} className="mr-2" />
                    )}
                    <span>{status.message}</span>
                  </div>
                </div>
              )}
              
              {/* Contact Form */}
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Name */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      placeholder="John Doe"
                      required
                    />
                  </div>
                  
                  {/* Email */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      placeholder="john@example.com"
                      required
                    />
                  </div>
                  
                  {/* Phone */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      placeholder="+234 812 345 6789"
                    />
                  </div>
                  
                  {/* Subject */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Subject
                    </label>
                    <select
                      name="subject"
                      value={formData.subject}
                      onChange={handleInputChange}
                      className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    >
                      <option value="">Select a subject</option>
                      <option value="Appointment Booking">Appointment Booking</option>
                      <option value="General Inquiry">General Inquiry</option>
                      <option value="Emergency">Emergency</option>
                      <option value="Billing">Billing & Insurance</option>
                      <option value="Feedback">Feedback</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                </div>
                
                {/* Message */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Message *
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    rows="6"
                    className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    placeholder="Please describe your inquiry or request..."
                    required
                  ></textarea>
                </div>
                
                {/* Submit Button */}
                <div>
                  <button
                    type="submit"
                    disabled={loading}
                    className="bg-primary-500 text-white px-8 py-4 rounded-lg font-semibold hover:bg-primary-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center"
                  >
                    {loading ? (
                      <>
                        <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send size={20} className="mr-2" />
                        Send Message
                      </>
                    )}
                  </button>
                  <p className="text-sm text-gray-500 mt-2">
                    We typically respond within 24 hours during business days
                  </p>
                </div>
              </form>
              
              {/* Alternative Contact Methods */}
              <div className="mt-12 pt-8 border-t">
                <h3 className="text-lg font-semibold text-gray-800 mb-4">Other Ways to Reach Us</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <a 
                    href={`https://wa.me/${websiteData.company.whatsapp}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-green-50 text-green-700 p-4 rounded-lg hover:bg-green-100 transition-colors text-center"
                  >
                    <div className="text-2xl mb-2">💬</div>
                    <div className="font-semibold">WhatsApp</div>
                    <div className="text-sm">Chat instantly</div>
                  </a>
                  <a 
                    href={`tel:${websiteData.company.phone}`}
                    className="bg-blue-50 text-blue-700 p-4 rounded-lg hover:bg-blue-100 transition-colors text-center"
                  >
                    <div className="text-2xl mb-2">📞</div>
                    <div className="font-semibold">Phone Call</div>
                    <div className="text-sm">Call directly</div>
                  </a>
                  <a 
                    href={`mailto:${websiteData.company.email}`}
                    className="bg-purple-50 text-purple-700 p-4 rounded-lg hover:bg-purple-100 transition-colors text-center"
                  >
                    <div className="text-2xl mb-2">📧</div>
                    <div className="font-semibold">Email</div>
                    <div className="text-sm">Send email</div>
                  </a>
                </div>
              </div>
            </div>
            
            {/* Map Section */}
            <div className="mt-12">
              <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
                <div className="p-8">
                  <h3 className="text-2xl font-bold text-gray-800 mb-4">Our Location</h3>
                  <p className="text-gray-600 mb-6">
                    Visit our modern dental clinic in Victoria Island, Lagos. 
                    We're conveniently located with ample parking available.
                  </p>
                  
                  {/* Map Placeholder */}
                  <div className="bg-gray-200 rounded-lg h-64 flex items-center justify-center">
                    <div className="text-center">
                      <div className="text-4xl mb-4">📍</div>
                      <p className="text-gray-600 font-semibold">{websiteData.company.address}</p>
                      <p className="text-gray-500">Victoria Island, Lagos, Nigeria</p>
                    </div>
                  </div>
                  
                  {/* Directions */}
                  <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <h4 className="font-semibold mb-2">Parking Information</h4>
                      <p className="text-sm text-gray-600">
                        Free parking available in front of the clinic. Additional parking at the rear.
                      </p>
                    </div>
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <h4 className="font-semibold mb-2">Public Transport</h4>
                      <p className="text-sm text-gray-600">
                        Easily accessible by bus and taxi. Nearest bus stop is 5 minutes walk.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Contact;