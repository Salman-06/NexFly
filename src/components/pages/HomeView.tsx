import React, { useState } from "react";
import {
  Globe,
  ArrowRight,
  CheckCircle,
  Star,
  Users,
  Award,
  TrendingUp,
  Clock,
  Lock,
  Briefcase,
  GraduationCap,
  ShieldCheck,
  Compass,
  Coins,
  Languages,
  BookOpen,
  UserCheck,
  ArrowUpRight,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  Check,
  MessageSquare,
  Bot
} from "lucide-react";
import {
  SERVICES_DATA,
  DESTINATIONS_DATA,
  TESTIMONIALS_DATA,
  SUCCESS_STORIES_DATA,
  FAQS_DATA,
  UPCOMING_INTAKES,
  JOBS_ABROAD
} from "../../data";
import { Service, Destination } from "../../types";

interface HomeViewProps {
  onNavigateToService: (serviceId: string) => void;
  onNavigateToEnquire: () => void;
  onNavigateToAbout: () => void;
  onNavigateToContact: () => void;
}

export default function HomeView({
  onNavigateToService,
  onNavigateToEnquire,
  onNavigateToAbout,
  onNavigateToContact
}: HomeViewProps) {
  const [selectedDestination, setSelectedDestination] = useState<Destination | null>(null);
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [expandedFaq, setExpandedFaq] = useState<string | null>("faq-1");

  // Booking states
  const [bookingSuccess, setBookingSuccess] = useState(false);
  const [bookingForm, setBookingForm] = useState({
    name: "",
    email: "",
    phone: "",
    date: "2026-07-06",
    timeSlot: "10:00 AM",
    visaInterest: "Permanent Residency",
    notes: ""
  });

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!bookingForm.name || !bookingForm.email || !bookingForm.phone) {
      alert("Please fill out all required fields to confirm your booking.");
      return;
    }
    setBookingSuccess(true);
  };

  return (
    <div className="animate-fade-in text-left">
      {/* HERO SECTION */}
      <section className="pt-32 pb-20 md:pt-40 md:pb-28 px-4 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Hero Left Content */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            {/* Trust badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-50/80 backdrop-blur-md border border-blue-100 rounded-full mb-6">
              <span className="w-2.5 h-2.5 bg-brand-green rounded-full animate-ping"></span>
              <span className="text-[11px] font-bold uppercase tracking-wider text-brand-blue font-mono">
                Regulated ICCRC & MARA Advisors
              </span>
            </div>

            <h1 className="text-4xl sm:text-6xl lg:text-7.5xl font-extrabold leading-[1.08] tracking-tight text-slate-900 mb-6 font-display">
              Your Gateway to{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-blue via-blue-500 to-emerald-500">
                Global Opportunities.
              </span>
            </h1>

            <p className="text-lg text-slate-500 leading-relaxed max-w-xl mb-10">
              Expert immigration consultancy designed for the modern world. We simplify the pathway to your dream destination with absolute regulatory precision, fully transparent pricing, and an elite 98% audited success rate.
            </p>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
              <button
                onClick={onNavigateToEnquire}
                className="px-8 py-4 bg-slate-900 text-white rounded-2xl font-bold flex items-center justify-center gap-3 hover:bg-slate-800 transition-all shadow-xl shadow-slate-900/10 cursor-pointer group text-sm"
              >
                Launch Point Assessment
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
              <button
                onClick={onNavigateToAbout}
                className="px-8 py-4 bg-white hover:bg-slate-50 text-slate-800 border border-slate-200 rounded-2xl font-bold flex items-center justify-center transition-all cursor-pointer shadow-sm text-sm"
              >
                About NexFLY
              </button>
            </div>

            {/* Quick stats */}
            <div className="grid grid-cols-3 gap-6 pt-12 border-t border-slate-100 mt-12 w-full max-w-lg">
              <div>
                <span className="block text-2xl sm:text-3xl font-extrabold text-brand-blue">98%</span>
                <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Visa Success</span>
              </div>
              <div>
                <span className="block text-2xl sm:text-3xl font-extrabold text-brand-blue">500+</span>
                <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Successful PRs</span>
              </div>
              <div>
                <span className="block text-2xl sm:text-3xl font-extrabold text-brand-blue">15+</span>
                <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Countries</span>
              </div>
            </div>
          </div>

          {/* Hero Right Visual */}
          <div className="lg:col-span-5 relative flex items-center justify-center lg:h-[500px]">
            <div className="absolute inset-0 bg-radial-gradient from-brand-blue/10 to-transparent rounded-full blur-3xl"></div>
            
            <div className="w-80 h-80 sm:w-96 sm:h-96 bg-gradient-to-tr from-brand-blue/20 to-brand-amber/10 rounded-[64px] rotate-12 flex items-center justify-center shadow-2xl relative">
              <div className="w-64 h-64 sm:w-80 sm:h-80 bg-white/50 backdrop-blur-xl border border-white/80 rounded-[48px] -rotate-12 flex flex-col items-center justify-center shadow-inner relative overflow-hidden group">
                <Globe className="w-24 h-24 text-brand-blue/30 group-hover:rotate-45 transition-transform duration-700" />
                <div className="absolute inset-x-0 bottom-6 text-center">
                  <span className="block text-xs font-mono font-bold text-slate-400 uppercase tracking-widest">Premium Pass</span>
                  <span className="text-sm font-extrabold text-slate-800">NexFLY International</span>
                </div>
              </div>
            </div>

            {/* Floating Badges */}
            <div className="absolute top-6 left-2 sm:left-6 p-4 bg-white/70 backdrop-blur-md border border-white/60 rounded-2xl shadow-lg flex items-center gap-3">
              <div className="w-9 h-9 bg-emerald-50 rounded-xl flex items-center justify-center text-brand-green">
                <CheckCircle className="w-5 h-5" />
              </div>
              <div>
                <span className="block text-xs font-bold text-slate-400 uppercase tracking-wider font-mono">Audited Track</span>
                <span className="text-sm font-extrabold text-slate-800">98% Success Rate</span>
              </div>
            </div>

            <div className="absolute bottom-6 right-2 sm:right-6 p-4 bg-white/70 backdrop-blur-md border border-white/60 rounded-2xl shadow-lg flex items-center gap-3">
              <div className="w-9 h-9 bg-blue-50 rounded-xl flex items-center justify-center text-brand-blue">
                <Users className="w-5 h-5" />
              </div>
              <div>
                <span className="block text-xs font-bold text-slate-400 uppercase tracking-wider font-mono">Global Network</span>
                <span className="text-sm font-extrabold text-slate-800">15+ Nations</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TRUST LOGOS BAR */}
      <div className="bg-white border-y border-slate-100 py-6 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4">
          <p className="text-center text-[10px] font-bold text-slate-400 uppercase tracking-widest font-mono mb-4">
            Authorized & Affiliated Global Networks
          </p>
          <div className="flex flex-wrap justify-center items-center gap-x-12 gap-y-6 opacity-60 grayscale hover:grayscale-0 transition-all duration-300">
            <span className="text-xs font-extrabold tracking-wider bg-slate-100 px-3 py-1 rounded">✔ GOVERNMENT REGISTERED</span>
            <span className="text-xs font-extrabold tracking-wider bg-slate-100 px-3 py-1 rounded">✔ ICCRC Canada Certified Desk</span>
            <span className="text-xs font-extrabold tracking-wider bg-slate-100 px-3 py-1 rounded">✔ MARA Australia Counsel</span>
            <span className="text-xs font-extrabold tracking-wider bg-slate-100 px-3 py-1 rounded">✔ IELTS Partner</span>
            <span className="text-xs font-extrabold tracking-wider bg-slate-100 px-3 py-1 rounded">✔ No Hidden Charges Guarantee</span>
          </div>
        </div>
      </div>

      {/* BENTO-PREVIEW COMPONENT */}
      <div className="max-w-7xl mx-auto px-4 -mt-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div
            onClick={() => onNavigateToService("work-permit")}
            className="bg-white border border-slate-100 p-6 rounded-3xl shadow-sm flex flex-col justify-between hover:shadow-md transition-all cursor-pointer"
          >
            <div className="w-10 h-10 bg-blue-50 rounded-2xl flex items-center justify-center text-brand-blue mb-4">
              <Briefcase className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-base text-slate-800 mb-1">Work Permits</h3>
              <p className="text-xs text-slate-500">Legal employment placements with certified LMIA filing.</p>
            </div>
          </div>

          <div
            onClick={() => onNavigateToService("study-visa")}
            className="bg-white border border-slate-100 p-6 rounded-3xl shadow-sm flex flex-col justify-between hover:shadow-md transition-all cursor-pointer"
          >
            <div className="w-10 h-10 bg-green-50 rounded-2xl flex items-center justify-center text-brand-green mb-4">
              <GraduationCap className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-base text-slate-800 mb-1">Study Visa</h3>
              <p className="text-xs text-slate-500">Fast admissions with student block account assistance.</p>
            </div>
          </div>

          <div
            onClick={() => onNavigateToService("permanent-residency")}
            className="bg-white border border-slate-100 p-6 rounded-3xl shadow-sm flex flex-col justify-between hover:shadow-md transition-all cursor-pointer"
          >
            <div className="w-10 h-10 bg-amber-50 rounded-2xl flex items-center justify-center text-brand-amber mb-4">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-base text-slate-800 mb-1">PR Services</h3>
              <p className="text-xs text-slate-500">Seamless Express Entry, PNP, and GSM points routing.</p>
            </div>
          </div>

          <div
            onClick={onNavigateToEnquire}
            className="bg-slate-900 text-white p-6 rounded-3xl shadow-lg flex flex-col justify-between hover:bg-slate-950 transition-all cursor-pointer group"
          >
            <div className="flex justify-between items-center mb-4">
              <span className="text-brand-amber font-mono text-[10px] uppercase font-bold tracking-widest bg-brand-amber/10 px-2 py-0.5 rounded border border-brand-amber/20">Interactive AI</span>
              <ArrowUpRight className="w-5 h-5 text-slate-400 group-hover:text-white group-hover:translate-x-0.5 transition-all" />
            </div>
            <div>
              <h3 className="font-bold text-base mb-1">Visa Eligibility Checker</h3>
              <p className="text-xs text-slate-400 mb-3">Audit your score using our intelligent criteria processor.</p>
              <div className="w-full bg-slate-800 h-1 rounded-full overflow-hidden">
                <div className="bg-brand-blue h-full w-3/4"></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* WHY CHOOSE US */}
      <section className="py-24 px-4 bg-slate-50/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-extrabold tracking-widest uppercase text-brand-blue font-mono bg-blue-50 px-3 py-1 rounded-full">
              The NexFLY Distinction
            </span>
            <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight mt-3 text-slate-900">
              Why Top Executives & Students Choose NexFLY
            </h2>
            <p className="text-slate-500 mt-4 text-xs">
              We replace guesswork with licensed expertise. Our procedures are structured to yield the highest success index in the market.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white/80 backdrop-blur-md border border-slate-100 p-8 rounded-3xl shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all">
              <div className="w-12 h-12 bg-blue-50 text-brand-blue rounded-2xl flex items-center justify-center mb-6">
                <Award className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold mb-3 text-slate-800">Licensed & Regulated</h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                Our operations comply fully with ICCRC (Canada) and MARA (Australia) regulations. Your documentation is drafted and reviewed solely by registered lawyers.
              </p>
            </div>

            <div className="bg-white/80 backdrop-blur-md border border-slate-100 p-8 rounded-3xl shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all">
              <div className="w-12 h-12 bg-green-50 text-brand-green rounded-2xl flex items-center justify-center mb-6">
                <TrendingUp className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold mb-3 text-slate-800">Expert Profiling & Optimization</h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                We analyze your professional credentials and optimize CRS grids. We advise you exactly how to capture maximum points with minimal resistance.
              </p>
            </div>

            <div className="bg-white/80 backdrop-blur-md border border-slate-100 p-8 rounded-3xl shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all">
              <div className="w-12 h-12 bg-amber-50 text-brand-amber rounded-2xl flex items-center justify-center mb-6">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold mb-3 text-slate-800">End-to-End Handholding</h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                From ECA translations and GIC setups to block account filings, interview simulations, and post-landing settlement assistance. We handle everything.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* DETAILED SERVICES / dropdown grid */}
      <section className="py-24 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
            <div className="max-w-2xl">
              <span className="text-xs font-extrabold tracking-widest uppercase text-brand-blue font-mono bg-blue-50 px-3 py-1 rounded-full">
                Accredited Solutions
              </span>
              <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight mt-3 text-slate-900">
                Premium Immigration Subclasses
              </h2>
              <p className="text-slate-500 mt-4 text-xs">
                Explore our specialized migration programs tailored for high-achieving professionals, entrepreneurs, and global scholars.
              </p>
            </div>
            <div className="mt-6 md:mt-0">
              <button
                onClick={onNavigateToEnquire}
                className="px-6 py-3 bg-slate-950 text-white rounded-xl font-bold hover:bg-slate-900 transition-all text-xs flex items-center gap-2 cursor-pointer"
              >
                Launch Assessment Panel
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {SERVICES_DATA.map((service) => {
              const iconMap: { [key: string]: any } = {
                Briefcase,
                GraduationCap,
                ShieldCheck,
                Compass,
                Coins,
                Languages,
                BookOpen,
                UserCheck
              };
              const IconComp = iconMap[service.icon] || Globe;

              return (
                <div
                  key={service.id}
                  onClick={() => onNavigateToService(service.id)}
                  className="group bg-[#F8FAFC] hover:bg-white border border-slate-100 rounded-3xl p-6 transition-all duration-300 hover:shadow-xl cursor-pointer hover:border-brand-blue/30 relative flex flex-col justify-between"
                >
                  <div>
                    <div className="w-12 h-12 bg-white group-hover:bg-brand-blue group-hover:text-white text-brand-blue rounded-2xl flex items-center justify-center transition-colors mb-6 shadow-sm border border-slate-100">
                      <IconComp className="w-5.5 h-5.5" />
                    </div>
                    <h3 className="font-bold text-base text-slate-800 mb-2 group-hover:text-brand-blue transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-xs text-slate-500 leading-relaxed mb-6">
                      {service.description}
                    </p>
                  </div>

                  <div>
                    <div className="space-y-1.5 mb-6">
                      {service.highlights.slice(0, 2).map((h, i) => (
                        <div key={i} className="flex items-center gap-2 text-[10px] font-mono text-slate-600">
                          <Check className="w-3.5 h-3.5 text-brand-green" />
                          <span>{h}</span>
                        </div>
                      ))}
                    </div>
                    <div className="flex items-center gap-1.5 text-xs font-bold text-slate-800 group-hover:text-brand-blue transition-colors">
                      <span>Explore Pathway</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* DESTINATIONS (Country desks) */}
      <section className="py-24 px-4 bg-slate-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-extrabold tracking-widest uppercase text-brand-blue font-mono bg-blue-50 px-3 py-1 rounded-full">
              Global Gateways
            </span>
            <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight mt-3 text-slate-900">
              Interactive Country Desks
            </h2>
            <p className="text-slate-500 mt-4 text-xs">
              NexFLY provides specialized desks for the world's most lucrative and welcoming migration economies.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {DESTINATIONS_DATA.map((country) => (
              <div
                key={country.id}
                onClick={() => setSelectedDestination(country)}
                className="group bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 border border-slate-100 cursor-pointer text-left"
              >
                <div className="h-48 relative overflow-hidden">
                  <img
                    src={country.bgImage}
                    alt={country.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent"></div>
                  <div className="absolute bottom-4 left-6">
                    <span className="text-white font-display font-extrabold text-2xl">{country.name}</span>
                    <span className="block text-[11px] text-slate-200 font-medium">{country.tagline}</span>
                  </div>
                </div>
                <div className="p-6">
                  <div className="grid grid-cols-2 gap-4 border-b border-slate-100 pb-4 mb-4 text-xs">
                    <div>
                      <span className="block text-slate-400 font-medium">Processing Time</span>
                      <span className="font-extrabold text-slate-800">{country.processingTime}</span>
                    </div>
                    <div>
                      <span className="block text-slate-400 font-medium">Success Rate</span>
                      <span className="font-extrabold text-brand-green">{country.successRate}</span>
                    </div>
                  </div>
                  <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed mb-4">
                    {country.description}
                  </p>
                  <div className="flex items-center justify-between text-xs font-bold text-slate-700 group-hover:text-brand-blue transition-colors">
                    <span>Explore Pathways</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DETAILED DESTINATION MODAL */}
      {selectedDestination && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-xl w-full overflow-hidden shadow-2xl relative border border-slate-100 animate-fade-in text-left">
            <div className="h-56 relative">
              <img
                src={selectedDestination.bgImage}
                alt={selectedDestination.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/40 to-transparent"></div>
              <button
                onClick={() => setSelectedDestination(null)}
                className="absolute top-6 right-6 text-white hover:text-slate-200 bg-black/40 backdrop-blur-md p-2 rounded-xl transition-all"
              >
                ✕
              </button>
              <div className="absolute bottom-6 left-8">
                <h3 className="text-2xl font-extrabold text-white">{selectedDestination.name}</h3>
                <p className="text-slate-300 text-xs">{selectedDestination.tagline}</p>
              </div>
            </div>

            <div className="p-8">
              <div className="grid grid-cols-3 gap-4 bg-slate-50 p-4 rounded-2xl mb-6 text-xs">
                <div>
                  <span className="block text-slate-400 mb-0.5">Capital</span>
                  <span className="font-bold text-slate-800">{selectedDestination.capital}</span>
                </div>
                <div>
                  <span className="block text-slate-400 mb-0.5">Languages</span>
                  <span className="font-bold text-slate-800">{selectedDestination.language}</span>
                </div>
                <div>
                  <span className="block text-slate-400 mb-0.5">Audit Ratio</span>
                  <span className="font-bold text-brand-green">{selectedDestination.successRate}</span>
                </div>
              </div>

              <p className="text-slate-500 text-xs leading-relaxed mb-6">{selectedDestination.description}</p>

              <h4 className="font-bold text-slate-800 text-xs mb-3">Popular Official Pathways:</h4>
              <div className="space-y-2.5 mb-8">
                {selectedDestination.popularPaths.map((p, index) => (
                  <div key={index} className="flex items-center gap-2.5 text-slate-700 text-xs bg-slate-50/50 py-2 px-3 rounded-xl border border-slate-100">
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-blue shrink-0"></span>
                    <span className="font-semibold">{p}</span>
                  </div>
                ))}
              </div>

              <div className="flex gap-4">
                <button
                  onClick={() => {
                    setSelectedDestination(null);
                    onNavigateToEnquire();
                  }}
                  className="flex-1 bg-brand-blue text-white py-3 rounded-xl font-bold text-xs hover:bg-blue-600 transition-all shadow-md shadow-brand-blue/20"
                >
                  Assess Eligibility for {selectedDestination.name}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* UPCOMING INTAKES & JOBS ABROAD GRID */}
      <section className="py-24 px-4 bg-white">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 text-left">
          {/* Intakes */}
          <div className="lg:col-span-6 bg-[#F8FAFC] p-8 rounded-3xl border border-slate-200/50">
            <h3 className="font-extrabold text-xl mb-2 font-display">Global Study Intake Calendars</h3>
            <p className="text-xs text-slate-500 mb-6">Securing college offer letters takes up to 45 days. We recommend submitting files early.</p>
            
            <div className="space-y-4">
              {UPCOMING_INTAKES.map((item, idx) => (
                <div key={idx} className="bg-white border border-slate-100 p-4 rounded-xl flex justify-between items-center text-xs">
                  <div>
                    <span className="font-extrabold text-slate-800 block">{item.country}</span>
                    <span className="text-slate-400">{item.season}</span>
                  </div>
                  <div className="text-right">
                    <span className="font-mono text-brand-amber font-bold block">Deadline: {item.deadLine}</span>
                    <span className="text-[10px] text-brand-green font-semibold">{item.status}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Sponsored Jobs */}
          <div className="lg:col-span-6 bg-slate-900 text-white p-8 rounded-3xl relative overflow-hidden">
            <div className="absolute top-[-20%] right-[-10%] w-60 h-60 bg-brand-blue/10 rounded-full blur-3xl"></div>
            <h3 className="font-extrabold text-xl mb-2 font-display">Active Sponsored Vacancies</h3>
            <p className="text-xs text-slate-400 mb-6">Fully compliant corporate employers with certified LMIA / NHS / Subclass quotas ready.</p>
            
            <div className="space-y-4 relative">
              {JOBS_ABROAD.map((job, idx) => (
                <div key={idx} className="bg-white/5 border border-white/10 p-4 rounded-xl flex justify-between items-center text-xs">
                  <div>
                    <span className="font-extrabold text-slate-200 block">{job.title}</span>
                    <span className="text-slate-400">{job.country}</span>
                  </div>
                  <div className="text-right">
                    <span className="font-mono text-brand-amber font-bold block">{job.salary}</span>
                    <span className="text-[10px] text-emerald-400 font-semibold">{job.visaSponsor}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SUCCESS STORIES SECTION */}
      <section className="py-24 px-4 bg-slate-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-extrabold tracking-widest uppercase text-brand-blue font-mono bg-blue-50 px-3 py-1 rounded-full">
              Success Indexes
            </span>
            <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight mt-3 text-slate-900">
              Approved Portfolios Spotlight
            </h2>
            <p className="text-slate-500 mt-4 text-xs">
              Every profile holds different challenges. We structure submissions to provide bulletproof compliance.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {SUCCESS_STORIES_DATA.map((story) => (
              <div key={story.id} className="bg-white rounded-3xl overflow-hidden border border-slate-100 shadow-sm flex flex-col justify-between">
                <div className="h-56 relative overflow-hidden">
                  <img src={story.image} alt={story.name} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent"></div>
                  <span className="absolute top-4 left-4 bg-brand-blue text-white font-mono text-[9px] font-bold px-2.5 py-1 rounded-lg">
                    {story.timeline}
                  </span>
                  <div className="absolute bottom-4 left-6">
                    <span className="text-white font-bold text-lg">{story.name}</span>
                    <span className="block text-xs text-slate-300">{story.visaType}</span>
                  </div>
                </div>
                <div className="p-6">
                  <p className="text-xs text-slate-500 leading-relaxed italic mb-4">
                    "{story.quote}"
                  </p>
                  <span className="text-[10px] font-mono text-slate-400 uppercase font-bold">
                    Target Nation: {story.country} {story.flag}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DYNAMIC RETENTION BOOKING CALENDAR */}
      <section id="booking" className="py-24 px-4 bg-white border-t border-slate-100">
        <div className="max-w-4xl mx-auto">
          <div className="bg-[#F8FAFC] border border-slate-200/50 rounded-3xl p-8 sm:p-12 shadow-xl grid grid-cols-1 md:grid-cols-12 gap-8 items-center text-left">
            <div className="md:col-span-5">
              <span className="text-[10px] font-mono font-bold text-brand-blue bg-blue-50 px-2 py-1 rounded">VIP APPOINTMENT GATEWAY</span>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-4 mb-3 font-display">Schedule Your Regulatory Briefing</h3>
              <p className="text-slate-500 text-xs leading-relaxed mb-6">
                Reserve your direct 1-on-1 strategy briefing with our lead licensed RCIC or MARA practitioners. No waiting lists. Direct attorney verification.
              </p>
              <div className="space-y-3 font-mono text-[11px] text-slate-500">
                <div className="flex items-center gap-2">
                  <span className="text-brand-green">✓</span> Secure video conference link provided
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-brand-green">✓</span> 100% legal confidentiality guaranteed
                </div>
              </div>
            </div>

            <div className="md:col-span-7 bg-white p-6 sm:p-8 rounded-2xl border border-slate-100 shadow-sm">
              {bookingSuccess ? (
                <div className="py-12 text-center">
                  <div className="w-12 h-12 bg-green-50 rounded-full flex items-center justify-center text-brand-green border border-green-100 mx-auto mb-4">
                    ✓
                  </div>
                  <h4 className="font-extrabold text-lg text-slate-900 mb-1">Appointment Reserved!</h4>
                  <p className="text-xs text-slate-500 max-w-xs mx-auto">
                    Thank you, {bookingForm.name}. A confirmation calendar invite with secure link credentials has been dispatched to {bookingForm.email}.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleBookingSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1 font-mono">Full Name</label>
                      <input
                        type="text"
                        required
                        placeholder="Johnathan Doe"
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-brand-blue font-medium text-slate-800 text-xs"
                        value={bookingForm.name}
                        onChange={(e) => setBookingForm({ ...bookingForm, name: e.target.value })}
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1 font-mono">Email Address</label>
                      <input
                        type="email"
                        required
                        placeholder="john@example.com"
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-brand-blue font-medium text-slate-800 text-xs"
                        value={bookingForm.email}
                        onChange={(e) => setBookingForm({ ...bookingForm, email: e.target.value })}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1 font-mono">Mobile Number</label>
                      <input
                        type="tel"
                        required
                        placeholder="+91 99998 63959"
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-brand-blue font-medium text-slate-800 text-xs"
                        value={bookingForm.phone}
                        onChange={(e) => setBookingForm({ ...bookingForm, phone: e.target.value })}
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1 font-mono">Immigration Path</label>
                      <select
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-brand-blue font-medium text-slate-800 text-xs bg-white"
                        value={bookingForm.visaInterest}
                        onChange={(e) => setBookingForm({ ...bookingForm, visaInterest: e.target.value })}
                      >
                        <option value="Permanent Residency">Permanent Residency (PR)</option>
                        <option value="Work Permit">Work Permit</option>
                        <option value="Study Visa">Study Visa</option>
                        <option value="Investor Visa">Investor Visa</option>
                      </select>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-brand-blue text-white py-3 rounded-xl font-extrabold text-xs hover:bg-blue-600 transition-all shadow-md shadow-brand-blue/10 cursor-pointer flex items-center justify-center gap-2"
                  >
                    Confirm Strategic Briefing
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ACCORDION FAQ SECTION */}
      <section className="py-24 px-4 bg-slate-50 border-t border-slate-100">
        <div className="max-w-4xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-extrabold tracking-widest uppercase text-brand-blue font-mono bg-blue-50 px-3 py-1 rounded-full">
              Common Inquiries
            </span>
            <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight mt-3 text-slate-900">
              Demystifying the Visas Process
            </h2>
            <p className="text-slate-500 mt-4 text-xs">
              Get immediate answers to structural questions regarding points audit frameworks, fees, and processing speeds.
            </p>
          </div>

          <div className="space-y-4">
            {FAQS_DATA.map((faq) => {
              const isExpanded = expandedFaq === faq.id;
              return (
                <div
                  key={faq.id}
                  className="border border-slate-100 rounded-2xl bg-white overflow-hidden transition-all text-left shadow-xs"
                >
                  <button
                    onClick={() => setExpandedFaq(isExpanded ? null : faq.id)}
                    className="w-full flex justify-between items-center py-5 px-6 font-bold text-slate-800 text-xs hover:text-brand-blue transition-colors text-left"
                  >
                    <span>{faq.question}</span>
                    <span className="shrink-0 p-1 bg-slate-50 rounded-lg border border-slate-100 ml-4">
                      {isExpanded ? <ChevronUp className="w-4 h-4 text-slate-400" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
                    </span>
                  </button>
                  {isExpanded && (
                    <div className="px-6 pb-6 pt-1 text-xs text-slate-500 leading-relaxed border-t border-slate-100 bg-slate-50/20">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
