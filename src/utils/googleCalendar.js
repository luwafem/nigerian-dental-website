/**
 * Google Calendar Integration Utilities
 * Simple and effective way to integrate with Google Calendar for appointment booking
 */

import { websiteData } from '../config/websiteData';

/**
 * Generate Google Calendar event URL for appointment booking
 * This opens Google Calendar with pre-filled event details
 */
export const createGoogleCalendarLink = (appointmentData) => {
  const {
    name,
    email,
    phone,
    date,
    time,
    service,
    notes = '',
    appointmentId = ''
  } = appointmentData;
  
  // Format date for Google Calendar (YYYYMMDDTHHMMSSZ)
  const [year, month, day] = date.split('-');
  const [hours, minutes] = time.split(':');
  
  // Create start and end times (1 hour appointment)
  const startTime = `${year}${month}${day}T${hours}${minutes}00`;
  const endHour = parseInt(hours) + 1;
  const endTime = `${year}${month}${day}T${endHour.toString().padStart(2, '0')}${minutes}00`;
  
  // Create event details
  const eventTitle = `Dental Appointment: ${service}`;
  const eventDescription = `
Patient Information:
• Name: ${name}
• Phone: ${phone}
• Email: ${email || 'Not provided'}
• Preferred Contact: ${appointmentData.preferredContact || 'Phone'}

Appointment Details:
• Service: ${service}
• Date: ${date}
• Time: ${time}
• Duration: 1 hour
• Appointment ID: ${appointmentId}

Notes: ${notes}

Booked via ${websiteData.company.name} Website
  `.trim();
  
  // Google Calendar URL parameters
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: eventTitle,
    details: eventDescription,
    location: websiteData.company.address,
    dates: `${startTime}/${endTime}`,
    ctz: 'Africa/Lagos',
    add: websiteData.company.googleCalendarEmail || websiteData.company.email,
    src: websiteData.company.googleCalendarEmail || websiteData.company.email,
    trp: 'false'
  });
  
  return `https://calendar.google.com/calendar/r/eventedit?${params.toString()}`;
};

/**
 * Create iCal (.ics) file for calendar download
 */
export const createICalEvent = (appointmentData) => {
  const { name, email, phone, date, time, service, notes = '', appointmentId = '' } = appointmentData;
  const [year, month, day] = date.split('-');
  const [hours, minutes] = time.split(':');
  
  const start = new Date(Date.UTC(year, month - 1, day, hours, minutes));
  const end = new Date(start.getTime() + 60 * 60 * 1000); // 1 hour duration
  
  // Format dates for iCal
  const formatDate = (date) => {
    return date.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
  };
  
  const icalContent = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//SmileCraft Dental//Appointment Booking//EN',
    'BEGIN:VEVENT',
    `UID:${appointmentId || Date.now()}@smilecraftdental.ng`,
    `DTSTAMP:${formatDate(new Date())}`,
    `DTSTART:${formatDate(start)}`,
    `DTEND:${formatDate(end)}`,
    `SUMMARY:Dental Appointment: ${service}`,
    `DESCRIPTION:Patient: ${name}\\nPhone: ${phone}\\nEmail: ${email || 'Not provided'}\\nService: ${service}\\nNotes: ${notes}\\nAppointment ID: ${appointmentId}`,
    `LOCATION:${websiteData.company.address}`,
    `ORGANIZER;CN="${websiteData.company.name}":mailto:${websiteData.company.googleCalendarEmail || websiteData.company.email}`,
    'STATUS:CONFIRMED',
    'BEGIN:VALARM',
    'TRIGGER:-PT30M',
    'ACTION:DISPLAY',
    'DESCRIPTION:Reminder: Dental Appointment',
    'END:VALARM',
    'END:VEVENT',
    'END:VCALENDAR'
  ].join('\r\n');
  
  return icalContent;
};

/**
 * Generate available time slots based on clinic working hours
 */
