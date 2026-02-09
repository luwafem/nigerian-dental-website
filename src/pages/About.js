import React from 'react';
import SEOHead from '../components/SEOHead';
import TeamCard from '../components/TeamCard';
import { websiteData } from '../config/websiteData';
import { 
  Award, 
  Shield, 
  Users, 
  Clock, 
  Star, 
  CheckCircle,
  Heart,
  Target,
  Globe,
  ThumbsUp
} from 'lucide-react';

const About = () => {
  return (
    <>
      <SEOHead 
        title="About Us | SmileCraft Dental Clinic"
        description="Learn about SmileCraft Dental Clinic - Lagos' premier dental care provider with expert dentists, modern technology, and patient-centered approach."
      />
      
      {/* Hero Section */}
      <div className="relative bg-gradient-to-r from-primary-600 to-primary-700 text-white py-16 overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-64 h-64 bg-white rounded-full -translate-x-32 -translate-y-32"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full translate-x-48 translate-y-48"></div>
        </div>
        
        <div className="relative container mx-auto px-4">
          <div className="max-w-4xl">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">About SmileCraft Dental</h1>
            <p className="text-xl opacity-90 mb-8">
              Your trusted partner in dental health for over a decade. 
              We combine expertise, compassion, and cutting-edge technology to deliver exceptional dental care.
            </p>
            <div className="flex items-center">
              <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center mr-4">
                <Shield size={24} />
              </div>
              <div>
                <div className="font-semibold">Trusted Since 2010</div>
                <div className="text-sm opacity-80">Serving Lagos with excellence</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mission & Vision */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-800 mb-6">Our Mission & Vision</h2>
              <div className="space-y-8">
                <div>
                  <div className="flex items-center mb-4">
                    <Target size={24} className="text-primary-600 mr-3" />
                    <h3 className="text-xl font-semibold">Our Mission</h3>
                  </div>
                  <p className="text-gray-600 leading-relaxed">
                    To provide exceptional, patient-centered dental care using the latest technology 
                    and techniques, ensuring every patient leaves with a healthier, more confident smile.
                  </p>
                </div>
                <div>
                  <div className="flex items-center mb-4">
                    <Globe size={24} className="text-primary-600 mr-3" />
                    <h3 className="text-xl font-semibold">Our Vision</h3>
                  </div>
                  <p className="text-gray-600 leading-relaxed">
                    To be Lagos' most trusted dental clinic, recognized for excellence in patient care, 
                    innovation in dental technology, and commitment to community oral health education.
                  </p>
                </div>
              </div>
            </div>
            
            <div className="bg-gray-50 rounded-2xl p-8">
              <div className="text-center">
                <div className="text-8xl mb-6">🦷</div>
                <h3 className="text-2xl font-bold text-gray-800 mb-4">Why Choose Us?</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white p-4 rounded-lg text-center">
                    <div className="text-3xl font-bold text-primary-600 mb-2">15+</div>
                    <div className="text-sm text-gray-600">Years Experience</div>
                  </div>
                  <div className="bg-white p-4 rounded-lg text-center">
                    <div className="text-3xl font-bold text-primary-600 mb-2">10K+</div>
                    <div className="text-sm text-gray-600">Patients Treated</div>
                  </div>
                  <div className="bg-white p-4 rounded-lg text-center">
                    <div className="text-3xl font-bold text-primary-600 mb-2">98%</div>
                    <div className="text-sm text-gray-600">Satisfaction Rate</div>
                  </div>
                  <div className="bg-white p-4 rounded-lg text-center">
                    <div className="text-3xl font-bold text-primary-600 mb-2">24/7</div>
                    <div className="text-sm text-gray-600">Emergency Care</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Our Core Values</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              These principles guide everything we do at SmileCraft Dental
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: <Heart size={32} />,
                title: "Patient-Centered Care",
                description: "Your comfort and needs are our top priority in every treatment."
              },
              {
                icon: <Award size={32} />,
                title: "Excellence",
                description: "We strive for perfection in every procedure and interaction."
              },
              {
                icon: <Shield size={32} />,
                title: "Safety First",
                description: "Strict sterilization protocols and safety measures for your protection."
              },
              {
                icon: <ThumbsUp size={32} />,
                title: "Integrity",
                description: "Honest communication and transparent pricing with no hidden costs."
              }
            ].map((value, index) => (
              <div key={index} className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow text-center">
                <div className="text-primary-600 mb-4 flex justify-center">{value.icon}</div>
                <h3 className="text-xl font-semibold mb-3">{value.title}</h3>
                <p className="text-gray-600">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Team */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Meet Our Expert Dentists</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Our team of certified dental professionals brings years of experience and specialized training
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {websiteData.team.map(dentist => (
              <TeamCard key={dentist.id} dentist={dentist} />
            ))}
          </div>
          
          <div className="text-center mt-12">
            <p className="text-gray-600 mb-6">
              Our team is supported by experienced dental assistants, hygienists, and administrative staff
              who work together to ensure your visit is comfortable and efficient.
            </p>
            <button className="bg-primary-500 text-white px-8 py-3 rounded-lg font-semibold hover:bg-primary-600 transition-colors">
              Meet the Entire Team
            </button>
          </div>
        </div>
      </section>

      {/* Technology & Facilities */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-800 mb-6">Advanced Technology & Modern Facilities</h2>
              <p className="text-gray-600 mb-8 leading-relaxed">
                We invest in the latest dental technology to provide accurate diagnoses, 
                effective treatments, and comfortable patient experiences. Our clinic features 
                state-of-the-art equipment in a clean, welcoming environment.
              </p>
              
              <div className="space-y-6">
                {[
                  "Digital X-rays for reduced radiation exposure",
                  "Intraoral cameras for precise diagnosis",
                  "Laser dentistry for minimally invasive treatments",
                  "CAD/CAM technology for same-day crowns",
                  "3D imaging for implant planning",
                  "Advanced sterilization systems"
                ].map((tech, index) => (
                  <div key={index} className="flex items-center">
                    <CheckCircle size={20} className="text-green-500 mr-3 flex-shrink-0" />
                    <span className="text-gray-700">{tech}</span>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="bg-white rounded-2xl overflow-hidden shadow-lg">
              <div className="p-8">
                <h3 className="text-2xl font-bold text-gray-800 mb-6">Our Clinic Features</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center p-4">
                    <div className="text-4xl mb-3">🏥</div>
                    <div className="font-semibold">Modern Treatment Rooms</div>
                  </div>
                  <div className="text-center p-4">
                    <div className="text-4xl mb-3">🛋️</div>
                    <div className="font-semibold">Comfortable Waiting Area</div>
                  </div>
                  <div className="text-center p-4">
                    <div className="text-4xl mb-3">🚗</div>
                    <div className="font-semibold">Ample Parking</div>
                  </div>
                  <div className="text-center p-4">
                    <div className="text-4xl mb-3">♿</div>
                    <div className="font-semibold">Wheelchair Accessible</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Awards & Recognition */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Awards & Recognition</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Our commitment to excellence has been recognized by industry organizations
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {websiteData.awards.map((award, index) => (
              <div key={index} className="bg-gray-50 p-6 rounded-xl border border-gray-200">
                <div className="flex items-center mb-3">
                  <Award size={20} className="text-primary-600 mr-2" />
                  <h3 className="font-semibold text-gray-800">{award.name}</h3>
                </div>
                <p className="text-sm text-gray-600">{award.issuer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Community Involvement */}
      <section className="py-16 bg-primary-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Community Involvement</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Giving back to our community through oral health education and outreach programs
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-2xl text-center">
              <div className="text-5xl mb-4">🏫</div>
              <h3 className="text-xl font-semibold mb-3">School Dental Programs</h3>
              <p className="text-gray-600">
                Free dental checkups and oral health education for school children in Lagos
              </p>
            </div>
            <div className="bg-white p-8 rounded-2xl text-center">
              <div className="text-5xl mb-4">👵</div>
              <h3 className="text-xl font-semibold mb-3">Senior Citizen Care</h3>
              <p className="text-gray-600">
                Specialized dental care programs for elderly patients at discounted rates
              </p>
            </div>
            <div className="bg-white p-8 rounded-2xl text-center">
              <div className="text-5xl mb-4">🎗️</div>
              <h3 className="text-xl font-semibold mb-3">Health Awareness</h3>
              <p className="text-gray-600">
                Regular free seminars on oral hygiene and preventive dental care
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-primary-600 to-primary-700 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-6">Experience the SmileCraft Difference</h2>
          <p className="text-xl opacity-90 mb-8 max-w-2xl mx-auto">
            Join thousands of satisfied patients who trust us with their dental health
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a 
              href="/contact"
              className="bg-white text-primary-700 px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition-colors"
            >
              Book Your Appointment
            </a>
            <a 
              href={`tel:${websiteData.company.phone}`}
              className="border-2 border-white text-white px-8 py-3 rounded-full font-semibold hover:bg-white/10 transition-colors"
            >
              Call for Consultation
            </a>
          </div>
        </div>
      </section>
    </>
  );
};

export default About;