import React, { useState } from "react";
import {
  Briefcase,
  GraduationCap,
  ShieldCheck,
  Compass,
  Coins,
  Languages,
  BookOpen,
  UserCheck,
  CheckCircle,
  Clock,
  DollarSign,
  Award,
  ArrowRight,
  FileText,
  AlertCircle,
  HelpCircle,
  Building,
  User,
  Phone,
  Mail,
  ChevronDown,
  ChevronUp
} from "lucide-react";
import { Service } from "../../types";

interface ServiceDetailViewProps {
  serviceId: string;
  onNavigateToEnquire: (serviceName: string) => void;
}

export default function ServiceDetailView({ serviceId, onNavigateToEnquire }: ServiceDetailViewProps) {
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  
  // Custom states for interactive widgets
  // 1. CRS calculator
  const [agePoints, setAgePoints] = useState(110);
  const [eduPoints, setEduPoints] = useState(135);
  const [langPoints, setLangPoints] = useState(124);
  const [expPoints, setExpPoints] = useState(50);
  
  // 2. IELTS target planner
  const [selectedLanguageExam, setSelectedLanguageExam] = useState("IELTS");
  
  // 3. Investment country filter
  const [selectedInvestmentCountry, setSelectedInvestmentCountry] = useState("Malta");

  // Generate Service Content based on ID
  const getServiceFullData = () => {
    switch (serviceId) {
      case "work-permit":
        return {
          id: "work-permit",
          title: "Work Permit & LMIA Sponsorships",
          tagline: "Secure legal foreign employment with fully authorized corporate sponsorships",
          bannerImage: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1200&q=80",
          icon: Briefcase,
          accentColor: "text-brand-blue bg-blue-50 border-blue-100",
          payoutDesc: "Foreign employment permits are highly regulated files. NexFLY assists you in sourcing approved LMIA corporate invitations in Canada, direct National Visas in Germany, and sponsor license filings in the United Kingdom.",
          features: [
            { title: "LMIA Audit & Filing", desc: "For Canada, we verify that the sponsoring employer is fully compliant, assisting in the complete Labor Market Impact Assessment submission." },
            { title: "Sponsor Licence Matching", desc: "For the UK, we coordinate with accredited UK employers on the Skilled Worker Route to confirm your CoS (Certificate of Sponsorship) is error-free." },
            { title: "German Blue Card Fast-Track", desc: "Take advantage of Germany's fast-track authorization for qualified skilled workers with an academic degree recognized by ANABIN." },
            { title: "Intra-Company Transferees", desc: "Expatriate your management or executive teams seamlessly under international bilateral agreement streams." }
          ],
          checklist: [
            "Valid Job Offer or Certificate of Sponsorship (CoS)",
            "Labor Market Assessment Approval (LMIA or state equivalency)",
            "Academic Credentials Assessment Report (WES or equivalent)",
            "Valid Official English or German Proficiency exam report",
            "Clearance Certificate (PCC) from home country",
            "Proof of sufficient settlement finances (liquid savings)"
          ],
          timeline: [
            { step: "Phase 1", title: "Employer Verification & Intake Audit", duration: "14 - 30 Days" },
            { step: "Phase 2", title: "Labor Board Filing (LMIA/CoS Generation)", duration: "30 - 60 Days" },
            { step: "Phase 3", title: "Main Visa Application Submission", duration: "15 - 45 Days" },
            { step: "Phase 4", title: "Biometrics & Passport Stamp Delivery", duration: "10 - 20 Days" }
          ],
          faqs: [
            { q: "Can my family join me on a foreign Work Permit?", a: "Yes, in most major economies like Canada, Germany, and the UK, spouses of skilled work permit holders are eligible for Open Work Permits, allowing them to work for any employer." },
            { q: "What is an LMIA and is it always required?", a: "An LMIA (Labour Market Impact Assessment) is a document that Canadian employers must obtain before hiring a foreign worker. Some categories, such as intra-company transfers or specific free trade agreements, are exempt." },
            { q: "What happens if my job contract is terminated?", a: "You generally have a grace period (typically 60 days in Canada and the UK, or up to 6 months in Germany) to find another sponsor or change your visa status before your permit expires." }
          ],
          salaryProspects: [
            { role: "Software Architect / Tech Lead", range: "$85,000 - $130,000" },
            { role: "Registered ICU/ER Nurses", range: "£36,000 - £48,000" },
            { role: "Construction Project Manager", range: "$95,000 - $140,000" },
            { role: "Mechanical / Structural Engineer", range: "€60,000 - €85,000" }
          ]
        };

      case "study-visa":
        return {
          id: "study-visa",
          title: "Study Visa & Academic Placements",
          tagline: "Enter top-tier global universities with admissions guarantees and financial setup support",
          bannerImage: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=1200&q=80",
          icon: GraduationCap,
          accentColor: "text-brand-green bg-green-50 border-green-100",
          payoutDesc: "Turn your academic ambitions into international careers. We coordinate admissions into leading public and private universities across Canada, Germany, Australia, and the UK, fully guiding your student visa SOPs and financial escrow setups.",
          features: [
            { title: "Direct Placement Guarantee", desc: "Partnerships with 150+ accredited foreign institutes to secure direct admit letters for bachelors, masters, and postgraduate diplomas." },
            { title: "Financial Escrow Setup", desc: "Comprehensive support for setting up Canadian GIC (Guaranteed Investment Certificates) and German Sperrkonto escrow accounts instantly." },
            { title: "SOP & Cover Letter Drafting", desc: "Professional academic editors refine your Statement of Purpose (SOP) to highlight academic strengths and eliminate visa rejection risks." },
            { title: "Post-Study Work Permit (PSWP)", desc: "We align your academic credits with official national rules to secure post-graduation work authorizations (up to 3 years)." }
          ],
          checklist: [
            "Official University Letter of Acceptance (LOA)",
            "Proof of tuition fees payment for the first academic year",
            "Escrow Block Account receipt (GIC or Sperrkonto €11,904)",
            "IELTS, PTE, or TOEFL academic report (minimum band 6.5)",
            "All certified marksheets, transcripts, and degree certificates",
            "Comprehensive Study Plan Statement of Purpose (SOP)"
          ],
          timeline: [
            { step: "Phase 1", title: "Profile Auditing & College Shortlisting", duration: "7 - 14 Days" },
            { step: "Phase 2", title: "Admission Submissions & Offer Letter Retrieval", duration: "14 - 45 Days" },
            { step: "Phase 3", title: "Escrow Block Setup & Fee Payment Transfer", duration: "7 - 15 Days" },
            { step: "Phase 4", title: "Main Student Visa Application Filing", duration: "15 - 30 Days" }
          ],
          faqs: [
            { q: "Can I work while studying abroad?", a: "Yes. Students in Canada, the UK, Australia, and Germany can legally work part-time (up to 20 hours per week during active semesters and full-time during holidays)." },
            { q: "What is a GIC or a Sperrkonto?", a: "These are regulated escrow accounts. You deposit a government-mandated baseline cost-of-living amount. This money is slowly released back to you in monthly increments once you arrive." },
            { q: "Do I need a high IELTS score to get a student visa?", a: "Most premium programs require a minimum IELTS score of 6.5 overall (with no sub-band below 6.0). We assist with preparation to reach these scores." }
          ],
          upcomingIntakes: [
            { country: "Canada", term: "Fall (September 2026)", deadline: "May 1, 2026" },
            { country: "Germany", term: "Winter (October 2026)", deadline: "July 15, 2026" },
            { country: "Australia", term: "Semester 1 (February 2027)", deadline: "Nov 30, 2026" },
            { country: "United Kingdom", term: "January 2027 Intake", deadline: "October 15, 2026" }
          ]
        };

      case "permanent-residency":
        return {
          id: "permanent-residency",
          title: "Permanent Residency (Express Entry & GSM)",
          tagline: "Establish long-term residency, security, and citizenship in high-index economies",
          bannerImage: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1200&q=80",
          icon: ShieldCheck,
          accentColor: "text-brand-blue bg-blue-50 border-blue-100",
          payoutDesc: "NexFLY is a recognized industry leader in high-tier economic skilled migration. We manage complex Express Entry portfolios, Provincial Nominee Programs (PNP), and Australia's General Skilled Migration (GSM) points-based subclasses.",
          features: [
            { title: "CRS Grid Optimization", desc: "Detailed breakdown of your Comprehensive Ranking System (CRS) points to discover fast-track gains through French language tests or PNP nominations." },
            { title: "ECA Credential Management", desc: "Complete logistics support for securing your Educational Credential Assessment reports from WES, IQAS, or ICES." },
            { title: "Provincial Nominee Fast-Track", desc: "Immediate profile submissions to targeted provincial pools (Ontario, British Columbia, Alberta) searching for critical occupation roles." },
            { title: "Australia Subclass 189/190/491", desc: "Full planning of Skills Assessment filings with relevant vetting authorities like ACS, Engineers Australia, or VETASSESS." }
          ],
          checklist: [
            "Official Educational Credential Assessment (ECA) report",
            "High-band English (IELTS CLB 9) or French (TEF) report",
            "Certified work experience references matching NOC/ANZSCO tiers",
            "Valid police clearances (PCC) for all countries lived in",
            "Regulated civil state certificates (birth, marriage, etc.)",
            "Proof of settlement funds matching family size"
          ],
          timeline: [
            { step: "Phase 1", title: "ECA Audits & English Test Execution", duration: "30 - 45 Days" },
            { step: "Phase 2", title: "Express Entry / SkillSelect Profile Submission", duration: "7 - 14 Days" },
            { step: "Phase 3", title: "State Nomination or ITA Selection Invitation", duration: "Variable (Draw based)" },
            { step: "Phase 4", title: "Final e-APR Submission & Security Vetting", duration: "4 - 6 Months" }
          ],
          faqs: [
            { q: "What is CLB 9 and why is it highly valued?", a: "CLB 9 (Canadian Language Benchmark Level 9) corresponds to IELTS scores of Listening 8.0, and Reading, Writing, Speaking 7.0. Achieving this unlocks a massive bonus in your CRS points tally." },
            { q: "How long is a Provincial Nominee nomination valid?", a: "A provincial nomination is typically valid for 6 months. Once accepted, it automatically injects an additional 600 points into your Canadian Express Entry profile." },
            { q: "Is a job offer required to apply for Canada PR?", a: "No. The majority of candidates selected under the Federal Skilled Worker stream receive invitations based strictly on age, education, language, and foreign experience." }
          ]
        };

      case "tourist-visa":
        return {
          id: "tourist-visa",
          title: "Tourist & Business Visitor Visas",
          tagline: "Swift, hassle-free visitor permits crafted with legal financial statements",
          bannerImage: "https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?auto=format&fit=crop&w=1200&q=80",
          icon: Compass,
          accentColor: "text-brand-amber bg-amber-50 border-amber-100",
          payoutDesc: "Don't let a poorly drafted travel plan ruin your journey. NexFLY specializes in high-integrity visitor filings for Schengen, Canada, Australia, the US, and the UK. We draft flawless personal cover letters and financial structures to maximize visa approval ratios.",
          features: [
            { title: "SOP & Cover Letter Engineering", desc: "We draft convincing cover letters outlining exact travel purpose, daily schedules, and strong home-country ties to satisfy visa officers." },
            { title: "Financial Proof Optimization", desc: "Expert guidance on structuring bank statements, tax records, and valuation certificates to demonstrate clear funding without suspicious deposits." },
            { title: "Complete Hotel & Flight Bookings", desc: "Regulated provisional itineraries matching strict visa application frameworks perfectly." },
            { title: "Schengen Visa Compliance", desc: "Full medical insurance coordination and multi-country entry scheduling for frictionless European travel." }
          ],
          checklist: [
            "Six-month valid passport with sufficient blank visa pages",
            "Personal cover letter stating travel purpose & timeline",
            "Detailed day-by-day vacation or business travel itinerary",
            "Schengen-approved medical travel insurance (€30,000 cover)",
            "Three years of income tax returns (ITR) and bank logs",
            "Employer No Objection Certificate (NOC) or Business Proof"
          ],
          timeline: [
            { step: "Phase 1", title: "Document Collection & Statement Review", duration: "3 - 5 Days" },
            { step: "Phase 2", title: "Itinerary Drafting & Flight Reservatons", duration: "2 - 4 Days" },
            { step: "Phase 3", title: "VFS Global Appointment Scheduling", duration: "5 - 15 Days" },
            { step: "Phase 4", title: "Visa Processing by Relevant Consulate", duration: "10 - 20 Days" }
          ],
          faqs: [
            { q: "How much balance should I maintain for a tourist visa?", a: "As a general baseline, consulates expect you to demonstrate access to €100 - €150 per day of travel, plus pre-paid accommodation and flight costs. Keeping a stable, un-borrowed balance is key." },
            { q: "What does 'home-country ties' mean?", a: "This is the most common reason for visitor visa refusal. It refers to your employment contract, active business ownership, immediate family dependencies, or property deeds, proving you will return." },
            { q: "Is travel medical insurance mandatory?", a: "For Schengen visas, it is a strict statutory requirement. For other countries, while not always mandatory, it is highly recommended to protect your travel file." }
          ]
        };

      case "investor-visa":
        return {
          id: "investor-visa",
          title: "Investor Visas & Golden Residencies",
          tagline: "Wealth preservation and global access through direct residency by investment",
          bannerImage: "https://images.unsplash.com/photo-1559526324-4b87b5e36e44?auto=format&fit=crop&w=1200&q=80",
          icon: Coins,
          accentColor: "text-purple-600 bg-purple-50 border-purple-100",
          payoutDesc: "For high-net-worth families seeking a plan B. NexFLY coordinates exclusive Golden Visa investments, European real estate acquisitions, and the UK Innovator Founder pathways to secure swift residency, tax efficiency, and ultimate borderless mobility.",
          features: [
            { title: "Source of Wealth Vetting", desc: "Our corporate legal team audits your funds, asset sales, and company tax sheets to construct an airtight file for government compliance." },
            { title: "Real Estate & Fund Selection", desc: "Direct access to compliant sovereign bonds, private equity funds, and luxury real estate assets matching Golden Visa minimum structures." },
            { title: "UK Innovator Founder Path", desc: "Expert vetting of your innovative business ideas by approved UK endorsing bodies, including business plan writing." },
            { title: "Malta Direct Residency", desc: "Secure direct access to Schengen European residency through structured contributions and property lease pathways." }
          ],
          checklist: [
            "Proof of legally sourceable investment funds (audited assets)",
            "Comprehensive business plan (for Innovator pathways)",
            "Clean criminal record certificates (worldwide coverage)",
            "Full medical declaration from recognized practitioners",
            "Sovereign contribution or asset purchase deposit receipts",
            "Proof of active international medical insurance"
          ],
          timeline: [
            { step: "Phase 1", title: "Legal Onboarding & Asset Auditing", duration: "15 - 30 Days" },
            { step: "Phase 2", title: "Asset Acquisition or Bond Contribution", duration: "30 - 60 Days" },
            { step: "Phase 3", title: "Government Submission & Due Diligence", duration: "60 - 120 Days" },
            { step: "Phase 4", title: "Residency Permit Issuance & Passport Stamp", duration: "15 - 30 Days" }
          ],
          faqs: [
            { q: "What is a 'Plan B' Golden Visa?", a: "A Golden Visa grants you immediate residency in countries like Portugal, Spain, Greece, or Malta in return for an investment. It does not require you to reside there permanently, serving as a secure backup option." },
            { q: "How is 'source of wealth' verified?", a: "Governments run extensive due diligence. You must provide clear paper trails, such as corporate tax returns, inheritance deeds, property sale agreements, or stock dividends." },
            { q: "Does an investor visa lead to full citizenship?", a: "Yes. Most Golden Visa pathways grant permanent residency, which allows you to apply for full naturalized citizenship after a set period of years (e.g., 5 years in Portugal, 10 years in Spain)." }
          ],
          investmentResidencies: [
            { country: "Portugal", pathway: "Golden Visa (Fund Invest)", minimum: "€500,000", timeline: "18 - 24 Months" },
            { country: "Greece", pathway: "Golden Visa (Real Estate)", minimum: "€250,000 - €800,000", timeline: "4 - 6 Months" },
            { country: "Malta", pathway: "Permanent Residency (MPRP)", minimum: "€150,000 (Lease + Gift)", timeline: "6 - 8 Months" },
            { country: "United Kingdom", pathway: "Innovator Founder", minimum: "No Cap (Endorsed Idea)", timeline: "3 - 5 Months" }
          ]
        };

      case "ielts-coaching":
        return {
          id: "ielts-coaching",
          title: "IELTS & PTE Coaching Academics",
          tagline: "Achieve top-tier language bandwidth scores with native certified trainers",
          bannerImage: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=1200&q=80",
          icon: Languages,
          accentColor: "text-rose-600 bg-rose-50 border-rose-100",
          payoutDesc: "Don't let language test bands hold back your migration dreams. NexFLY runs structured, elite-level prep modules that focus on the exact scoring guidelines used by IDP, British Council, and Pearson. Over 90% of our active students achieve Band 7.5+ on their first attempt.",
          features: [
            { title: "British Council Certified Trainers", desc: "Learn directly from native, accredited language trainers who have marked actual exams." },
            { title: "Interactive Writing Evaluations", desc: "Detailed, personalized reviews of Task 1 and Task 2 answers to correct grammar, lexical resource, and coherence." },
            { title: "One-on-One Speaking Simulators", desc: "Mock speaking exams with instant feedback on pronunciation, vocabulary range, and fluency." },
            { title: "AI-Powered PTE Portals", desc: "Practice on PTE mock panels that mimic official Pearson grading algorithms with absolute precision." }
          ],
          checklist: [
            "Access to NexFLY Premium Student Portal",
            "Official IELTS Cambridge Practice Books (Volumes 12-18)",
            "Daily live interactive lecture sessions",
            "Exclusive template banks for Writing Task 2",
            "Comprehensive PTE template collections",
            "Weekly diagnostic evaluation test metrics"
          ],
          timeline: [
            { step: "Week 1", title: "Baseline Assessment & Fundamentals", duration: "7 Days" },
            { step: "Week 2", title: "Target Strategy: Listening & Reading Speed", duration: "7 Days" },
            { step: "Week 3", title: "Mastering Task Formulas: Writing Tasks", duration: "7 Days" },
            { step: "Week 4", title: "Speaking Drills & Full Mock Simulations", duration: "7 Days" }
          ],
          faqs: [
            { q: "What is the difference between IELTS Academic and General?", a: "IELTS Academic is for university admissions, while IELTS General is for immigration pathways (like Canada's Express Entry or Australia's GSM). Our courses cover both." },
            { q: "How long are test scores valid?", a: "Both IELTS and PTE test result certificates are valid for immigration purposes for exactly 2 years from your exam date." },
            { q: "How many mock exams are included?", a: "Our 4-week core program includes 12 full-length simulated mock tests with official band assessments." }
          ],
          scoreComparison: [
            { ielts: "Band 8.5", pte: "83+", equivalent: "Expert (Maximum points)" },
            { ielts: "Band 8.0", pte: "79 - 82", equivalent: "Highly Proficient (CLB 10)" },
            { ielts: "Band 7.5", pte: "73 - 78", equivalent: "Proficient (CLB 9)" },
            { ielts: "Band 7.0", pte: "65 - 72", equivalent: "Good (CLB 8)" }
          ]
        };

      case "german-language":
        return {
          id: "german-language",
          title: "German Language Prep Academy (A1 - B2)",
          tagline: "Master German to unlock free education and fast-track job placements in Germany",
          bannerImage: "https://images.unsplash.com/photo-1467269204594-9661b134dd2b?auto=format&fit=crop&w=1200&q=80",
          icon: BookOpen,
          accentColor: "text-brand-blue bg-blue-50 border-blue-100",
          payoutDesc: "German language skills are crucial for moving to Europe's powerhouse. We run intensive, fast-track modules following the Goethe-Institut curriculum to take you from absolute beginner (A1) to intermediate professional (B2), preparing you perfectly for Germany's Opportunity Card.",
          features: [
            { title: "Goethe-Institut Exam Prep", desc: "Our lessons are structured exactly around Goethe-Zertifikat and TestDaF exam expectations." },
            { title: "Certified Native Speakers", desc: "Classroom sessions led by bilingual German specialists to ensure natural pronunciation and accent adjustment." },
            { title: "Vocational & Tech Vocabulary", desc: "Specialized language training for engineers, nurses, and IT professionals looking for employment." },
            { title: "Opportunity Card Support", desc: "Claim maximum points for Germany's Chancenkarte by proving your level is A2, B1, or B2." }
          ],
          checklist: [
            "Official Goethe-Institut certified test materials",
            "Specialized vocabulary lists for tech & nursing roles",
            "Comprehensive mock tests and past exam papers",
            "Interactive daily speaking circles",
            "Access to private student discussion boards",
            "Direct Goethe Exam registration logistics"
          ],
          timeline: [
            { step: "Level A1", title: "Basic German (Introduce, greet, spell)", duration: "6 Weeks" },
            { step: "Level A2", title: "Elementary (Routine communication, shopping)", duration: "6 Weeks" },
            { step: "Level B1", title: "Intermediate (Independent use, travel, abstract)", duration: "8 Weeks" },
            { step: "Level B2", title: "Upper Intermediate (Professional use, complex discussions)", duration: "8 Weeks" }
          ],
          faqs: [
            { q: "Is German language mandatory for the Opportunity Card?", a: "No, but it is highly recommended. Proving at least A2 German unlocks valuable points on your Chancenkarte, making you a much more attractive candidate." },
            { q: "How long does it take to reach professional B2 level?", a: "With our intensive fast-track program, an average student can progress from A1 to B2 in approximately 6 to 7 months of structured daily practice." },
            { q: "Are Goethe exams conducted in your center?", a: "Goethe exams are conducted at official Goethe-Institut test centers. We manage your entire registration and schedule your preparation mock tests to align with those dates." }
          ],
          courseSchedules: [
            { batch: "Morning Intensive (Live Online)", level: "A1 & A2", timing: "08:00 AM - 10:00 AM (Mon-Fri)" },
            { batch: "Professional Evening (Live Online)", level: "B1 & B2", timing: "07:00 PM - 09:00 PM (Mon-Fri)" },
            { batch: "Weekend Fast-Track (Hybrid)", level: "A1 & A2", timing: "10:00 AM - 02:00 PM (Sat-Sun)" }
          ]
        };

      case "consultation":
        default:
        return {
          id: "consultation",
          title: "Elite 1-on-1 Visa Consultation",
          tagline: "Private strategic evaluation with certified regulatory practitioners",
          bannerImage: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=1200&q=80",
          icon: UserCheck,
          accentColor: "text-brand-amber bg-amber-50 border-amber-100",
          payoutDesc: "Avoid visa rejection traps. Schedule a private strategy session with our certified RCIC and MARA counselors. We review your professional credentials, language standings, and civil status to build a bulletproof roadmap for your migration.",
          features: [
            { title: "Direct Profile Auditing", desc: "A rigorous, honest assessment of your qualifications against active draws to find your highest-scoring paths." },
            { title: "Critical File Reviews", desc: "In-depth review of previously rejected files to identify errors and draft corrective re-submission strategies." },
            { title: "Custom Pathways Mapping", desc: "Compare Express Entry vs. State Nominations (PNP) vs. Student pathways to find your fastest, most cost-effective option." },
            { title: "Regulatory Case Drafting", desc: "Verify that your occupation codes and job descriptions align perfectly with official national databases." }
          ],
          checklist: [
            "Current updated resume in standard international format",
            "Official academic marksheets or credential evaluations (if completed)",
            "IELTS or language test scores (or target score goal)",
            "Any prior immigration visa refusal letters",
            "Valid passport details (validity timeline check)",
            "List of key professional duties and career achievements"
          ],
          timeline: [
            { step: "Step 1", title: "Intake Questionnaire & File Analysis", duration: "1 - 2 Days" },
            { step: "Step 2", title: "Direct 60-Minute VIP Consultation Session", duration: "Scheduled Time Slot" },
            { step: "Step 3", title: "Strategic Roadmap Document Generation", duration: "24 Hours Post-Session" },
            { step: "Step 4", title: "Formal Legal Representation Onboarding", duration: "Optional" }
          ],
          faqs: [
            { q: "Is the initial consultation fee refundable?", a: "Yes. If our licensed consultant audits your profile and determines that you do not qualify for any active global migration program, your consultation fee is refunded in full." },
            { q: "Will I speak directly with a licensed counselor?", a: "Absolutely. We guarantee that your 1-on-1 strategy session is conducted directly by a licensed RCIC (Canada) or MARA (Australia) representative, never a junior tele-caller." },
            { q: "Can we conduct our consultation session online?", a: "Yes. To accommodate our international clients, all elite consultations can be conducted via high-definition secure Google Meet, Zoom, or Microsoft Teams sessions." }
          ]
        };
    }
  };

  const currentService = getServiceFullData();
  const IconComp = currentService.icon;

  return (
    <div className="pt-24 pb-20 animate-fade-in text-left">
      {/* Banner Cover with Glass Text Overlay */}
      <section className="relative h-[300px] sm:h-[400px] overflow-hidden">
        <img
          src={currentService.bannerImage}
          alt={currentService.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/50 to-transparent"></div>
        <div className="absolute bottom-10 left-0 right-0">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 backdrop-blur-md border border-white/20 rounded-full mb-4">
              <IconComp className="w-4 h-4 text-brand-amber" />
              <span className="text-xs font-bold text-white uppercase tracking-wider font-mono">NexFLY Certified Specialization</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-extrabold text-white leading-tight mb-2 font-display max-w-3xl">
              {currentService.title}
            </h1>
            <p className="text-slate-300 text-sm sm:text-base max-w-2xl">
              {currentService.tagline}
            </p>
          </div>
        </div>
      </section>

      {/* Main Core Content Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 mt-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left Column: Extensive details */}
          <div className="lg:col-span-8 space-y-12">
            
            {/* Description */}
            <div className="bg-white border border-slate-100 p-8 rounded-3xl shadow-sm">
              <h2 className="text-2xl font-bold text-slate-900 mb-4 font-display flex items-center gap-2">
                <span className="w-2.5 h-6 bg-brand-blue rounded-full"></span>
                Overview & Legal Scope
              </h2>
              <p className="text-slate-500 text-sm leading-relaxed">
                {currentService.payoutDesc}
              </p>
            </div>

            {/* Sub-Specialties / Features */}
            <div>
              <h3 className="text-2xl font-bold text-slate-900 mb-6 font-display flex items-center gap-2">
                <span className="w-2.5 h-6 bg-brand-blue rounded-full"></span>
                Specialized Services We Manage
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {currentService.features.map((feat, idx) => (
                  <div key={idx} className="bg-slate-50 border border-slate-100 p-6 rounded-2xl hover:bg-white hover:shadow-md transition-all">
                    <h4 className="font-extrabold text-slate-800 text-sm mb-2">{feat.title}</h4>
                    <p className="text-xs text-slate-500 leading-relaxed">{feat.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Custom Interactive Widget based on Service ID */}
            {currentService.id === "permanent-residency" && (
              <div className="bg-slate-900 text-white p-8 rounded-3xl shadow-xl relative overflow-hidden">
                <div className="absolute top-[-20%] right-[-10%] w-60 h-60 bg-brand-blue/20 rounded-full blur-3xl"></div>
                <div className="relative">
                  <span className="text-[10px] font-mono font-bold text-brand-amber uppercase tracking-widest bg-brand-amber/10 border border-brand-amber/20 px-2.5 py-0.5 rounded">Interactive Targeter</span>
                  <h4 className="text-xl font-bold mt-3 mb-2 font-display">Canadian CRS Points Targeter</h4>
                  <p className="text-xs text-slate-400 mb-6 max-w-md">Simulate your Comprehensive Ranking System (CRS) score potential and see where you need to focus to cross the direct draw baseline (usually ~495-510 points).</p>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs mb-6">
                    <div className="bg-white/5 border border-white/10 p-4 rounded-xl">
                      <span className="text-slate-400 block mb-2">Age Points (Max 110)</span>
                      <div className="flex justify-between items-center">
                        <span className="font-bold text-lg">{agePoints}</span>
                        <div className="flex gap-2">
                          <button onClick={() => setAgePoints(Math.max(50, agePoints - 5))} className="px-2 py-1 bg-white/10 rounded">-5</button>
                          <button onClick={() => setAgePoints(Math.min(110, agePoints + 5))} className="px-2 py-1 bg-white/10 rounded">+5</button>
                        </div>
                      </div>
                    </div>

                    <div className="bg-white/5 border border-white/10 p-4 rounded-xl">
                      <span className="text-slate-400 block mb-2">Education Points (Max 150)</span>
                      <div className="flex justify-between items-center">
                        <span className="font-bold text-lg">{eduPoints}</span>
                        <div className="flex gap-2">
                          <button onClick={() => setEduPoints(Math.max(80, eduPoints - 10))} className="px-2 py-1 bg-white/10 rounded">-10</button>
                          <button onClick={() => setEduPoints(Math.min(150, eduPoints + 10))} className="px-2 py-1 bg-white/10 rounded">+10</button>
                        </div>
                      </div>
                    </div>

                    <div className="bg-white/5 border border-white/10 p-4 rounded-xl">
                      <span className="text-slate-400 block mb-2">Language CLB Rating (Max 136)</span>
                      <div className="flex justify-between items-center">
                        <span className="font-bold text-lg">{langPoints}</span>
                        <div className="flex gap-2">
                          <button onClick={() => setLangPoints(Math.max(60, langPoints - 8))} className="px-2 py-1 bg-white/10 rounded">-8</button>
                          <button onClick={() => setLangPoints(Math.min(136, langPoints + 8))} className="px-2 py-1 bg-white/10 rounded">+8</button>
                        </div>
                      </div>
                    </div>

                    <div className="bg-white/5 border border-white/10 p-4 rounded-xl">
                      <span className="text-slate-400 block mb-2">Skilled Work Experience (Max 50)</span>
                      <div className="flex justify-between items-center">
                        <span className="font-bold text-lg">{expPoints}</span>
                        <div className="flex gap-2">
                          <button onClick={() => setExpPoints(Math.max(10, expPoints - 5))} className="px-2 py-1 bg-white/10 rounded">-5</button>
                          <button onClick={() => setExpPoints(Math.min(50, expPoints + 5))} className="px-2 py-1 bg-white/10 rounded">+5</button>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="border-t border-white/10 pt-4 flex flex-col sm:flex-row justify-between items-center gap-4">
                    <div>
                      <span className="text-slate-400 text-xs block">Estimated Baseline CRS Score</span>
                      <span className="text-3xl font-extrabold text-brand-amber">{agePoints + eduPoints + langPoints + expPoints} / 600</span>
                    </div>
                    {agePoints + eduPoints + langPoints + expPoints >= 420 ? (
                      <div className="bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[11px] px-3 py-1.5 rounded-lg">
                        ✔ Strong Profile: Eligible for Provincial Nominations (Adds +600 points!)
                      </div>
                    ) : (
                      <div className="bg-brand-amber/10 border border-brand-amber/20 text-brand-amber text-[11px] px-3 py-1.5 rounded-lg">
                        ⚠️ Low Score: We advise targeting French TEF Exam to gain +62 points!
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}

            {currentService.id === "work-permit" && currentService.salaryProspects && (
              <div className="bg-slate-900 text-white p-8 rounded-3xl shadow-xl relative overflow-hidden">
                <div className="absolute top-[-20%] right-[-10%] w-60 h-60 bg-brand-blue/20 rounded-full blur-3xl"></div>
                <div className="relative">
                  <span className="text-[10px] font-mono font-bold text-brand-amber uppercase tracking-widest bg-brand-amber/10 border border-brand-amber/20 px-2.5 py-0.5 rounded">Salary Benchmarks</span>
                  <h4 className="text-xl font-bold mt-3 mb-2 font-display">Average Global Salary Benchmarks</h4>
                  <p className="text-xs text-slate-400 mb-6">Explore typical skilled employment annual remunerations for sponsored visas under LMIA/Sponsorship Route.</p>
                  
                  <div className="space-y-3">
                    {currentService.salaryProspects.map((sal, idx) => (
                      <div key={idx} className="flex justify-between items-center bg-white/5 border border-white/10 p-3.5 rounded-xl text-xs">
                        <span className="font-bold text-slate-200">{sal.role}</span>
                        <span className="font-mono font-extrabold text-brand-amber">{sal.range}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {currentService.id === "study-visa" && currentService.upcomingIntakes && (
              <div className="bg-slate-900 text-white p-8 rounded-3xl shadow-xl relative overflow-hidden">
                <div className="absolute top-[-20%] right-[-10%] w-60 h-60 bg-brand-green/20 rounded-full blur-3xl"></div>
                <div className="relative">
                  <span className="text-[10px] font-mono font-bold text-brand-green uppercase tracking-widest bg-brand-green/10 border border-brand-green/20 px-2.5 py-0.5 rounded">Critical Deadlines</span>
                  <h4 className="text-xl font-bold mt-3 mb-2 font-display">Upcoming Global Intakes & Deadlines</h4>
                  <p className="text-xs text-slate-400 mb-6">University seats fill extremely quickly. We recommend submitting files at least 6 months prior to active terms.</p>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {currentService.upcomingIntakes.map((intake, idx) => (
                      <div key={idx} className="bg-white/5 border border-white/10 p-4 rounded-xl text-xs">
                        <div className="font-bold text-sm mb-1">{intake.country}</div>
                        <div className="text-slate-400 mb-2">Term: {intake.term}</div>
                        <div className="text-brand-amber font-mono font-bold">Deadline: {intake.deadline}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {currentService.id === "investor-visa" && currentService.investmentResidencies && (
              <div className="bg-slate-900 text-white p-8 rounded-3xl shadow-xl relative overflow-hidden">
                <div className="absolute top-[-20%] right-[-10%] w-60 h-60 bg-purple-500/20 rounded-full blur-3xl"></div>
                <div className="relative">
                  <span className="text-[10px] font-mono font-bold text-brand-amber uppercase tracking-widest bg-brand-amber/10 border border-brand-amber/20 px-2.5 py-0.5 rounded">Investment Comparison</span>
                  <h4 className="text-xl font-bold mt-3 mb-2 font-display">Golden Visa & Investment Programs</h4>
                  <p className="text-xs text-slate-400 mb-6">Compare baseline requirements, speeds, and asset volumes across premier citizenship/residency schemes.</p>
                  
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs text-slate-300">
                      <thead>
                        <tr className="border-b border-white/10 text-slate-400 font-mono">
                          <th className="py-2.5">Country</th>
                          <th className="py-2.5">Pathway</th>
                          <th className="py-2.5">Minimum</th>
                          <th className="py-2.5">Timeline</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/5">
                        {currentService.investmentResidencies.map((item, idx) => (
                          <tr key={idx} className={selectedInvestmentCountry === item.country ? "bg-white/5" : ""}>
                            <td className="py-3 font-bold text-white">{item.country}</td>
                            <td className="py-3">{item.pathway}</td>
                            <td className="py-3 font-mono text-brand-amber font-bold">{item.minimum}</td>
                            <td className="py-3 font-semibold">{item.timeline}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}

            {currentService.id === "ielts-coaching" && currentService.scoreComparison && (
              <div className="bg-slate-900 text-white p-8 rounded-3xl shadow-xl relative overflow-hidden">
                <div className="absolute top-[-20%] right-[-10%] w-60 h-60 bg-rose-500/20 rounded-full blur-3xl"></div>
                <div className="relative">
                  <span className="text-[10px] font-mono font-bold text-brand-amber uppercase tracking-widest bg-brand-amber/10 border border-brand-amber/20 px-2.5 py-0.5 rounded">Test Concordance</span>
                  <h4 className="text-xl font-bold mt-3 mb-2 font-display">IELTS vs PTE Concordance Grid</h4>
                  <p className="text-xs text-slate-400 mb-6">See exactly how various IELTS band bands correspond to Pearson Test of English score tallies.</p>
                  
                  <div className="space-y-2.5">
                    {currentService.scoreComparison.map((comp, idx) => (
                      <div key={idx} className="flex justify-between items-center bg-white/5 border border-white/10 p-3 rounded-xl text-xs">
                        <span className="font-bold text-slate-200">IELTS {comp.ielts}</span>
                        <span className="text-slate-400">→</span>
                        <span className="font-bold text-brand-amber">PTE {comp.pte}</span>
                        <span className="text-slate-400">|</span>
                        <span className="text-[11px] font-mono text-slate-300">{comp.equivalent}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {currentService.id === "german-language" && currentService.courseSchedules && (
              <div className="bg-slate-900 text-white p-8 rounded-3xl shadow-xl relative overflow-hidden">
                <div className="absolute top-[-20%] right-[-10%] w-60 h-60 bg-blue-500/20 rounded-full blur-3xl"></div>
                <div className="relative">
                  <span className="text-[10px] font-mono font-bold text-brand-amber uppercase tracking-widest bg-brand-amber/10 border border-brand-amber/20 px-2.5 py-0.5 rounded">Batch Calendars</span>
                  <h4 className="text-xl font-bold mt-3 mb-2 font-display">Active Goethe Course Schedules</h4>
                  <p className="text-xs text-slate-400 mb-6">Secure your virtual slot. All modules feature active digital whiteboards and Goethe-certified speaking partners.</p>
                  
                  <div className="space-y-3">
                    {currentService.courseSchedules.map((item, idx) => (
                      <div key={idx} className="bg-white/5 border border-white/10 p-4 rounded-xl text-xs flex flex-col sm:flex-row justify-between sm:items-center gap-2">
                        <div>
                          <div className="font-bold text-slate-100 text-sm">{item.batch}</div>
                          <div className="text-slate-400">Target Proficiency: {item.level}</div>
                        </div>
                        <div className="font-mono text-brand-amber font-semibold bg-white/5 px-3 py-1 rounded border border-white/10 w-max">{item.timing}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Document Checklist */}
            <div className="bg-white border border-slate-100 p-8 rounded-3xl shadow-sm">
              <h3 className="text-2xl font-bold text-slate-900 mb-6 font-display flex items-center gap-2">
                <span className="w-2.5 h-6 bg-brand-blue rounded-full"></span>
                Baseline Document Checklist
              </h3>
              <p className="text-slate-400 text-xs mb-6">Ensure you have certified digital scans of these parameters prior to launching your main visa petition submission.</p>
              
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {currentService.checklist.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-slate-600 text-xs">
                    <CheckCircle className="w-5 h-5 text-brand-green shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Timeline Process */}
            <div>
              <h3 className="text-2xl font-bold text-slate-900 mb-6 font-display flex items-center gap-2">
                <span className="w-2.5 h-6 bg-brand-blue rounded-full"></span>
                Standard Processing Milestone Timeline
              </h3>
              
              <div className="relative border-l border-slate-200 pl-4 ml-4 space-y-8">
                {currentService.timeline.map((item, idx) => (
                  <div key={idx} className="relative pl-6 text-left">
                    <div className="absolute -left-7 top-0.5 w-6 h-6 rounded-full bg-white border-2 border-brand-blue flex items-center justify-center font-bold font-mono text-[10px] text-brand-blue shadow-sm">
                      {idx + 1}
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-xs font-mono font-bold text-brand-blue uppercase tracking-wider bg-blue-50 px-2 py-0.5 rounded border border-blue-100">
                          {item.step}
                        </span>
                        <span className="text-[11px] font-mono text-slate-400 flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5" />
                          {item.duration}
                        </span>
                      </div>
                      <h4 className="font-bold text-slate-800 text-sm">{item.title}</h4>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Right Column: CTA Box & FAQ accordion */}
          <div className="lg:col-span-4 space-y-8">
            
            {/* Quick Action Enquiry Form */}
            <div className="bg-[#F8FAFC] border border-slate-200/60 p-6 rounded-3xl shadow-md">
              <h3 className="font-extrabold text-lg text-slate-900 mb-1.5 font-display">Inquire For This Visa</h3>
              <p className="text-xs text-slate-500 mb-6 leading-relaxed">Book a certified profile appraisal with our registered legal practitioners specializing in {currentService.title}.</p>
              
              <button
                onClick={() => onNavigateToEnquire(currentService.title)}
                className="w-full py-3.5 bg-slate-900 text-white rounded-xl font-bold hover:bg-slate-800 transition-all text-xs flex items-center justify-center gap-2 shadow shadow-slate-900/10 cursor-pointer"
              >
                Launch Professional Assessment
                <ArrowRight className="w-4 h-4" />
              </button>
              
              <div className="mt-6 border-t border-slate-100 pt-4 flex items-center gap-2.5 text-[10px] font-mono text-slate-500">
                <span>🔒 SECURE AES-256</span>
                <span>•</span>
                <span>CICC ID: R708253</span>
              </div>
            </div>

            {/* Helpline quick card */}
            <div className="bg-gradient-to-tr from-brand-blue to-blue-600 text-white p-6 rounded-3xl shadow-lg relative overflow-hidden">
              <div className="absolute bottom-[-10%] right-[-10%] w-32 h-32 bg-white/5 rounded-full blur-xl"></div>
              <h4 className="font-extrabold text-base mb-2">Speak to a Licensed Attorney</h4>
              <p className="text-xs text-slate-100 leading-relaxed mb-6">Need instant guidance? Contact our direct regional counselor desk for direct file assistance.</p>
              
              <div className="space-y-3.5 text-xs font-semibold">
                <a href="tel:+18005556393" className="flex items-center gap-2.5 hover:underline">
                  <Phone className="w-4 h-4" />
                  <span>+1 (800) 555-NEXF</span>
                </a>
                <a href="mailto:elite@nexfly.com" className="flex items-center gap-2.5 hover:underline">
                  <Mail className="w-4 h-4" />
                  <span>elite@nexfly.com</span>
                </a>
              </div>
            </div>

            {/* Service FAQ Accordion */}
            <div>
              <h3 className="font-bold text-slate-900 text-lg mb-4 font-display">Visa-Specific Q&A</h3>
              <div className="space-y-3">
                {currentService.faqs.map((faq, idx) => {
                  const isOpen = activeFaq === idx;
                  return (
                    <div key={idx} className="border border-slate-100 bg-white rounded-2xl overflow-hidden transition-all shadow-xs">
                      <button
                        onClick={() => setActiveFaq(isOpen ? null : idx)}
                        className="w-full flex justify-between items-center py-4 px-5 font-bold text-slate-800 text-xs hover:text-brand-blue transition-colors text-left"
                      >
                        <span>{faq.q}</span>
                        {isOpen ? <ChevronUp className="w-4 h-4 text-slate-400 shrink-0 ml-2" /> : <ChevronDown className="w-4 h-4 text-slate-400 shrink-0 ml-2" />}
                      </button>
                      {isOpen && (
                        <div className="px-5 pb-4 pt-1 text-[11px] text-slate-500 leading-relaxed border-t border-slate-100">
                          {faq.a}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

          </div>

        </div>
      </section>
    </div>
  );
}
