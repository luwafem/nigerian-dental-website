export const websiteData = {
  // Company Information
  company: {
    name: "SmileCraft Dental linic",
    tagline: "Your Perfect Smile, Our Commitment",
    description: "Premium dental clinic in Lagos, Nigeria offering cosmetic dentistry, dental implants, teeth whitening, and comprehensive oral care services with state-of-the-art technology and experienced professionals.",
    
    // Contact Information
    address: "123 Victoria Island, Lagos, Nigeria",
    phone: "+234 812 345 6789",
    email: "info@smilecraftdental.ng",
    whatsapp: "+2348123456789",
    emergencyPhone: "+234 708 765 4321",
    
    // Working Hours
    workingHours: "Monday - Friday: 8:00 AM - 6:00 PM | Saturday: 9:00 AM - 4:00 PM | Sunday: Emergency Only",
    workingHoursDetailed: {
      monday: { open: "08:00", close: "18:00" },
      tuesday: { open: "08:00", close: "18:00" },
      wednesday: { open: "08:00", close: "18:00" },
      thursday: { open: "08:00", close: "18:00" },
      friday: { open: "08:00", close: "18:00" },
      saturday: { open: "09:00", close: "16:00" },
      sunday: "Emergency Only"
    },
    
    // Google Calendar Integration
    googleCalendarEmail: "tasknigeria@gmail.com",
    appointmentDuration: 60, // minutes
    
    // Formspree for notifications
    formspreeId: process.env.REACT_APP_FORMSPREE_ID || "xdalkgvw"
  },
  
  // SEO Configuration
  seo: {
    defaultTitle: "SmileCraft Dental Clinic | Premium Dental Care in Lagos, Nigeria",
    defaultDescription: "Top-rated dental clinic in Lagos offering cosmetic dentistry, dental implants, teeth whitening, orthodontics, and comprehensive oral care services. Book your appointment today.",
    keywords: "dental clinic Lagos, cosmetic dentistry Nigeria, dental implants Lagos, teeth whitening Nigeria, orthodontics Lagos, root canal treatment, pediatric dentistry Lagos, emergency dentist Lagos",
    siteUrl: process.env.REACT_APP_SITE_URL || "https://smilecraftdental.ng",
    ogImage: "/og-image.jpg",
    twitterHandle: "@SmileCraftDental",
    locale: "en_NG"
  },
  
  // Social Media Links
  social: {
    facebook: "https://facebook.com/smilecraftdental",
    instagram: "https://instagram.com/smilecraftdental",
    twitter: "https://twitter.com/smilecraftdental",
    linkedin: "https://linkedin.com/company/smilecraftdental",
    youtube: "https://youtube.com/c/smilecraftdental"
  },
  
  // Navigation Menu
  navItems: [
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    { name: "About Us", path: "/about" },
    { name: "Contact", path: "/contact" }
  ],
  
  // Key Features/Benefits
  features: [
    {
      icon: "⚕️",
      title: "Expert Dentists",
      description: "Our team of certified dental professionals with 15+ years of combined experience"
    },
    {
      icon: "🦷",
      title: "Advanced Technology",
      description: "State-of-the-art equipment including digital X-rays and laser dentistry"
    },
    {
      icon: "😊",
      title: "Pain-Free Treatment",
      description: "Comfortable procedures with minimal discomfort and anxiety-free environment"
    },
    {
      icon: "💎",
      title: "Premium Materials",
      description: "High-quality, durable materials for long-lasting dental solutions"
    },
    {
      icon: "⏰",
      title: "Flexible Hours",
      description: "Open 6 days a week with emergency services available 24/7"
    },
    {
      icon: "💰",
      title: "Affordable Plans",
      description: "Flexible payment options and insurance acceptance"
    }
  ],
  
  // Services List
  services: [
    {
      id: "cosmetic-dentistry",
      title: "Cosmetic Dentistry",
      description: "Transform your smile with veneers, bonding, and smile makeovers",
      icon: "😁",
      featured: true,
      duration: "1-3 visits",
      price: "From ₦50,000",
      details: {
        description: "Our cosmetic dentistry services focus on improving the appearance of your smile using advanced techniques and high-quality materials.",
        procedures: [
          "Dental Veneers",
          "Teeth Bonding",
          "Smile Makeovers",
          "Gum Contouring",
          "Dental Crowns"
        ],
        benefits: [
          "Enhanced smile aesthetics",
          "Improved confidence",
          "Minimal discomfort",
          "Long-lasting results",
          "Natural appearance"
        ]
      }
    },
    {
      id: "dental-implants",
      title: "Dental Implants",
      description: "Permanent solution for missing teeth with natural look and feel",
      icon: "🦷",
      featured: true,
      duration: "3-6 months",
      price: "From ₦150,000",
      details: {
        description: "We provide high-quality dental implants that function and look like natural teeth, using 3D imaging for precise placement.",
        procedures: [
          "Single Tooth Implants",
          "Multiple Implants",
          "Full Mouth Reconstruction",
          "Implant-Supported Dentures"
        ],
        benefits: [
          "Permanent tooth replacement",
          "Preserves jaw bone",
          "Natural look and feel",
          "Long-term solution",
          "Improved chewing ability"
        ]
      }
    },
    {
      id: "teeth-whitening",
      title: "Teeth Whitening",
      description: "Professional whitening for a brighter, more confident smile",
      icon: "✨",
      featured: true,
      duration: "1-2 hours",
      price: "From ₦25,000",
      details: {
        description: "Safe and effective teeth whitening treatments that can brighten your smile by several shades in just one visit.",
        procedures: [
          "In-Office Whitening",
          "Take-Home Kits",
          "Laser Teeth Whitening",
          "Custom Trays"
        ],
        benefits: [
          "Immediate results",
          "Safe for enamel",
          "Customized treatment",
          "Professional supervision",
          "Stain removal"
        ]
      }
    },
    {
      id: "orthodontics",
      title: "Orthodontics",
      description: "Braces and aligners for perfect teeth alignment and bite correction",
      icon: "👄",
      featured: false,
      duration: "12-24 months",
      price: "From ₦100,000",
      details: {
        description: "We offer traditional braces, ceramic braces, and clear aligners to correct teeth alignment issues for all ages.",
        procedures: [
          "Traditional Metal Braces",
          "Ceramic Braces",
          "Invisalign Clear Aligners",
          "Retainers",
          "Space Maintainers"
        ],
        benefits: [
          "Improved bite",
          "Enhanced oral health",
          "Straighter smile",
          "Custom treatment plans",
          "Boosted self-esteem"
        ]
      }
    },
    {
      id: "root-canal",
      title: "Root Canal Treatment",
      description: "Save your natural teeth with painless, advanced root canal therapy",
      icon: "⚕️",
      featured: false,
      duration: "1-2 visits",
      price: "From ₦40,000",
      details: {
        description: "Advanced root canal therapy to save infected teeth using rotary endodontics for faster, more comfortable treatment.",
        procedures: [
          "Single Visit RCT",
          "Multi-Visit RCT",
          "Retreatment",
          "Apicoectomy"
        ],
        benefits: [
          "Saves natural teeth",
          "Pain-free procedure",
          "Prevents extraction",
          "Restores function",
          "Quick recovery"
        ]
      }
    },
    {
      id: "pediatric-dentistry",
      title: "Pediatric Dentistry",
      description: "Specialized, gentle dental care for children of all ages",
      icon: "👶",
      featured: false,
      duration: "30-60 minutes",
      price: "From ₦15,000",
      details: {
        description: "Child-friendly dental care focusing on prevention, education, and gentle treatment in a welcoming environment.",
        procedures: [
          "Dental Checkups",
          "Fluoride Treatment",
          "Dental Sealants",
          "Fillings for Children",
          "Emergency Care"
        ],
        benefits: [
          "Child-friendly environment",
          "Preventive care focus",
          "Gentle approach",
          "Early habit correction",
          "Positive experiences"
        ]
      }
    },
    {
      id: "dental-checkup",
      title: "Dental Checkup & Cleaning",
      description: "Comprehensive oral examination and professional hygiene cleaning",
      icon: "🩺",
      featured: false,
      duration: "45-60 minutes",
      price: "From ₦10,000",
      details: {
        description: "Regular dental checkups and professional cleaning to maintain optimal oral health and prevent dental issues.",
        procedures: [
          "Comprehensive Examination",
          "Professional Cleaning",
          "Oral Cancer Screening",
          "X-rays (if needed)",
          "Oral Hygiene Education"
        ],
        benefits: [
          "Early problem detection",
          "Professional cleaning",
          "Oral health education",
          "Preventive care",
          "Fresh breath"
        ]
      }
    },
    {
      id: "emergency-dentistry",
      title: "Emergency Dentistry",
      description: "Immediate care for dental emergencies and urgent dental issues",
      icon: "🚨",
      featured: false,
      duration: "As needed",
      price: "Emergency fee + treatment",
      details: {
        description: "24/7 emergency dental care for toothaches, broken teeth, dental trauma, and other urgent dental issues.",
        procedures: [
          "Toothache Relief",
          "Broken Tooth Repair",
          "Knocked-Out Tooth",
          "Dental Trauma Care",
          "Abscess Treatment"
        ],
        benefits: [
          "24/7 availability",
          "Quick pain relief",
          "Immediate treatment",
          "Emergency hotline",
          "Expert care"
        ]
      }
    }
  ],
  
  // Team Members
  team: [
    {
      id: "dr-adeola",
      name: "Dr. Adeola Bello",
      position: "Chief Dental Surgeon",
      qualification: "BDS, MSc (Dental Surgery), Fellow ICOI",
      experience: "15+ years",
      specialization: "Cosmetic Dentistry & Implants",
      bio: "Dr. Bello specializes in cosmetic dentistry with advanced training from the United Kingdom. She is passionate about creating beautiful, natural-looking smiles and has performed over 5,000 successful dental procedures.",
      education: [
        "Bachelor of Dental Surgery - University of Lagos",
        "MSc Dental Surgery - University of London",
        "Fellowship - International Congress of Oral Implantologists"
      ],
      image: "/team/dr-adeola.jpg"
    },
    {
      id: "dr-chinedu",
      name: "Dr. Chinedu Okoro",
      position: "Orthodontist",
      qualification: "BDS, MOrth RCSEd",
      experience: "10+ years",
      specialization: "Braces & Aligners",
      bio: "Dr. Okoro is an expert in orthodontic treatments with a gentle approach. Certified in Invisalign and modern orthodontic techniques, he has helped hundreds of patients achieve their perfect smile.",
      education: [
        "Bachelor of Dental Surgery - University of Nigeria",
        "Master of Orthodontics - Royal College of Surgeons",
        "Invisalign Certified Provider"
      ],
      image: "/team/dr-chinedu.jpg"
    },
    {
      id: "dr-funmi",
      name: "Dr. Funmi Adeyemi",
      position: "Pediatric Dentist",
      qualification: "BDS, Pedo Cert, MPAED",
      experience: "8+ years",
      specialization: "Children's Dentistry",
      bio: "Dr. Adeyemi specializes in making dental visits fun and stress-free for children. Trained in behavior management techniques, she creates positive dental experiences for young patients.",
      education: [
        "Bachelor of Dental Surgery - University of Ibadan",
        "Pediatric Dentistry Certificate",
        "Member - Nigerian Association of Pediatric Dentistry"
      ],
      image: "/team/dr-funmi.jpg"
    }
  ],
  
  // Testimonials
  testimonials: [
    {
      id: 1,
      name: "Mr. Tunde Williams",
      role: "Business Executive",
      content: "After years of discomfort with dentures, I got dental implants at SmileCraft. The transformation is amazing! I can eat, smile, and speak with confidence again. The care I received was exceptional.",
      rating: 5,
      date: "2023-10-15",
      service: "Dental Implants",
      image: "/testimonials/tunde.jpg"
    },
    {
      id: 2,
      name: "Mrs. Adaobi Nwosu",
      role: "Bank Manager",
      content: "Professional, clean, and efficient service. My teeth whitening treatment gave me the bright smile I've always wanted without any sensitivity. Highly recommended!",
      rating: 5,
      date: "2023-11-22",
      service: "Teeth Whitening",
      image: "/testimonials/adaobi.jpg"
    },
    {
      id: 3,
      name: "Miss Chidinma Okeke",
      role: "University Student",
      content: "I completed my Invisalign treatment and couldn't be happier with the results. The team was supportive throughout my journey. My smile is perfect now!",
      rating: 5,
      date: "2023-09-05",
      service: "Orthodontics",
      image: "/testimonials/chidinma.jpg"
    },
    {
      id: 4,
      name: "Mr. Yusuf Mohammed",
      role: "Entrepreneur",
      content: "I was terrified of root canals, but the team made the process painless and comfortable. Saved my tooth and relieved my pain. Thank you!",
      rating: 4,
      date: "2023-12-10",
      service: "Root Canal Treatment",
      image: "/testimonials/yusuf.jpg"
    }
  ],
  
  // FAQ Section
  faq: [
    {
      question: "Do you accept dental insurance?",
      answer: "Yes, we accept most major dental insurance plans including NHIS, Hygeia HMO, and others. Please bring your insurance card to your appointment, and our staff will assist with verification and claims processing."
    },
    {
      question: "How often should I visit the dentist?",
      answer: "We recommend dental checkups and cleanings every 6 months for optimal oral health. However, some patients may need more frequent visits based on their specific dental needs and conditions."
    },
    {
      question: "Do you offer payment plans?",
      answer: "Yes, we offer flexible payment plans for major treatments. We accept various payment methods including cash, debit/credit cards, bank transfers, and also work with financing partners for extended payment options."
    },
    {
      question: "Is teeth whitening safe?",
      answer: "Yes, when performed by dental professionals, teeth whitening is safe and effective. We use approved whitening agents and protect your gums during the procedure to ensure safety and minimize sensitivity."
    },
    {
      question: "How long do dental implants last?",
      answer: "With proper care, dental implants can last a lifetime. They require the same care as natural teeth: regular brushing, flossing, and dental checkups. The success rate of dental implants is over 95%."
    },
    {
      question: "Do you treat dental emergencies?",
      answer: "Yes, we provide 24/7 emergency dental care. Call our emergency hotline at +234 708 765 4321 for immediate assistance with toothaches, broken teeth, dental trauma, or other urgent dental issues."
    },
    {
      question: "What safety measures do you have in place?",
      answer: "We follow strict sterilization protocols, use disposable materials when possible, and maintain a clean, hygienic environment. Our equipment is regularly sterilized, and we adhere to all recommended safety guidelines."
    },
    {
      question: "Can children visit your clinic?",
      answer: "Absolutely! We have a dedicated pediatric dentist and a child-friendly environment. We recommend children have their first dental visit by age 1 or within 6 months of their first tooth appearing."
    }
  ],
  
  // Clinic Gallery Images
  gallery: [
    { id: 1, src: "/gallery/clinic-1.jpg", alt: "Modern Dental Clinic Reception" },
    { id: 2, src: "/gallery/clinic-2.jpg", alt: "Treatment Room with Advanced Equipment" },
    { id: 3, src: "/gallery/clinic-3.jpg", alt: "Sterilization Area" },
    { id: 4, src: "/gallery/clinic-4.jpg", alt: "Waiting Area" },
    { id: 5, src: "/gallery/clinic-5.jpg", alt: "Digital X-ray Room" },
    { id: 6, src: "/gallery/clinic-6.jpg", alt: "Pediatric Dentistry Room" }
  ],
  
  // Awards & Recognition
  awards: [
    { name: "Best Dental Clinic Lagos 2023", issuer: "Lagos Healthcare Awards" },
    { name: "Excellence in Patient Care 2022", issuer: "Nigerian Dental Association" },
    { name: "Top Cosmetic Dentistry Provider", issuer: "Naija Smile Awards" },
    { name: "COVID Safety Certified", issuer: "Lagos State Ministry of Health" }
  ],
  
  // Partnership & Affiliations
  affiliations: [
    { name: "Nigerian Dental Association", logo: "/affiliations/nda.png" },
    { name: "Medical and Dental Council of Nigeria", logo: "/affiliations/mdcn.png" },
    { name: "International Congress of Oral Implantologists", logo: "/affiliations/icoi.png" },
    { name: "Lagos State Ministry of Health", logo: "/affiliations/lagos-health.png" }
  ]
};