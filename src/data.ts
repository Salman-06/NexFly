import { Service, Destination, Testimonial, SuccessStory, BlogPost, FAQItem } from "./types";

export const SERVICES_DATA: Service[] = [
  {
    id: "work-permit",
    title: "Work Permit",
    description: "Secure legal employment abroad with certified LMIA, Skilled Worker sponsorships, and employer-specific work permits.",
    icon: "Briefcase",
    category: "work",
    highlights: ["Sponsorship Matching", "LMIA Filings", "Corporate Intakes"]
  },
  {
    id: "study-visa",
    title: "Study Visa",
    description: "Apply to top-tier universities in Canada, the UK, and Germany with complete offer letter and visa support.",
    icon: "GraduationCap",
    category: "study",
    highlights: ["Scholarship Guidance", "GIC Assistance", "Admissions Support"]
  },
  {
    id: "permanent-residency",
    title: "Permanent Residency",
    description: "Express Entry, PNP, and GSM subclass pathways designed to secure your long-term future and citizenship abroad.",
    icon: "ShieldCheck",
    category: "other",
    highlights: ["EE Profile Building", "CRS Optimization", "PNP Direct Nominations"]
  },
  {
    id: "tourist-visa",
    title: "Tourist Visa",
    description: "Fast-tracked visitor and business visas with comprehensive travel itineraries and strong financial drafting.",
    icon: "Compass",
    category: "other",
    highlights: ["Covering Letters", "Itinerary Planning", "Financial Proof Drafting"]
  },
  {
    id: "investor-visa",
    title: "Investor Visa",
    description: "High-net-worth residency by investment schemes including Golden Visas and Innovator Founder pathways.",
    icon: "Coins",
    category: "invest",
    highlights: ["Wealth Source Verification", "Business Plan Drafting", "Direct PR pathways"]
  },
  {
    id: "ielts-coaching",
    title: "IELTS & PTE Coaching",
    description: "Ace your language proficiency requirements with our structured, certified high-band training modules.",
    icon: "Languages",
    category: "other",
    highlights: ["Certified Trainers", "Mock Tests Mockups", "Personal Band Analysis"]
  },
  {
    id: "german-language",
    title: "German Language Prep",
    description: "Learn German up to B2/C1 levels with specialized modules for the Opportunity Card and Job Seeker paths.",
    icon: "BookOpen",
    category: "other",
    highlights: ["Goethe Exam Syllabus", "A1 to B2 Batches", "Spoken German Sessions"]
  },
  {
    id: "consultation",
    title: "Elite Consultation",
    description: "1-on-1 private strategy assessment with RCIC & MARA certified immigration counselors.",
    icon: "UserCheck",
    category: "other",
    highlights: ["Regulatory Auditing", "Alternative Path Mapping", "Immediate Assessment"]
  }
];

