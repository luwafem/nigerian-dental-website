import React from 'react';
import { Award, Star, GraduationCap, Briefcase } from 'lucide-react';

const TeamCard = ({ dentist }) => {
  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 card-hover border border-gray-100">
      {/* Dentist Image */}
      <div className="relative h-64 bg-gradient-to-r from-primary-50 to-primary-100">
        {/* Placeholder for image */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-40 h-40 bg-primary-200 rounded-full flex items-center justify-center">
            <div className="text-6xl">👨‍⚕️</div>
          </div>
        </div>
        
        {/* Experience Badge */}
        <div className="absolute top-4 right-4 bg-primary-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
          {dentist.experience}
        </div>
      </div>
      
      {/* Content */}
      <div className="p-6">
        {/* Name and Title */}
        <div className="text-center mb-4">
          <h3 className="text-xl font-bold text-gray-800 mb-1">{dentist.name}</h3>
          <p className="text-primary-600 font-medium">{dentist.position}</p>
          <p className="text-sm text-gray-500 mt-1">{dentist.qualification}</p>
        </div>
        
        {/* Specialization */}
        <div className="mb-4">
          <div className="flex items-center justify-center bg-primary-50 rounded-lg px-4 py-2">
            <Award size={16} className="text-primary-600 mr-2" />
            <span className="font-medium text-gray-700">{dentist.specialization}</span>
          </div>
        </div>
        
        {/* Bio */}
        <p className="text-gray-600 text-sm mb-4 line-clamp-3">{dentist.bio}</p>
        
        {/* Education & Credentials */}
        <div className="mb-4">
          <div className="flex items-center mb-2">
            <GraduationCap size={16} className="text-gray-400 mr-2" />
            <span className="text-sm font-medium text-gray-700">Education</span>
          </div>
          <div className="pl-6">
            {dentist.education && dentist.education.slice(0, 2).map((edu, index) => (
              <div key={index} className="text-xs text-gray-500 mb-1">• {edu}</div>
            ))}
          </div>
        </div>
        
        {/* Rating */}
        <div className="flex items-center justify-center">
          <div className="flex">
            {[...Array(5)].map((_, i) => (
              <Star 
                key={i} 
                size={16} 
                className="text-yellow-400 fill-current mr-1"
              />
            ))}
          </div>
          <span className="text-sm text-gray-600 ml-2">5.0</span>
        </div>
        
        {/* Action Buttons */}
        <div className="mt-6 space-y-2">
          <button className="w-full bg-primary-500 text-white py-2 rounded-lg font-medium hover:bg-primary-600 transition-colors">
            Book Consultation
          </button>
          <button className="w-full border border-gray-300 text-gray-700 py-2 rounded-lg font-medium hover:bg-gray-50 transition-colors">
            View Profile
          </button>
        </div>
      </div>
    </div>
  );
};

export default TeamCard;