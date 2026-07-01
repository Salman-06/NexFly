import React, { useState, useEffect } from "react";
import { Menu, X, Globe, Phone, Mail, Sparkles, ArrowRight, ChevronDown, ChevronRight } from "lucide-react";

interface HeaderProps {
  currentPage: string;
  currentServiceId?: string;
  onNavigate: (pageId: string, serviceId?: string) => void;
}

export default function Header({ currentPage, currentServiceId, onNavigate }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isMobileDropdownOpen, setIsMobileDropdownOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const servicesList = [
    { name: "Work Permit", id: "work-permit" },
    { name: "Study Visa", id: "study-visa" },
    { name: "Permanent Residency", id: "permanent-residency" },
    { name: "Tourist Visa", id: "tourist-visa" },
    { name: "Investor Visa", id: "investor-visa" },
    { name: "IELTS & PTE Coaching", id: "ielts-pte-coaching" },
    { name: "German Language Prep", id: "german-prep" },
    { name: "Elite Consultation", id: "elite-consultation" }
  ];

  return (
    <>
      {/* Top Banner */}
      <div className="bg-slate-900 text-slate-400 text-xs py-2 px-4 border-b border-slate-800 hidden md:block">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1 text-[11px]">
              <Phone className="w-3.5 h-3.5 text-brand-blue" />
              +1 (800) 555-NEXF
            </span>
            <span className="flex items-center gap-1 text-[11px]">
              <Mail className="w-3.5 h-3.5 text-brand-blue" />
              elite@nexfly.com
            </span>
          </div>
          <div className="flex items-center gap-4 font-mono text-[11px]">
            <span className="flex items-center gap-1.5 text-brand-amber bg-brand-amber/10 px-2 py-0.5 rounded border border-brand-amber/20">
              <Sparkles className="w-3 h-3" />
              RCIC & MARA Certified Advisory
            </span>
            <span>Mon - Sat: 9:00 AM - 6:00 PM (IST)</span>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <header className="fixed top-0 md:top-8 left-0 right-0 z-40 transition-all duration-300 mx-auto px-4 w-full max-w-7xl">
        <div
          className={`w-full rounded-2xl transition-all duration-300 ${
            isScrolled || currentPage !== "home"
              ? "bg-white/95 backdrop-blur-xl shadow-lg border border-slate-100 py-3"
              : "bg-white/40 md:bg-transparent backdrop-blur-md md:backdrop-blur-none py-5 border-b border-slate-100 md:border-b-0"
          }`}
        >
          <div className="px-4 md:px-8 flex justify-between items-center">
            
            {/* Logo */}
            <button
              onClick={() => onNavigate("home")}
              className="flex items-center gap-2 group cursor-pointer text-left focus:outline-none"
            >
              <div className="w-10 h-10 bg-gradient-to-tr from-brand-blue to-blue-600 rounded-xl flex items-center justify-center text-white font-extrabold text-xl shadow-md shadow-brand-blue/30 group-hover:scale-105 transition-transform">
                <Globe className="w-5.5 h-5.5 animate-spin-slow" />
              </div>
              <div>
                <span className="text-xl font-display font-extrabold tracking-tight text-slate-900 group-hover:text-brand-blue transition-colors">
                  Nex<span className="text-brand-blue">FLY</span>
                </span>
                <span className="block text-[9px] font-mono tracking-widest text-slate-400 uppercase font-bold">
                  Immigration Consultancy
                </span>
              </div>
            </button>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-8">
              <button
                onClick={() => onNavigate("home")}
                className={`text-sm font-bold transition-colors cursor-pointer relative py-1 group focus:outline-none ${
                  currentPage === "home" ? "text-brand-blue" : "text-slate-600 hover:text-brand-blue"
                }`}
              >
                Home
              </button>

              <button
                onClick={() => onNavigate("about")}
                className={`text-sm font-bold transition-colors cursor-pointer relative py-1 group focus:outline-none ${
                  currentPage === "about" ? "text-brand-blue" : "text-slate-600 hover:text-brand-blue"
                }`}
              >
                About Us
              </button>

              {/* Services Dropdown */}
              <div
                className="relative"
                onMouseEnter={() => setIsDropdownOpen(true)}
                onMouseLeave={() => setIsDropdownOpen(false)}
              >
                <button
                  className={`text-sm font-bold transition-colors cursor-pointer py-1 flex items-center gap-1 focus:outline-none ${
                    currentPage === "service" ? "text-brand-blue" : "text-slate-600 hover:text-brand-blue"
                  }`}
                >
                  Services
                  <ChevronDown className="w-4 h-4" />
                </button>

                {isDropdownOpen && (
                  <div className="absolute top-full left-0 bg-white/95 backdrop-blur-xl border border-slate-100 rounded-2xl shadow-xl py-3 w-64 animate-fade-in mt-1">
                    <div className="px-4 py-1.5 border-b border-slate-50 mb-1">
                      <span className="text-[10px] font-mono text-slate-400 font-bold uppercase tracking-wider">Visa Pathways</span>
                    </div>
                    {servicesList.map((service) => (
                      <button
                        key={service.id}
                        onClick={() => {
                          onNavigate("service", service.id);
                          setIsDropdownOpen(false);
                        }}
                        className={`w-full text-left px-5 py-2 text-xs font-bold transition-all hover:bg-slate-50 flex justify-between items-center ${
                          currentPage === "service" && currentServiceId === service.id
                            ? "text-brand-blue bg-blue-50/50"
                            : "text-slate-700 hover:text-brand-blue"
                        }`}
                      >
                        {service.name}
                        <ChevronRight className="w-3.5 h-3.5 text-slate-300" />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <button
                onClick={() => onNavigate("blog")}
                className={`text-sm font-bold transition-colors cursor-pointer relative py-1 group focus:outline-none ${
                  currentPage === "blog" ? "text-brand-blue" : "text-slate-600 hover:text-brand-blue"
                }`}
              >
                Blog
              </button>

              <button
                onClick={() => onNavigate("contact")}
                className={`text-sm font-bold transition-colors cursor-pointer relative py-1 group focus:outline-none ${
                  currentPage === "contact" ? "text-brand-blue" : "text-slate-600 hover:text-brand-blue"
                }`}
              >
                Contact Us
              </button>
            </nav>

            {/* Desktop Action Buttons */}
            <div className="hidden lg:flex items-center gap-4">
              <button
                onClick={() => onNavigate("enquire")}
                className="bg-brand-blue text-white text-xs font-bold px-5 py-3 rounded-xl hover:bg-blue-600 transition-all shadow-md shadow-brand-blue/20 hover:shadow-lg hover:shadow-brand-blue/30 hover:-translate-y-0.5 active:translate-y-0 flex items-center gap-2 cursor-pointer group"
              >
                Enquire Us
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </button>
            </div>

            {/* Mobile Hamburger Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 rounded-xl hover:bg-slate-100 transition-colors focus:outline-none text-slate-800"
              aria-label="Toggle Menu"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Flyout Menu */}
        {isMobileMenuOpen && (
          <div className="absolute top-20 left-4 right-4 bg-white/95 backdrop-blur-2xl rounded-2xl shadow-xl border border-slate-100 p-6 flex flex-col gap-4 animate-fade-in lg:hidden z-50 text-left">
            <div className="flex flex-col gap-1.5 border-b border-slate-100 pb-4">
              <button
                onClick={() => {
                  onNavigate("home");
                  setIsMobileMenuOpen(false);
                }}
                className="text-left py-2.5 px-4 rounded-xl text-sm font-bold text-slate-700 hover:bg-slate-50 hover:text-brand-blue"
              >
                Home
              </button>

              <button
                onClick={() => {
                  onNavigate("about");
                  setIsMobileMenuOpen(false);
                }}
                className="text-left py-2.5 px-4 rounded-xl text-sm font-bold text-slate-700 hover:bg-slate-50 hover:text-brand-blue"
              >
                About Us
              </button>

              {/* Mobile Services list */}
              <div className="border-y border-slate-50 py-1 my-1">
                <button
                  onClick={() => setIsMobileDropdownOpen(!isMobileDropdownOpen)}
                  className="w-full text-left py-2.5 px-4 rounded-xl text-sm font-bold text-slate-700 hover:bg-slate-50 flex justify-between items-center"
                >
                  <span>Services</span>
                  <ChevronDown className={`w-4 h-4 transition-transform ${isMobileDropdownOpen ? "rotate-180" : ""}`} />
                </button>

                {isMobileDropdownOpen && (
                  <div className="pl-4 space-y-1 mt-1">
                    {servicesList.map((service) => (
                      <button
                        key={service.id}
                        onClick={() => {
                          onNavigate("service", service.id);
                          setIsMobileMenuOpen(false);
                        }}
                        className="w-full text-left py-2 px-4 rounded-lg text-xs font-semibold text-slate-500 hover:bg-slate-50 hover:text-brand-blue"
                      >
                        {service.name}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <button
                onClick={() => {
                  onNavigate("blog");
                  setIsMobileMenuOpen(false);
                }}
                className="text-left py-2.5 px-4 rounded-xl text-sm font-bold text-slate-700 hover:bg-slate-50 hover:text-brand-blue"
              >
                Blog
              </button>

              <button
                onClick={() => {
                  onNavigate("contact");
                  setIsMobileMenuOpen(false);
                }}
                className="text-left py-2.5 px-4 rounded-xl text-sm font-bold text-slate-700 hover:bg-slate-50 hover:text-brand-blue"
              >
                Contact Us
              </button>
            </div>

            <button
              onClick={() => {
                onNavigate("enquire");
                setIsMobileMenuOpen(false);
              }}
              className="w-full bg-brand-blue text-white text-center py-3 rounded-xl font-bold hover:bg-blue-600 transition-all shadow-md shadow-brand-blue/20 flex items-center justify-center gap-2 text-sm"
            >
              Enquire Us
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </header>
    </>
  );
}