export const generateAvailableTimeSlots = (selectedDate) => {
  const date = new Date(selectedDate);
  const dayOfWeek = date.getDay(); // 0 = Sunday, 1 = Monday, etc.
  const isToday = selectedDate === new Date().toISOString().split('T')[0];
  
  // Get working hours for this day
  const workingHours = websiteData.company.workingHoursDetailed;
  let slots = [];
  
  switch(dayOfWeek) {
    case 0: // Sunday - Emergency only
      return [];
    case 6: // Saturday
      slots = generateSlots(9, 16, 30);
      break;
    default: // Monday - Friday
      slots = generateSlots(8, 18, 30);
  }
  
  // Remove past slots if it's today
  if (isToday) {
    const now = new Date();
    const currentHour = now.getHours();
    const currentMinute = now.getMinutes();
    
    return slots.filter(slot => {
      const [hour, minute] = slot.split(':').map(Number);
      return hour > currentHour || (hour === currentHour && minute > currentMinute);
    });
  }
  
  return slots;
};

/**
 * Helper function to generate time slots
 */
const generateSlots = (startHour, endHour, interval) => {
  const slots = [];
  
  for (let hour = startHour; hour < endHour; hour++) {
    for (let minute = 0; minute < 60; minute += interval) {
      const timeString = `${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`;
      slots.push(timeString);
    }
  }
  
  return slots;
};

/**
 * Send appointment data to Formspree
 */
export const sendAppointmentToFormspree = async (appointmentData) => {
  const formData = new FormData();
  
  // Add all appointment data
  Object.entries(appointmentData).forEach(([key, value]) => {
    formData.append(key, value);
  });
  
  // Add metadata
  formData.append('_subject', `New Dental Appointment: ${appointmentData.appointmentId || 'No ID'}`);
  formData.append('_replyto', appointmentData.email || websiteData.company.email);
  formData.append('_cc', websiteData.company.email);
  formData.append('source', 'website_booking');
  formData.append('timestamp', new Date().toISOString());
  
  try {
    const response = await fetch(`https://formspree.io/f/${websiteData.company.formspreeId}`, {
      method: 'POST',
      body: formData,
      headers: {
        'Accept': 'application/json'
      }
    });
    
    return await response.json();
  } catch (error) {
    console.error('Error sending to Formspree:', error);
    throw error;
  }
};

/**
 * Generate WhatsApp booking message
 */
export const generateWhatsAppMessage = (appointmentData) => {
  const { name, phone, email, date, time, service, notes, appointmentId } = appointmentData;
  
  const message = `
*New Dental Appointment Booking*

👤 *Patient Details:*
• Name: ${name}
• Phone: ${phone}
• Email: ${email || 'Not provided'}

🦷 *Appointment Details:*
• Service: ${service}
• Date: ${date}
• Time: ${time}
• Appointment ID: ${appointmentId}

📝 *Notes:* ${notes || 'None'}

Booked via ${websiteData.company.name} Website
  `.trim();
  
  return encodeURIComponent(message);
};

/**
 * Validate appointment data
 */
export const validateAppointmentData = (data) => {
  const errors = [];
  
  if (!data.name || data.name.trim().length < 2) {
    errors.push('Please enter a valid name');
  }
  
  if (!data.phone || !/^[\+]?[0-9\s\-\(\)]{10,}$/.test(data.phone)) {
    errors.push('Please enter a valid phone number');
  }
  
  if (!data.date) {
    errors.push('Please select a date');
  }
  
  if (!data.time) {
    errors.push('Please select a time');
  }
  
  if (!data.service) {
    errors.push('Please select a service');
  }
  
  return errors;
};

/**
 * Get Nigerian public holidays (for date blocking)
 * This is a simplified version - in production, you might want to use an API
 */
export const getNigerianPublicHolidays = (year = new Date().getFullYear()) => {
  return [
    `${year}-01-01`, // New Year's Day
    `${year}-05-01`, // Workers' Day
    `${year}-06-12`, // Democracy Day
    `${year}-10-01`, // Independence Day
    `${year}-12-25`, // Christmas Day
    `${year}-12-26`, // Boxing Day
  ];
};

/**
 * Check if a date is available for booking
 */
export const isDateAvailable = (dateString) => {
  const date = new Date(dateString);
  const dayOfWeek = date.getDay();
  
  // Clinic is closed on Sundays
  if (dayOfWeek === 0) return false;
  
  // Check if it's a public holiday
  const holidays = getNigerianPublicHolidays(date.getFullYear());
  if (holidays.includes(dateString)) return false;
  
  // Check if date is in the past
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  if (date < today) return false;
  
  // Check if date is within booking window (next 90 days)
  const maxDate = new Date();
  maxDate.setDate(today.getDate() + 90);
  if (date > maxDate) return false;
  
  return true;
};