export const DESTINATIONS_DATA: Destination[] = [
  {
    id: "canada",
    name: "Canada",
    tagline: "The Land of Endless Horizons",
    capital: "Ottawa",
    language: "English / French",
    processingTime: "4 - 8 Months",
    successRate: "98.5%",
    bgImage: "https://images.unsplash.com/photo-1507608869274-d3177c8bb4c7?auto=format&fit=crop&w=800&q=80",
    description: "Canada remains the premier migration hub with diverse Express Entry programs, Provincial Nominee Programs, and rewarding family sponsorship options.",
    popularPaths: ["Express Entry (FSW)", "Provincial Nomination (PNP)", "Direct Student Stream (SDS)"]
  },
  {
    id: "australia",
    name: "Australia",
    tagline: "Unparalleled Quality of Life",
    capital: "Canberra",
    language: "English",
    processingTime: "6 - 10 Months",
    successRate: "97.8%",
    bgImage: "https://images.unsplash.com/photo-1523482596112-99d82e109187?auto=format&fit=crop&w=800&q=80",
    description: "With its robust GSM points grid and outstanding climate, Australia offers unparalleled professional growth for tech, engineering, and healthcare experts.",
    popularPaths: ["Skilled Independent (Subclass 189)", "Skilled Nominated (Subclass 190)", "Regional Work (Subclass 491)"]
  },
  {
    id: "germany",
    name: "Germany",
    tagline: "Europe's Powerhouse Economy",
    capital: "Berlin",
    language: "German / English",
    processingTime: "2 - 4 Months",
    successRate: "96.4%",
    bgImage: "https://images.unsplash.com/photo-1467269204594-9661b134dd2b?auto=format&fit=crop&w=800&q=80",
    description: "Under the new Opportunity Card system, skilled workers can move to Germany to seek employment with simplified work authorization requirements.",
    popularPaths: ["Opportunity Card (Chancenkarte)", "EU Blue Card", "National Student Visa"]
  },
  {
    id: "united-kingdom",
    name: "United Kingdom",
    tagline: "Legacy & Global Innovation",
    capital: "London",
    language: "English",
    processingTime: "3 - 5 Months",
    successRate: "98.1%",
    bgImage: "https://images.unsplash.com/photo-1513635269975-59663e0ca1ad?auto=format&fit=crop&w=800&q=80",
    description: "The UK is a leading global center. Secure sponsored employment with the Skilled Worker route or graduate opportunities through the Tier 4 system.",
    popularPaths: ["Skilled Worker Visa", "Innovator Founder Route", "Graduate Route / Student Visa"]
  },
  {
    id: "singapore",
    name: "Singapore",
    tagline: "Asia's Premier Financial Hub",
    capital: "Singapore",
    language: "English / Malay",
    processingTime: "3 - 6 Months",
    successRate: "95.9%",
    bgImage: "https://images.unsplash.com/photo-1525625293386-3f8f99389edd?auto=format&fit=crop&w=800&q=80",
    description: "Highly structured investment and corporate migration options for business executives, innovators, and family offices seeking high safety and tax benefits.",
    popularPaths: ["Employment Pass (EP)", "EntrePass", "Global Investor Programme (GIP)"]
  },
  {
    id: "europe",
    name: "Europe",
    tagline: "Cultural Heritage & Free Borders",
    capital: "Brussels (EU)",
    language: "French / Spanish / Italian",
    processingTime: "3 - 7 Months",
    successRate: "97.2%",
    bgImage: "https://images.unsplash.com/photo-1486299267070-83823f5448dd?auto=format&fit=crop&w=800&q=80",
    description: "Acquire citizenship or residency in Spain, Portugal, Greece, or Malta through attractive Golden Visa real estate or digital nomad programs.",
    popularPaths: ["Golden Visa Programmes", "Schengen National Nomad Visas", "EU Intra-Company Transfers"]
  }
];

export const TESTIMONIALS_DATA: Testimonial[] = [
  {
    id: "testimonial-1",
    name: "Priyanka Sharma",
    role: "Senior Software Architect",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80",
    rating: 5,
    content: "NexFLY turned my Express Entry dream into reality. Their documentation team is meticulous. Within 6 months of CRS assessment, I had my PR approval letter! Absolute professionals.",
    visaType: "Permanent Residency",
    country: "Canada",
    flag: "🇨🇦"
  },
  {
    id: "testimonial-2",
    name: "Rahul Verma",
    role: "Data Science Graduate",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80",
    rating: 5,
    content: "My study visa for TU Munich was approved in just 3 weeks! The team assisted me with student block accounts, university interviews, and visa SOP drafts. I highly recommend them.",
    visaType: "Study Visa",
    country: "Germany",
    flag: "🇩🇪"
  },
  {
    id: "testimonial-3",
    name: "Amanpreet Singh",
    role: "Civil Engineer & Entrepreneur",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80",
    rating: 5,
    content: "Excellent advisory on Australia's Subclass 189 Skilled Visa. Their MARA certified agents are highly knowledgeable and handled our profile evaluation with exceptional precision.",
    visaType: "Skilled Migration",
    country: "Australia",
    flag: "🇦🇺"
  }
];

export const SUCCESS_STORIES_DATA: SuccessStory[] = [
  {
    id: "story-1",
    name: "Meera & Family",
    visaType: "Canada Express Entry (PR)",
    country: "Canada",
    flag: "🇨🇦",
    quote: "Securing Canadian Permanent Residency felt intimidating at first, but NexFLY’s step-by-step guidance made the documentation stress-free and smooth.",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=500&q=80",
    timeline: "Approved in 5 Months"
  },
  {
    id: "story-2",
    name: "Dr. Adrian Hoffmann",
    visaType: "EU Blue Card (Medical)",
    country: "Germany",
    flag: "🇩🇪",
    quote: "With NexFLY's guidance, I cleared my German licensing evaluation, translation audits, and work permit processing seamlessly.",
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=500&q=80",
    timeline: "Approved in 3 Months"
  },
  {
    id: "story-3",
    name: "Vikram & Shashi Goel",
    visaType: "Subclass 188B Investor",
    country: "Australia",
    flag: "🇦🇺",
    quote: "As business founders, source of funds auditing was key. NexFLY engineered an bulletproof filing that MARA approved with zero queries.",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=500&q=80",
    timeline: "Approved in 8 Months"
  }
];

