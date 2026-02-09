import React, { useState, useEffect } from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone, MapPin, Clock, ChevronDown } from 'lucide-react';
import { websiteData } from '../config/websiteData';
import WhatsAppButton from './WhatsAppButton';
import SEOHead from './SEOHead';

const Layout = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsMenuOpen(false);
  }, [location]);

  const isActive = (path) => location.pathname === path;

  return (
    <>
      <SEOHead />
      
      <div className="min-h-screen flex flex-col">
        {/* Top Info Bar */}
        <div className="bg-primary-800 text-white text-sm">
          <div className="container mx-auto px-4 py-2">
            <div className="flex flex-col md:flex-row justify-between items-center space-y-2 md:space-y-0">
              <div className="flex items-center space-x-4">
                <div className="flex items-center">
                  <Phone size={14} className="mr-2" />
                  <a href={`tel:${websiteData.company.phone}`} className="hover:text-primary-200 transition-colors">
                    {websiteData.company.phone}
                  </a>
                </div>
                <div className="hidden md:flex items-center">
                  <Clock size={14} className="mr-2" />
                  <span>{websiteData.company.workingHours.split('|')[0]}</span>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <div className="flex items-center">
                  <MapPin size={14} className="mr-2" />
                  <span className="hidden sm:inline">{websiteData.company.address}</span>
                  <span className="sm:hidden">Victoria Island</span>
                </div>
                <div className="flex space-x-2">
                  {Object.entries(websiteData.social).map(([platform, url]) => (
                    <a 
                      key={platform}
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-primary-200 transition-colors"
                      aria-label={`Follow us on ${platform}`}
                    >
                      {platform.charAt(0).toUpperCase()}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Main Navigation */}
        <nav className={`sticky top-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white shadow-lg' : 'bg-white'}`}>
          <div className="container mx-auto px-4">
            <div className="flex justify-between items-center py-4">
              {/* Logo */}
              <Link to="/" className="flex items-center space-x-3 group">
                <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-primary-700 rounded-xl flex items-center justify-center group-hover:scale-105 transition-transform">
                  <span className="text-white font-bold text-xl">SD</span>
                </div>
                <div>
                  <h1 className="text-xl font-bold text-gray-800 group-hover:text-primary-600 transition-colors">
                    {websiteData.company.name}
                  </h1>
                  <p className="text-xs text-gray-600">{websiteData.company.tagline}</p>
                </div>
              </Link>

              {/* Desktop Navigation */}
              <div className="hidden md:flex items-center space-x-8">
                {websiteData.navItems.map((item) => (
                  <Link
                    key={item.name}
                    to={item.path}
                    className={`font-medium transition-colors ${
                      isActive(item.path)
                        ? 'text-primary-600 border-b-2 border-primary-600'
                        : 'text-gray-700 hover:text-primary-600'
                    }`}
                  >
                    {item.name}
                  </Link>
                ))}
                <Link
                  to="#emergency"
                  className="bg-red-500 text-white px-6 py-2 rounded-full font-semibold hover:bg-red-600 transition-colors flex items-center"
                >
                  <Phone size={16} className="mr-2" />
                  Emergency
                </Link>
              </div>

              {/* Mobile Menu Button */}
              <button
                className="md:hidden text-gray-700"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                aria-label="Toggle menu"
              >
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>

            {/* Mobile Navigation */}
            {isMenuOpen && (
              <div className="md:hidden py-4 border-t animate-slide-up">
                <div className="flex flex-col space-y-4">
                  {websiteData.navItems.map((item) => (
                    <Link
                      key={item.name}
                      to={item.path}
                      className={`font-medium py-2 ${
                        isActive(item.path)
                          ? 'text-primary-600 bg-primary-50 rounded-lg px-4'
                          : 'text-gray-700 hover:text-primary-600 px-4'
                      }`}
                    >
                      {item.name}
                    </Link>
                  ))}
                  <div className="pt-4 border-t">
                    <a
                      href={`tel:${websiteData.company.emergencyPhone}`}
                      className="flex items-center justify-center bg-red-500 text-white px-6 py-3 rounded-full font-semibold hover:bg-red-600 transition-colors"
                    >
                      <Phone size={16} className="mr-2" />
                      Emergency Call
                    </a>
                  </div>
                </div>
              </div>
            )}
          </div>
        </nav>

        {/* Main Content */}
        <main className="flex-grow">
          <Outlet />
        </main>

        {/* WhatsApp Button */}
        <WhatsAppButton />

        {/* Footer */}
        <footer className="bg-gray-900 text-white pt-12 pb-8">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {/* Company Info */}
              <div>
                <div className="flex items-center space-x-3 mb-6">
                  <div className="w-12 h-12 bg-primary-500 rounded-xl flex items-center justify-center">
                    <span className="text-white font-bold text-xl">SD</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold">{websiteData.company.name}</h3>
                    <p className="text-sm text-gray-300">{websiteData.company.tagline}</p>
                  </div>
                </div>
                <p className="text-gray-300 mb-4">
                  Premier dental care in Lagos with cutting-edge technology and compassionate service.
                </p>
                <div className="flex space-x-4">
                  {Object.entries(websiteData.social).map(([platform, url]) => (
                    <a
                      key={platform}
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-primary-500 transition-colors"
                      aria-label={`Follow us on ${platform}`}
                    >
                      {platform.charAt(0).toUpperCase()}
                    </a>
                  ))}
                </div>
              </div>

              {/* Quick Links */}
              <div>
                <h4 className="text-lg font-semibold mb-6">Quick Links</h4>
                <ul className="space-y-3">
                  {websiteData.navItems.map((item) => (
                    <li key={item.name}>
                      <Link
                        to={item.path}
                        className="text-gray-300 hover:text-white transition-colors"
                      >
                        {item.name}
                      </Link>
                    </li>
                  ))}
                  <li>
                    <a href="#faq" className="text-gray-300 hover:text-white transition-colors">
                      FAQ
                    </a>
                  </li>
                  <li>
                    <a href="#testimonials" className="text-gray-300 hover:text-white transition-colors">
                      Testimonials
                    </a>
                  </li>
                </ul>
              </div>

              {/* Services */}
              <div>
                <h4 className="text-lg font-semibold mb-6">Our Services</h4>
                <ul className="space-y-3">
                  {websiteData.services
                    .filter(service => service.featured)
                    .slice(0, 5)
                    .map(service => (
                      <li key={service.id}>
                        <Link
                          to={`/services/${service.id}`}
                          className="text-gray-300 hover:text-white transition-colors"
                        >
                          {service.title}
                        </Link>
                      </li>
                    ))}
                </ul>
              </div>

              {/* Contact Info */}
              <div>
                <h4 className="text-lg font-semibold mb-6">Contact Info</h4>
                <div className="space-y-4">
                  <div>
                    <div className="flex items-center text-gray-300 mb-1">
                      <MapPin size={16} className="mr-2" />
                      <span className="font-medium">Address</span>
                    </div>
                    <p className="text-sm text-gray-400 ml-6">{websiteData.company.address}</p>
                  </div>
                  <div>
                    <div className="flex items-center text-gray-300 mb-1">
                      <Phone size={16} className="mr-2" />
                      <span className="font-medium">Phone</span>
                    </div>
                    <a
                      href={`tel:${websiteData.company.phone}`}
                      className="text-sm text-gray-400 hover:text-white transition-colors ml-6"
                    >
                      {websiteData.company.phone}
                    </a>
                  </div>
                  <div>
                    <div className="flex items-center text-gray-300 mb-1">
                      <Clock size={16} className="mr-2" />
                      <span className="font-medium">Hours</span>
                    </div>
                    <p className="text-sm text-gray-400 ml-6">Mon-Fri: 8am-6pm</p>
                    <p className="text-sm text-gray-400 ml-6">Sat: 9am-4pm</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Bar */}
            <div className="border-t border-gray-800 mt-12 pt-8">
              <div className="flex flex-col md:flex-row justify-between items-center">
                <div className="text-gray-400 text-sm mb-4 md:mb-0">
                  <p>&copy; {new Date().getFullYear()} {websiteData.company.name}. All rights reserved.</p>
                  <p className="mt-1">Professional dental care in Lagos, Nigeria</p>
                </div>
                <div className="flex space-x-6 text-sm text-gray-400">
                  <a href="/privacy" className="hover:text-white transition-colors">Privacy Policy</a>
                  <a href="/terms" className="hover:text-white transition-colors">Terms of Service</a>
                  <a href="/sitemap.xml" className="hover:text-white transition-colors">Sitemap</a>
                </div>
              </div>
              
              {/* Accreditation */}
              <div className="mt-6 pt-6 border-t border-gray-800">
                <div className="text-center">
                  <p className="text-xs text-gray-500">
                    Registered with Medical and Dental Council of Nigeria | Licensed by Lagos State Ministry of Health
                  </p>
                </div>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
};

export default Layout;