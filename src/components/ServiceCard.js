import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Clock, DollarSign, Star } from 'lucide-react';

const ServiceCard = ({ service, featured = false }) => {
  return (
    <div className={`bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 card-hover border border-gray-100 ${featured ? 'border-primary-100' : ''}`}>
      {/* Icon Header */}
      <div className={`p-8 text-center ${featured ? 'bg-gradient-to-r from-primary-500 to-primary-600' : 'bg-gradient-to-r from-primary-50 to-primary-100'}`}>
        <div className={`text-6xl mb-4 ${featured ? 'text-white' : 'text-primary-600'}`}>
          {service.icon}
        </div>
        <h3 className={`text-2xl font-bold ${featured ? 'text-white' : 'text-gray-800'} mb-2`}>
          {service.title}
        </h3>
        <p className={`${featured ? 'text-white opacity-90' : 'text-gray-600'}`}>
          {service.description}
        </p>
      </div>
      
      {/* Content */}
      <div className="p-6">
        {/* Quick Info */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center text-sm text-gray-600">
            <Clock size={16} className="mr-2" />
            <span>{service.duration}</span>
          </div>
          <div className="flex items-center text-sm text-gray-600">
            <DollarSign size={16} className="mr-2" />
            <span className="font-semibold text-primary-600">{service.price}</span>
          </div>
        </div>
        
        {/* Key Benefits */}
        {service.details?.benefits && (
          <div className="mb-6">
            <h4 className="font-semibold text-gray-700 mb-3">Key Benefits:</h4>
            <ul className="space-y-2">
              {service.details.benefits.slice(0, 3).map((benefit, index) => (
                <li key={index} className="flex items-center text-sm text-gray-600">
                  <div className="w-2 h-2 bg-primary-500 rounded-full mr-3 flex-shrink-0"></div>
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
        
        {/* Featured Badge */}
        {service.featured && (
          <div className="inline-flex items-center bg-yellow-50 text-yellow-700 px-3 py-1 rounded-full text-sm font-medium mb-4">
            <Star size={14} className="mr-1" />
            Most Popular
          </div>
        )}
        
        {/* Action Button */}
        <Link 
          to={`/services/${service.id}`}
          className="inline-flex items-center justify-center w-full bg-primary-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-primary-600 transition-colors group"
        >
          Learn More
          <ArrowRight size={18} className="ml-2 group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>
    </div>
  );
};

export default ServiceCard;