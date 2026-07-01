import React, { useState } from "react";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Globe,
  CheckCircle,
  ShieldCheck,
  Send,
  HelpCircle,
  Sparkles,
  ChevronDown,
  ChevronUp
} from "lucide-react";

export default function ContactView() {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [contactName, setContactName] = useState("");
  const [activeOffice, setActiveOffice] = useState("Delhi");
  const [expandedFaq, setExpandedFaq] = useState<number | null>(0);

  const offices = [
    {
      id: "Delhi",
      city: "Delhi NCR HQ (India)",
      address: "7th Floor, Wing-A, Prime Horizon Plaza, DLF Sector 62, Noida, NCR, India",
      phone: "+91 99998-NEXFLY",
      email: "delhi@nexfly.com",
      hours: "Mon - Sat: 9:00 AM - 6:00 PM (IST)",
      status: "Active Admin Hub",
      mapUrl: "https://images.unsplash.com/photo-1587474260584-136574528ed5?auto=format&fit=crop&w=400&q=80"
    },
    {
      id: "Ottawa",
      city: "Ottawa Desk (Canada)",
      address: "Suite 412, Metcalfe Executive Towers, Ottawa, ON K1P 5L6, Canada",
      phone: "+1 (800) 555-NEXF",
      email: "ottawa@nexfly.com",
      hours: "Mon - Fri: 8:00 AM - 5:00 PM (EST)",
      status: "Licensed RCIC Hub",
      mapUrl: "https://images.unsplash.com/photo-1507608869274-d3177c8bb4c7?auto=format&fit=crop&w=400&q=80"
    },
    {
      id: "Berlin",
      city: "Berlin Office (Germany)",
      address: "Friedrichstraße 95, 10117 Berlin, Germany",
      phone: "+49 30 206090",
      email: "berlin@nexfly.com",
      hours: "Mon - Fri: 9:00 AM - 5:00 PM (CET)",
      status: "EU Placement Partner Desk",
      mapUrl: "https://images.unsplash.com/photo-1467269204594-9661b134dd2b?auto=format&fit=crop&w=400&q=80"
    },
    {
      id: "Sydney",
      city: "Sydney Desk (Australia)",
      address: "Level 14, Martin Place Towers, Sydney, NSW 2000, Australia",
      phone: "+61 2 9221 1111",
      email: "sydney@nexfly.com",
      hours: "Mon - Fri: 8:30 AM - 5:30 PM (AEST)",
      status: "Licensed MARA Hub",
      mapUrl: "https://images.unsplash.com/photo-1523482596112-99d82e109187?auto=format&fit=crop&w=400&q=80"
    }
  ];

  const contactFaqs = [
    {
      q: "What is your typical turnaround response timeline?",
      a: "All online assessment inquiries submitted during active duty hours are routed directly to licensed RCIC/MARA case desks. We guarantee a response with initial assessment notes within 2 business hours."
    },
    {
      q: "Can I drop off physical documents at your offices?",
      a: "Yes. Our Delhi and Ottawa offices have dedicated secure document dropboxes. However, for faster and fully tracked processing, we highly recommend uploading scanned PDFs through our secure portal instead."
    },
    {
      q: "Do you offer physical parking facilities at the Delhi NCR hub?",
      a: "Yes. Prime Horizon Plaza features secure basement parking for visitors. Please register your vehicle number at the main plaza entrance for free parking validation."
    },
    {
      q: "Do I need a prior appointment to visit your offices in person?",
      a: "To ensure that our registered RCIC and MARA lawyers are fully available for your file, we operate on an appointment-only basis. You can schedule a private session through our Enquire Us page."
    }
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactName.trim()) return;
    setFormSubmitted(true);
  };

  const currentOffice = offices.find(o => o.id === activeOffice) || offices[0];

  return (
    <div className="pt-28 pb-20 animate-fade-in text-left">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Title Block */}
        <div className="mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-50 border border-blue-100 rounded-full mb-4">
            <Sparkles className="w-4 h-4 text-brand-blue" />
            <span className="text-xs font-bold uppercase tracking-wider text-brand-blue font-mono">Connect Instantly</span>
          </div>
          <h1 className="text-4xl sm:text-6xl font-extrabold text-slate-900 leading-none tracking-tight mb-4 font-display">
            Direct Administrative{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-blue to-blue-600">
              Support Desks.
            </span>
          </h1>
          <p className="text-slate-500 text-sm sm:text-base max-w-xl">
            Get in touch directly with our global office coordinators to arrange secure documents vetting or schedule private counsel consultations.
          </p>
        </div>

        {/* Contact info cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-16">
          <div className="bg-white border border-slate-100 p-6 rounded-2xl shadow-xs">
            <MapPin className="w-8 h-8 text-brand-blue mb-4" />
            <h3 className="font-extrabold text-slate-800 text-sm mb-1">Administrative HQ</h3>
            <p className="text-slate-500 text-xs leading-relaxed">Noida Sec-62, Delhi NCR, India</p>
          </div>
          <div className="bg-white border border-slate-100 p-6 rounded-2xl shadow-xs">
            <Phone className="w-8 h-8 text-brand-blue mb-4" />
            <h3 className="font-extrabold text-slate-800 text-sm mb-1">Toll-Free Helpline</h3>
            <p className="text-slate-500 text-xs leading-relaxed">+1 (800) 555-NEXF</p>
          </div>
          <div className="bg-white border border-slate-100 p-6 rounded-2xl shadow-xs">
            <Mail className="w-8 h-8 text-brand-blue mb-4" />
            <h3 className="font-extrabold text-slate-800 text-sm mb-1">Email Inquiries</h3>
            <p className="text-slate-500 text-xs leading-relaxed">elite@nexfly.com</p>
          </div>
          <div className="bg-white border border-slate-100 p-6 rounded-2xl shadow-xs">
            <Clock className="w-8 h-8 text-brand-blue mb-4" />
            <h3 className="font-extrabold text-slate-800 text-sm mb-1">Working Hours</h3>
            <p className="text-slate-500 text-xs leading-relaxed">Mon - Sat: 9:00 AM - 6:00 PM</p>
          </div>
        </div>

        {/* Interactive map / branches grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-20">
          
          {/* Left Column: Office details simulator */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white border border-slate-100 p-8 rounded-3xl shadow-sm">
              <h3 className="font-extrabold text-lg text-slate-900 mb-6 font-display">Our Regional Locations</h3>
              
              {/* Tabs list */}
              <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 gap-2.5 mb-8">
                {offices.map((office) => (
                  <button
                    key={office.id}
                    onClick={() => setActiveOffice(office.id)}
                    className={`px-4 py-3 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                      activeOffice === office.id
                        ? "bg-slate-900 text-white shadow-md"
                        : "bg-slate-50 text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                    }`}
                  >
                    {office.id}
                  </button>
                ))}
              </div>

              {/* Displayed office specs */}
              <div className="space-y-4">
                <div className="h-44 rounded-2xl overflow-hidden relative border border-slate-100">
                  <img src={currentOffice.mapUrl} alt={currentOffice.city} className="w-full h-full object-cover" />
                  <div className="absolute top-4 left-4 bg-slate-900 text-white font-mono text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded border border-white/10">
                    {currentOffice.status}
                  </div>
                </div>

                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 font-mono">Full Physical Address</span>
                  <p className="text-xs font-semibold text-slate-800 mt-1 leading-relaxed">{currentOffice.address}</p>
                </div>

                <div className="grid grid-cols-2 gap-4 pt-2 border-t border-slate-50 text-xs">
                  <div>
                    <span className="text-[10px] text-slate-400 font-mono font-bold block uppercase">Helpline</span>
                    <span className="font-bold text-slate-700">{currentOffice.phone}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 font-mono font-bold block uppercase">Email</span>
                    <span className="font-bold text-slate-700">{currentOffice.email}</span>
                  </div>
                </div>

                <div className="bg-slate-50 p-3 rounded-xl border border-slate-100 flex items-center gap-2 text-xs text-slate-500">
                  <Clock className="w-4 h-4 text-brand-blue shrink-0" />
                  <span>{currentOffice.hours}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Callback Request form */}
          <div className="lg:col-span-7 bg-white border border-slate-100 rounded-3xl p-8 sm:p-12 shadow-md">
            {formSubmitted ? (
              <div className="py-16 text-center animate-fade-in">
                <div className="w-14 h-14 bg-green-50 rounded-full flex items-center justify-center text-brand-green border border-green-100 mx-auto mb-4">
                  <CheckCircle className="w-6 h-6" />
                </div>
                <h3 className="font-extrabold text-2xl text-slate-900 mb-2">Assessment Request Submitted!</h3>
                <p className="text-xs text-slate-500 leading-relaxed max-w-sm mx-auto mb-6">
                  Thank you <span className="font-bold text-slate-800">{contactName}</span>. Your details have been parsed by our lead administrative coordinator desk. We will reach back within 2 business hours.
                </p>
                <button
                  onClick={() => { setFormSubmitted(false); setContactName(""); }}
                  className="px-6 py-2 bg-slate-100 text-slate-700 font-bold rounded-xl text-xs"
                >
                  Send another request
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <h3 className="font-extrabold text-xl text-slate-900 mb-2 font-display">Schedule a Priority Assessment Call</h3>
                  <p className="text-slate-400 text-xs">Enter your professional parameters to arrange a direct callback callback from our registered case managers.</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 font-mono">Your Full Name</label>
                    <input
                      type="text"
                      required
                      placeholder="John Smith"
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:border-brand-blue font-medium text-slate-800 text-xs transition-all"
                      value={contactName}
                      onChange={(e) => setContactName(e.target.value)}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 font-mono">Mobile Number</label>
                    <input
                      type="tel"
                      required
                      placeholder="+91 99998 63959"
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:border-brand-blue font-medium text-slate-800 text-xs transition-all"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 font-mono">Target Country</label>
                    <select className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:border-brand-blue font-medium text-slate-800 text-xs transition-all bg-white">
                      <option>Canada 🇨🇦</option>
                      <option>Australia 🇦🇺</option>
                      <option>Germany 🇩🇪</option>
                      <option>United Kingdom 🇬🇧</option>
                      <option>Singapore 🇸🇬</option>
                      <option>Europe 🇪🇺</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 font-mono">Selected Subclass</label>
                    <select className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:border-brand-blue font-medium text-slate-800 text-xs transition-all bg-white">
                      <option>Work Permit Route</option>
                      <option>Study Visa Placements</option>
                      <option>Permanent Residency (PR)</option>
                      <option>Tourist & Visitor Visa</option>
                      <option>Investor & Golden Visa</option>
                      <option>IELTS & language prep</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 font-mono">Professional Case Context (Optional)</label>
                  <textarea
                    rows={4}
                    placeholder="Enter any details regarding years of experience, current job roles, or historical visa rejections..."
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:border-brand-blue font-medium text-slate-800 text-xs transition-all"
                  />
                </div>

                <div className="flex items-center gap-2 bg-slate-50 p-4 rounded-xl border border-slate-100 text-[10px] text-slate-500 font-mono leading-relaxed">
                  <ShieldCheck className="w-4 h-4 text-brand-green shrink-0" />
                  <span>NexFLY adheres strictly to AES-256 standard encryption algorithms. Your professional parameters are protected under legal client privacy contracts.</span>
                </div>

                <button
                  type="submit"
                  className="w-full bg-slate-900 hover:bg-slate-800 text-white py-4 rounded-xl font-bold transition-all text-xs flex items-center justify-center gap-2 cursor-pointer shadow-md shadow-slate-900/10"
                >
                  Send Callback Request
                  <Send className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>

        </div>

        {/* Contact Specific FAQ accordion */}
        <div className="max-w-3xl mx-auto mb-10">
          <h3 className="font-extrabold text-xl text-slate-900 mb-6 text-center font-display">Common Administrative Inquiries</h3>
          <div className="space-y-3">
            {contactFaqs.map((faq, idx) => {
              const isExpanded = expandedFaq === idx;
              return (
                <div key={idx} className="border border-slate-100 bg-white rounded-2xl overflow-hidden shadow-xs transition-all">
                  <button
                    onClick={() => setExpandedFaq(isExpanded ? null : idx)}
                    className="w-full flex justify-between items-center py-4 px-6 font-bold text-slate-800 text-xs hover:text-brand-blue transition-colors text-left"
                  >
                    <span>{faq.q}</span>
                    {isExpanded ? <ChevronUp className="w-4 h-4 text-slate-400 shrink-0 ml-2" /> : <ChevronDown className="w-4 h-4 text-slate-400 shrink-0 ml-2" />}
                  </button>
                  {isExpanded && (
                    <div className="px-6 pb-4 pt-1 text-[11px] text-slate-500 leading-relaxed border-t border-slate-100 bg-slate-50/30">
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
  );
}
