import React, { useState } from 'react';
import { MessageCircle, X } from 'lucide-react';
import { websiteData } from '../config/websiteData';

const WhatsAppButton = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState("Hello, I'd like to inquire about dental services");

  const handleWhatsAppClick = () => {
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${websiteData.company.whatsapp}?text=${encodedMessage}`;
    window.open(whatsappUrl, '_blank');
    setIsOpen(false);
  };

  return (
    <>
      {/* Floating Button */}
      <div className="fixed bottom-6 right-6 z-40">
        <button
          onClick={() => setIsOpen(true)}
          className="bg-green-500 text-white p-4 rounded-full shadow-lg hover:bg-green-600 transition-all duration-300 hover:scale-110 flex items-center justify-center group"
          aria-label="Chat on WhatsApp"
        >
          <MessageCircle size={28} />
          <span className="absolute right-full mr-3 bg-green-500 text-white text-sm px-3 py-1 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
            Chat with us
          </span>
        </button>
      </div>

      {/* Modal */}
      {isOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4 animate-fadeIn">
          <div className="bg-white rounded-xl shadow-2xl max-w-md w-full">
            <div className="p-6">
              <div className="flex justify-between items-center mb-6">
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mr-4">
                    <MessageCircle size={24} className="text-green-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-800">Chat on WhatsApp</h3>
                    <p className="text-gray-600">Get instant response from our team</p>
                  </div>
                </div>
                <button
                  onClick={() => setIsOpen(false)}
                  className="text-gray-500 hover:text-gray-700"
                >
                  <X size={24} />
                </button>
              </div>
              
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  Your Message
                </label>
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full border border-gray-300 rounded-lg p-4 focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  rows="4"
                  placeholder="Type your message here..."
                />
                <p className="text-sm text-gray-500 mt-2">
                  We typically respond within 5 minutes during business hours
                </p>
              </div>
              
              <div className="space-y-3">
                <button
                  onClick={handleWhatsAppClick}
                  className="w-full bg-green-500 text-white py-3 rounded-lg font-semibold hover:bg-green-600 transition-colors flex items-center justify-center"
                >
                  <MessageCircle size={20} className="mr-2" />
                  Open WhatsApp Chat
                </button>
                
                <div className="grid grid-cols-2 gap-3">
                  <button
                    onClick={() => {
                      setMessage("Hello, I'd like to book a dental appointment");
                      handleWhatsAppClick();
                    }}
                    className="bg-blue-50 text-blue-700 py-2 rounded-lg hover:bg-blue-100 transition-colors text-sm"
                  >
                    Book Appointment
                  </button>
                  <button
                    onClick={() => {
                      setMessage("I have a dental emergency, need immediate help");
                      handleWhatsAppClick();
                    }}
                    className="bg-red-50 text-red-700 py-2 rounded-lg hover:bg-red-100 transition-colors text-sm"
                  >
                    Emergency
                  </button>
                </div>
              </div>
              
              <div className="mt-6 pt-6 border-t">
                <p className="text-sm text-gray-500">
                  Or call us directly:{" "}
                  <a
                    href={`tel:${websiteData.company.phone}`}
                    className="text-primary-600 hover:text-primary-700 font-semibold"
                  >
                    {websiteData.company.phone}
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default WhatsAppButton;