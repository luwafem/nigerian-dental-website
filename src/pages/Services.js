import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import SEOHead from '../components/SEOHead';
import ServiceCard from '../components/ServiceCard';
import { websiteData } from '../config/websiteData';
import { Search, Filter, Star } from 'lucide-react';

const Services = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const filteredServices = websiteData.services.filter(service => {
    const matchesSearch = service.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         service.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || 
                          (selectedCategory === 'featured' && service.featured);
    return matchesSearch && matchesCategory;
  });

  return (
    <>
      <SEOHead 
        title="Our Dental Services | SmileCraft Dental Clinic"
        description="Explore our comprehensive dental services including cosmetic dentistry, implants, whitening, orthodontics, root canal treatment, and more in Lagos, Nigeria."
      />
      
      {/* Hero */}
      <div className="relative bg-gradient-to-r from-primary-600 to-primary-800 text-white py-16 md:py-24">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white rounded-full -translate-y-32 translate-x-32"></div>
        </div>
        <div className="relative container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Our Dental Services</h1>
          <p className="text-xl opacity-90 max-w-2xl">Professional dental care for every need, from routine checkups to complex procedures</p>
        </div>
      </div>

      {/* Search and Filter */}
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Search services..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
          </div>
          <div className="flex gap-2">
            {['all', 'featured'].map(category => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-3 rounded-lg font-medium capitalize transition-colors ${
                  selectedCategory === category
                    ? 'bg-primary-500 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {category === 'featured' ? (
                  <span className="flex items-center">
                    <Star size={16} className="mr-2" />
                    Featured
                  </span>
                ) : (
                  'All Services'
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredServices.map(service => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>

        {/* No Results */}
        {filteredServices.length === 0 && (
          <div className="text-center py-16">
            <Search size={48} className="mx-auto text-gray-400 mb-4" />
            <h3 className="text-xl font-semibold text-gray-700 mb-2">No services found</h3>
            <p className="text-gray-600">Try adjusting your search or filter</p>
          </div>
        )}
      </div>

      {/* Why Choose Us */}
      <div className="bg-gray-50 py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-bold text-gray-800 mb-6">Why Choose Our Dental Services?</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-8">
              <div className="p-6">
                <div className="text-3xl mb-4">🦷</div>
                <h3 className="font-semibold mb-2">Expert Dentists</h3>
                <p className="text-gray-600">Certified professionals with years of experience</p>
              </div>
              <div className="p-6">
                <div className="text-3xl mb-4">💎</div>
                <h3 className="font-semibold mb-2">Premium Quality</h3>
                <p className="text-gray-600">High-quality materials and advanced equipment</p>
              </div>
              <div className="p-6">
                <div className="text-3xl mb-4">😊</div>
                <h3 className="font-semibold mb-2">Pain-Free Care</h3>
                <p className="text-gray-600">Comfortable treatments with minimal discomfort</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="bg-primary-700 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Need Help Choosing a Service?</h2>
          <p className="text-xl opacity-90 mb-8 max-w-2xl mx-auto">
            Our dental experts can recommend the perfect treatment for your needs during a free consultation.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link 
              to="/contact"
              className="bg-white text-primary-700 px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition-colors"
            >
              Book Free Consultation
            </Link>
            <a 
              href={`tel:${websiteData.company.phone}`}
              className="border-2 border-white text-white px-8 py-3 rounded-full font-semibold hover:bg-white/10 transition-colors"
            >
              Call for Advice
            </a>
          </div>
        </div>
      </div>
    </>
  );
};

export default Services;