export const BLOG_DATA: BlogPost[] = [
  {
    id: "news-1",
    title: "Canada Express Entry CRS Draw Forecast & PNP Quotas",
    excerpt: "An in-depth regulatory analysis of the latest Express Entry category-based selection draws and growing Provincial Nominee pathways.",
    image: "https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=600&q=80",
    category: "Immigration News",
    readTime: "4 min read",
    date: "June 28, 2026",
    author: "Consultant Sarah Miller"
  },
  {
    id: "news-2",
    title: "Germany's Opportunity Card: Comprehensive Application Walkthrough",
    excerpt: "Step-by-step guide on how the new Chancenkarte points-based system works, how to claim your points, and visa application procedures.",
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=600&q=80",
    category: "Visa Guides",
    readTime: "6 min read",
    date: "June 22, 2026",
    author: "German Desk Specialist"
  },
  {
    id: "news-3",
    title: "Navigating Australian GSM Subclasses: 189 vs 190 Visas",
    excerpt: "Understand the subtle and critical differences between Skilled Independent and State Nominated visa pathways to choose your best fit.",
    image: "https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&w=600&q=80",
    category: "Analysis",
    readTime: "5 min read",
    date: "June 15, 2026",
    author: "Immigration Counsel"
  }
];

export const FAQS_DATA: FAQItem[] = [
  {
    id: "faq-1",
    question: "What is an RCIC or MARA certification, and why does it matter?",
    answer: "RCIC (Regulated Canadian Immigration Consultant) and MARA (Migration Agents Registration Authority for Australia) are official government regulatory bodies. Working with licensed agents ensures your paperwork conforms legally and is protected against scams.",
    category: "General"
  },
  {
    id: "faq-2",
    question: "How does the Points-Based system work for Australia & Canada?",
    answer: "Both countries rank candidates using points grids scoring age, level of education, skilled years of work experience, and official language scores (IELTS/PTE). NexFLY specializes in auditing profiles and optimizing points dynamically.",
    category: "Eligibility"
  },
  {
    id: "faq-3",
    question: "How does Germany's new Opportunity Card (Chancenkarte) work?",
    answer: "It allows qualified professionals from non-EU nations to enter Germany for up to one year to find employment. You need at least 6 points based on language skills, education compatibility, age, and professional background.",
    category: "Europe"
  },
  {
    id: "faq-4",
    question: "What is a Blocked Account (Sperrkonto) for Germany?",
    answer: "A standard required financial escrow account containing at least €11,904 to demonstrate that you can cover your living costs during your first academic year. NexFLY directly assists in establishing these instantly.",
    category: "Finance"
  },
  {
    id: "faq-5",
    question: "Are there any hidden fees in NexFLY's visa processes?",
    answer: "Absolutely not. We deliver 100% transparent pricing models in our consultations. Retainer contracts explicitly layout the visa fee, professional fees, document translation costs, and embassy processing charges.",
    category: "General"
  }
];

export const UPCOMING_INTAKES = [
  { country: "Canada", season: "Fall 2026 / Winter 2027", deadLine: "Nov 30, 2026", status: "Admissions Open" },
  { country: "Germany", season: "Winter Semester 2026", deadLine: "Oct 15, 2026", status: "Apply Now" },
  { country: "Australia", season: "Semester 1 (Feb 2027)", deadLine: "Dec 15, 2026", status: "Pre-Assessment" },
  { country: "United Kingdom", season: "Jan/Feb 2027 Intake", deadLine: "Nov 15, 2026", status: "Seats Filling Fast" }
];

export const JOBS_ABROAD = [
  { title: "Senior Cloud Engineers", country: "Germany (Berlin)", salary: "€75,000 - €95,000", visaSponsor: "100% Sponsored (Blue Card)" },
  { title: "Registered Nurses (ICU/ER)", country: "United Kingdom (NHS)", salary: "£38,000 - £46,000", visaSponsor: "Immediate NHS Sponsorship" },
  { title: "Construction Project Managers", country: "Australia (Sydney)", salary: "$110,000 - $140,000 AUD", visaSponsor: "Subclass 186/482 Eligible" },
  { title: "Senior Business Analysts", country: "Canada (Toronto)", salary: "$90,000 - $115,000 CAD", visaSponsor: "LMIA/PNP Support Provided" }
];
