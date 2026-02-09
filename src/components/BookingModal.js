import React, { useState, useEffect } from 'react';
import Modal from 'react-modal';
import { X, Calendar, Clock, User, Phone, Mail, AlertCircle, CheckCircle, Download, MessageCircle } from 'lucide-react';
import { websiteData } from '../config/websiteData';

// Set app element for accessibility
if (typeof window !== 'undefined') {
  Modal.setAppElement('#root');
}

const BookingModal = ({ isOpen, onClose, service }) => {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');
  const [appointmentId, setAppointmentId] = useState('');
  
  // Form data
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    date: '',
    time: '',
    service: service || '',
    message: '',
    preferredContact: 'phone'
  });
  
  // Available dates (next 30 days, excluding Sundays)
  const [availableDates, setAvailableDates] = useState([]);
  const [timeSlots, setTimeSlots] = useState([]);
  
  // Generate available dates
  useEffect(() => {
    if (isOpen) {
      const dates = [];
      const today = new Date();
      
      for (let i = 0; i < 30; i++) {
        const date = new Date(today);
        date.setDate(today.getDate() + i);
        
        // Skip Sundays
        if (date.getDay() === 0) continue;
        
        dates.push({
          date: date.toISOString().split('T')[0],
          display: date.toLocaleDateString('en-NG', { 
            weekday: 'short',
            month: 'short',
            day: 'numeric'
          }),
          dayName: date.toLocaleDateString('en-NG', { weekday: 'long' })
        });
      }
      
      setAvailableDates(dates);
    }
  }, [isOpen]);
  
  // Generate time slots for selected date
  useEffect(() => {
    if (formData.date) {
      const slots = generateTimeSlots(formData.date);
      setTimeSlots(slots);
    }
  }, [formData.date]);
  
  const generateTimeSlots = (selectedDate) => {
    const date = new Date(selectedDate);
    const dayOfWeek = date.getDay();
    const isToday = selectedDate === new Date().toISOString().split('T')[0];
    
    // Working hours based on day
    const workingHours = websiteData.company.workingHoursDetailed;
    let startHour = 9, endHour = 18;
    
    switch(dayOfWeek) {
      case 0: // Sunday
        return [];
      case 6: // Saturday
        startHour = 9;
        endHour = 16;
        break;
      default: // Weekdays
        startHour = 8;
        endHour = 18;
    }
    
    // Generate 30-minute slots
    const slots = [];
    for (let hour = startHour; hour < endHour; hour++) {
      for (let minute of ['00', '30']) {
        // Skip if it's today and time has passed
        if (isToday) {
          const now = new Date();
          const slotTime = new Date(date);
          slotTime.setHours(hour, minute, 0, 0);
          if (slotTime < now) continue;
        }
        
        const timeString = `${hour.toString().padStart(2, '0')}:${minute}`;
        slots.push(timeString);
      }
    }
    
    return slots;
  };
  
  const handleDateSelect = (date) => {
    setFormData(prev => ({ ...prev, date, time: '' }));
  };
  
  const handleTimeSelect = (time) => {
    setFormData(prev => ({ ...prev, time }));
  };
  
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };
  
  const createGoogleCalendarLink = (aptId) => {
    const { name, email, phone, date, time, service, message } = formData;
    const [year, month, day] = date.split('-');
    const [hours, minutes] = time.split(':');
    
    // Format start and end times
    const startTime = `${year}${month}${day}T${hours.padStart(2, '0')}${minutes}00`;
    const endHour = (parseInt(hours) + 1).toString().padStart(2, '0');
    const endTime = `${year}${month}${day}T${endHour}${minutes}00`;
    
    // Create detailed description
    const eventDescription = `PATIENT DETAILS:
• Name: ${name}
• Phone: ${phone}
• Email: ${email || 'Not provided'}
• Preferred Contact: ${formData.preferredContact}

APPOINTMENT DETAILS:
• Service: ${service}
• Date: ${date}
• Time: ${time}
• Duration: 1 hour
• Appointment ID: ${aptId}

NOTES: ${message || 'None'}

Booked via ${websiteData.company.name} Website
Contact: ${websiteData.company.phone}`;
    
    // Create Google Calendar URL with clinic as attendee
    const params = new URLSearchParams({
      action: 'TEMPLATE',
      text: `Dental Appointment: ${service} - ${name}`,
      details: eventDescription,
      location: websiteData.company.address,
      dates: `${startTime}/${endTime}`,
      ctz: 'Africa/Lagos',
      // Add clinic's calendar email so they can easily add it
      add: websiteData.company.googleCalendarEmail || websiteData.company.email,
      src: websiteData.company.googleCalendarEmail || websiteData.company.email,
      trp: 'false'
    });
    
    return `https://calendar.google.com/calendar/r/eventedit?${params.toString()}`;
  };
  
  const generateWhatsAppMessage = (aptId) => {
    const googleCalendarLink = createGoogleCalendarLink(aptId);
    
    return `*NEW APPOINTMENT BOOKING - ${websiteData.company.name}*

📋 *Appointment ID:* ${aptId}
👤 *Patient:* ${formData.name}
📞 *Phone:* ${formData.phone}
📧 *Email:* ${formData.email || 'Not provided'}
🦷 *Service:* ${formData.service}
📅 *Date:* ${formData.date}
⏰ *Time:* ${formData.time}
📍 *Location:* ${websiteData.company.address}
📝 *Notes:* ${formData.message || 'None'}

📅 *ADD TO CALENDAR:*
${googleCalendarLink}

⬆️ Click the link above, then click "Save" to add to calendar ⬆️

Booked via ${websiteData.company.name} Website`;
  };
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    
    // Validation
    if (!formData.name || !formData.phone || !formData.date || !formData.time) {
      setError('Please fill in all required fields');
      setLoading(false);
      return;
    }
    
    // Generate appointment ID
    const aptId = `APT-${Date.now().toString().slice(-8)}`;
    setAppointmentId(aptId);
    
    try {
      // Send form data to Formspree
      const formDataToSend = new FormData();
      Object.entries({
        ...formData,
        appointmentId: aptId,
        timestamp: new Date().toISOString(),
        _subject: `New Appointment Booking: ${aptId}`,
        _replyto: formData.email || websiteData.company.email,
        _cc: websiteData.company.email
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
        setSuccess(true);
        
        // Generate WhatsApp message with calendar link
        const whatsappMessage = generateWhatsAppMessage(aptId);
        const whatsappUrl = `https://wa.me/${websiteData.company.whatsapp.replace(/\D/g, '')}?text=${encodeURIComponent(whatsappMessage)}`;
        
        // Open WhatsApp with the message
        setTimeout(() => {
          window.open(whatsappUrl, '_blank');
        }, 500);
        
      } else {
        throw new Error('Failed to submit form');
      }
    } catch (error) {
      setError('Failed to book appointment. Please try again or call us directly.');
    } finally {
      setLoading(false);
    }
  };
  
  const downloadICal = () => {
    const { name, email, phone, date, time, service, message } = formData;
    const [year, month, day] = date.split('-');
    const [hours, minutes] = time.split(':');
    
    const start = new Date(Date.UTC(year, month - 1, day, hours, minutes));
    const end = new Date(start.getTime() + 60 * 60 * 1000);
    
    const icalContent = `
BEGIN:VCALENDAR
VERSION:2.0
PRODID:-//SmileCraft Dental//Appointment Booking//EN
BEGIN:VEVENT
UID:${appointmentId}@smilecraftdental.ng
DTSTAMP:${new Date().toISOString().replace(/[-:]/g, '').split('.')[0]}Z
DTSTART:${start.toISOString().replace(/[-:]/g, '').split('.')[0]}Z
DTEND:${end.toISOString().replace(/[-:]/g, '').split('.')[0]}Z
SUMMARY:Dental Appointment: ${service}
DESCRIPTION:Patient: ${name}\\nPhone: ${phone}\\nEmail: ${email || 'Not provided'}\\nService: ${service}\\nNotes: ${message}
LOCATION:${websiteData.company.address}
ORGANIZER;CN="SmileCraft Dental":mailto:${websiteData.company.googleCalendarEmail}
STATUS:CONFIRMED
END:VEVENT
END:VCALENDAR
    `.trim();
    
    const blob = new Blob([icalContent], { type: 'text/calendar' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `appointment-${appointmentId}.ics`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
  };
  
  const resetForm = () => {
    setStep(1);
    setSuccess(false);
    setFormData({
      name: '',
      phone: '',
      email: '',
      date: '',
      time: '',
      service: service || '',
      message: '',
      preferredContact: 'phone'
    });
    onClose();
  };
  
  return (
    <Modal
      isOpen={isOpen}
      onRequestClose={onClose}
      className="modal"
      overlayClassName="overlay"
      contentLabel="Book Appointment"
    >
      <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-white border-b px-8 py-6 flex justify-between items-center">
          <div>
            <h2 className="text-2xl font-bold text-gray-800">Book Appointment</h2>
            <p className="text-gray-600">Step {step} of 2</p>
          </div>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 transition-colors"
            aria-label="Close"
          >
            <X size={24} />
          </button>
        </div>
        
        {/* Success State */}
        {success ? (
          <div className="p-8">
            <div className="text-center">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle className="w-12 h-12 text-green-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-2">Appointment Request Sent!</h3>
              <p className="text-gray-600 mb-6">
                We've received your appointment request and will contact you shortly to confirm.
              </p>
              
              {/* Appointment Details */}
              <div className="bg-gray-50 rounded-xl p-6 mb-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left">
                  <div>
                    <div className="text-sm text-gray-500">Appointment ID</div>
                    <div className="font-bold text-lg text-primary-600">{appointmentId}</div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-500">Date & Time</div>
                    <div className="font-semibold">{formData.date} at {formData.time}</div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-500">Service</div>
                    <div className="font-semibold">{formData.service}</div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-500">Patient</div>
                    <div className="font-semibold">{formData.name}</div>
                  </div>
                </div>
              </div>
              
              {/* Action Buttons */}
              <div className="space-y-3">
                <button
                  onClick={() => window.open(createGoogleCalendarLink(appointmentId), '_blank')}
                  className="w-full bg-blue-500 text-white py-3 rounded-lg font-semibold hover:bg-blue-600 transition-colors flex items-center justify-center"
                >
                  <Calendar className="w-5 h-5 mr-2" />
                  Add to Google Calendar
                </button>
                
                <button
                  onClick={downloadICal}
                  className="w-full border-2 border-gray-300 text-gray-700 py-3 rounded-lg font-semibold hover:bg-gray-50 transition-colors flex items-center justify-center"
                >
                  <Download className="w-5 h-5 mr-2" />
                  Download Calendar File
                </button>
                
                <button
                  onClick={resetForm}
                  className="w-full bg-primary-500 text-white py-3 rounded-lg font-semibold hover:bg-primary-600 transition-colors"
                >
                  Done
                </button>
              </div>
              
              <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                <div className="flex items-start">
                  <MessageCircle className="w-5 h-5 text-blue-600 mt-0.5 mr-2 flex-shrink-0" />
                  <div className="text-sm text-blue-700">
                    <strong>Note for Clinic:</strong> A WhatsApp message with the Google Calendar link has been sent to {websiteData.company.whatsapp}. 
                    Click the link in the message to add this appointment to the clinic's calendar.
                  </div>
                </div>
              </div>
              
              <p className="mt-6 text-sm text-gray-500">
                We'll contact you at <span className="font-semibold">{formData.phone}</span> to confirm your appointment.
              </p>
            </div>
          </div>
        ) : (
          /* Booking Form */
          <form onSubmit={handleSubmit} className="p-8">
            {error && (
              <div className="mb-6 bg-red-50 border border-red-200 rounded-lg p-4">
                <div className="flex items-center">
                  <AlertCircle className="w-5 h-5 text-red-600 mr-2" />
                  <span className="text-red-600">{error}</span>
                </div>
              </div>
            )}
            
            {/* Step Indicator */}
            <div className="flex mb-8">
              <div className={`flex-1 text-center ${step >= 1 ? 'text-primary-600' : 'text-gray-400'}`}>
                <div className={`w-10 h-10 rounded-full flex items-center justify-center mx-auto mb-2 ${step >= 1 ? 'bg-primary-100 text-primary-600' : 'bg-gray-100 text-gray-400'}`}>
                  1
                </div>
                <span className="text-sm font-medium">Date & Time</span>
              </div>
              <div className={`flex-1 text-center ${step === 2 ? 'text-primary-600' : 'text-gray-400'}`}>
                <div className={`w-10 h-10 rounded-full flex items-center justify-center mx-auto mb-2 ${step === 2 ? 'bg-primary-100 text-primary-600' : 'bg-gray-100 text-gray-400'}`}>
                  2
                </div>
                <span className="text-sm font-medium">Your Details</span>
              </div>
            </div>
            
            {step === 1 ? (
              <div className="space-y-8">
                {/* Date Selection */}
                <div>
                  <label className="flex items-center text-lg font-semibold text-gray-700 mb-4">
                    <Calendar size={20} className="mr-3" />
                    Select Date
                  </label>
                  <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-7 gap-2">
                    {availableDates.map((dateObj) => (
                      <button
                        key={dateObj.date}
                        type="button"
                        onClick={() => handleDateSelect(dateObj.date)}
                        className={`p-4 border rounded-xl text-center transition-all ${
                          formData.date === dateObj.date
                            ? 'bg-primary-500 text-white border-primary-500 shadow-lg'
                            : 'border-gray-200 hover:border-primary-500 hover:shadow-md'
                        }`}
                      >
                        <div className="text-xs font-medium opacity-80">{dateObj.dayName.substring(0, 3)}</div>
                        <div className="text-xl font-bold my-1">{dateObj.display.split(' ')[1]}</div>
                        <div className="text-xs">{dateObj.display.split(' ')[0]}</div>
                      </button>
                    ))}
                  </div>
                </div>
                
                {/* Time Selection */}
                {formData.date && (
                  <div>
                    <label className="flex items-center text-lg font-semibold text-gray-700 mb-4">
                      <Clock size={20} className="mr-3" />
                      Select Time
                    </label>
                    {timeSlots.length > 0 ? (
                      <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-2">
                        {timeSlots.map((time) => (
                          <button
                            key={time}
                            type="button"
                            onClick={() => handleTimeSelect(time)}
                            className={`p-3 border rounded-lg text-center transition-colors ${
                              formData.time === time
                                ? 'bg-primary-500 text-white border-primary-500'
                                : 'border-gray-200 hover:border-primary-500'
                            }`}
                          >
                            {time}
                          </button>
                        ))}
                      </div>
                    ) : (
                      <div className="text-center py-8 border-2 border-dashed border-gray-200 rounded-xl">
                        <Clock size={40} className="mx-auto text-gray-400 mb-4" />
                        <p className="text-gray-600">No available slots for this date</p>
                      </div>
                    )}
                  </div>
                )}
                
                {/* Next Button */}
                <div className="flex justify-end pt-4">
                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    disabled={!formData.date || !formData.time}
                    className={`px-8 py-3 rounded-lg font-semibold transition-colors ${
                      formData.date && formData.time
                        ? 'bg-primary-500 text-white hover:bg-primary-600'
                        : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                    }`}
                  >
                    Next: Your Details
                  </button>
                </div>
              </div>
            ) : (
              <div className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Name */}
                  <div>
                    <label className="flex items-center text-sm font-medium text-gray-700 mb-2">
                      <User size={16} className="mr-2" />
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleInputChange}
                      className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      placeholder="John Doe"
                    />
                  </div>
                  
                  {/* Phone */}
                  <div>
                    <label className="flex items-center text-sm font-medium text-gray-700 mb-2">
                      <Phone size={16} className="mr-2" />
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      placeholder="+234 812 345 6789"
                    />
                  </div>
                  
                  {/* Email */}
                  <div>
                    <label className="flex items-center text-sm font-medium text-gray-700 mb-2">
                      <Mail size={16} className="mr-2" />
                      Email Address
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      placeholder="john@example.com"
                    />
                  </div>
                  
                  {/* Service */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Service Interested In
                    </label>
                    <select
                      name="service"
                      value={formData.service}
                      onChange={handleInputChange}
                      className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    >
                      <option value="">Select a service</option>
                      {websiteData.services.map(s => (
                        <option key={s.id} value={s.title}>{s.title}</option>
                      ))}
                    </select>
                  </div>
                </div>
                
                {/* Contact Preference */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-3">
                    Preferred Contact Method
                  </label>
                  <div className="flex flex-wrap gap-4">
                    {['phone', 'whatsapp', 'email'].map(method => (
                      <label key={method} className="flex items-center cursor-pointer">
                        <input
                          type="radio"
                          name="preferredContact"
                          value={method}
                          checked={formData.preferredContact === method}
                          onChange={handleInputChange}
                          className="sr-only"
                        />
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center mr-3 ${
                          formData.preferredContact === method
                            ? 'bg-primary-500 text-white'
                            : 'bg-gray-100 text-gray-600'
                        }`}>
                          {method === 'phone' && <Phone size={20} />}
                          {method === 'whatsapp' && 'WA'}
                          {method === 'email' && <Mail size={20} />}
                        </div>
                        <span className="capitalize">{method}</span>
                      </label>
                    ))}
                  </div>
                </div>
                
                {/* Additional Notes */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Additional Notes (Optional)
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    rows="3"
                    className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    placeholder="Any specific concerns, allergies, or requirements?"
                  />
                </div>
                
                {/* Info Note */}
                <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
                  <div className="flex items-start">
                    <MessageCircle className="w-5 h-5 text-blue-600 mt-0.5 mr-2 flex-shrink-0" />
                    <div>
                      <p className="text-sm text-blue-700">
                        <strong>Note:</strong> We'll send a WhatsApp message to the clinic with a Google Calendar link. 
                        The clinic staff can click the link to add your appointment to their calendar. 
                        For immediate assistance, call us at {websiteData.company.phone}.
                      </p>
                    </div>
                  </div>
                </div>
                
                {/* Form Actions */}
                <div className="flex justify-between pt-4">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="px-6 py-3 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
                  >
                    Back
                  </button>
                  <button
                    type="submit"
                    disabled={loading}
                    className="px-8 py-3 bg-primary-500 text-white rounded-lg font-semibold hover:bg-primary-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {loading ? (
                      <div className="flex items-center">
                        <div className="spinner w-5 h-5 border-2 border-white border-t-transparent rounded-full mr-2"></div>
                        Booking...
                      </div>
                    ) : 'Confirm Appointment'}
                  </button>
                </div>
              </div>
            )}
          </form>
        )}
      </div>
      
      <style jsx>{`
        .overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background-color: rgba(0, 0, 0, 0.5);
          display: flex;
          justify-content: center;
          align-items: center;
          z-index: 1000;
          padding: 1rem;
          animation: fadeIn 0.2s ease-out;
        }
        
        .modal {
          background: white;
          border-radius: 1rem;
          max-width: 42rem;
          width: 100%;
          max-height: 90vh;
          overflow-y: auto;
          position: relative;
          animation: slideUp 0.3s ease-out;
        }
        
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        
        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .spinner {
          animation: spin 1s linear infinite;
        }
        
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
    </Modal>
  );
};

export default BookingModal;