import React from "react";
import {
  ShieldCheck,
  Award,
  Users,
  Compass,
  CheckCircle,
  Globe,
  Briefcase,
  TrendingUp,
  MapPin,
  Clock,
  Sparkles,
  ArrowRight
} from "lucide-react";

interface AboutViewProps {
  onNavigateToEnquire: () => void;
}

export default function AboutView({ onNavigateToEnquire }: AboutViewProps) {
  const coreValues = [
    {
      icon: ShieldCheck,
      title: "Regulatory Compliance",
      desc: "Our protocols strictly align with ICCRC (Canada) and MARA (Australia) legal directives. Every filing is verified by authorized practitioners, eliminating procedural errors."
    },
    {
      icon: Award,
      title: "100% Contract Transparency",
      desc: "Zero hidden expenses. Our retainer contracts lay out every line item explicitly—visa fee, professional retainer, translation, and biometric fee breakdowns."
    },
    {
      icon: Users,
      title: "Client-Centric Care",
      desc: "We don't treat you like a case file. Our counselors provide personalized handholding from document evaluation to post-landing settlement and housing support."
    },
    {
      icon: Compass,
      title: "Ethical Profile Auditing",
      desc: "If we analyze your profile and find you do not meet the minimum selection quotas, we tell you immediately and draft corrective pathways instead of charging fees."
    }
  ];

  const advisors = [
    {
      name: "Dr. Alistair Vance",
      role: "Lead RCIC Practitioner (No: R708253)",
      specialty: "Canadian Economic Streams & Express Entry Appeals",
      img: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=300&q=80"
    },
    {
      name: "Meenakshi K. Sharma",
      role: "Senior MARA Registered Solicitor",
      specialty: "Australia Skilled Nominated (Subclasses 189, 190 & 491)",
      img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=300&q=80"
    },
    {
      name: "Marcus Reinhardt",
      role: "EU Placement & Chancenkarte Expert",
      specialty: "German Skilled Blue Card & Academic Escrow Operations",
      img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=300&q=80"
    }
  ];

  const milestones = [
    {
      year: "2019",
      title: "Inception of NexFLY",
      desc: "Founded with a single desk in Delhi, focused on providing genuine, licensed consultation for Canadian student visa applicants."
    },
    {
      year: "2021",
      title: "ICCRC Certified Pipeline",
      desc: "Admitted direct RCIC legal consultants onto our executive board, establishing full legal standing for high-tier Express Entry representation."
    },
    {
      year: "2023",
      title: "Pan-Global Expansion",
      desc: "Launched our German Language Prep division and direct MARA desk for Australia, expanding our client capacity across 3 continents."
    },
    {
      year: "2025",
      title: "NexBot AI Integration",
      desc: "Pioneered the immigration sector's first real-time eligibility pre-screening AI, minimizing client assessment delays to seconds."
    },
    {
      year: "2026",
      title: "98% Audited Visa Deliveries",
      desc: "Crossed 500+ successful Permanent Residencies and student block account setups with an audited historical success rate of 98%."
    }
  ];

  return (
    <div className="pt-28 pb-20 animate-fade-in">
      {/* Page Title & Vision */}
      <section className="px-4 max-w-7xl mx-auto mb-16 text-left">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-50 border border-blue-100 rounded-full mb-6">
          <Sparkles className="w-4 h-4 text-brand-blue" />
          <span className="text-xs font-bold uppercase tracking-wider text-brand-blue font-mono">
            Get To Know NexFLY
          </span>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7">
            <h1 className="text-4xl sm:text-6xl font-extrabold text-slate-900 leading-tight tracking-tight mb-6 font-display">
              Pioneering Ethical, Regulated{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-blue to-blue-600">
                Immigration Pathways.
              </span>
            </h1>
            <p className="text-lg text-slate-500 leading-relaxed">
              At NexFLY, we believe global mobility should not be a game of chance. For over seven years, our licensed RCIC and MARA legal practitioners have set a gold standard in global visa consulting, helping professionals, students, and high-net-worth investors turn their international aspirations into solid realities.
            </p>
          </div>
          <div className="lg:col-span-5 bg-gradient-to-tr from-brand-blue/10 to-brand-amber/5 border border-slate-100 p-8 rounded-3xl mt-4 lg:mt-0">
            <div className="text-3xl font-extrabold text-brand-blue mb-4">Our Vision</div>
            <p className="text-sm text-slate-600 leading-relaxed mb-6 font-medium">
              "To eliminate boundaries for talented, motivated individuals by providing flawless, direct-to-lawyer visa administration with zero informational friction."
            </p>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-brand-green font-bold shadow-sm">✓</div>
              <div className="text-xs font-semibold text-slate-700">ISO 9001:2015 Quality System Certified</div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust & Regulators Section */}
      <section className="bg-slate-900 text-white py-20 px-4 mb-20">
        <div className="max-w-7xl mx-auto text-left">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6">
              <span className="text-xs font-bold uppercase tracking-wider text-brand-amber font-mono bg-brand-amber/10 px-3 py-1 rounded border border-brand-amber/20">
                Government Accreditations
              </span>
              <h2 className="text-3xl sm:text-5xl font-extrabold mt-4 mb-6 leading-tight tracking-tight font-display">
                Authorized Representation Only
              </h2>
              <p className="text-slate-400 text-sm leading-relaxed mb-8">
                Immigration departments worldwide (IRCC Canada, Home Affairs Australia, BAMF Germany) strongly recommend filing submissions strictly through recognized legal representatives. At NexFLY, your profile undergoes auditing solely by certified practitioners. We never outsource documentation to non-qualified desk writers.
              </p>
              
              <div className="grid grid-cols-2 gap-6">
                <div className="p-5 bg-white/5 border border-white/10 rounded-2xl">
                  <div className="text-brand-blue font-mono font-bold text-lg mb-1">CICC (Canada)</div>
                  <div className="text-xs text-slate-400 font-semibold mb-2">RCIC Licence No: R708253</div>
                  <p className="text-[11px] text-slate-400">Authorized to draft, audit, and represent Express Entry, PNP, and Family sponsorship appeals before CICC boards.</p>
                </div>
                <div className="p-5 bg-white/5 border border-white/10 rounded-2xl">
                  <div className="text-brand-amber font-mono font-bold text-lg mb-1">MARA (Australia)</div>
                  <div className="text-xs text-slate-400 font-semibold mb-2">Registered Practitioner Desk</div>
                  <p className="text-[11px] text-slate-400">Fully compliant with the Migration Agents Code of Conduct to process high-tier Skilled Nominated visas (189/190).</p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 flex justify-center relative">
              <div className="w-80 h-96 border border-white/10 bg-slate-800/50 backdrop-blur-md rounded-3xl p-8 shadow-2xl relative overflow-hidden flex flex-col justify-between">
                <div className="absolute top-[-5%] right-[-5%] w-32 h-32 bg-brand-blue/10 rounded-full blur-2xl"></div>
                <div className="flex justify-between items-center">
                  <Globe className="w-12 h-12 text-brand-blue/60" />
                  <span className="text-[10px] font-mono text-brand-amber bg-brand-amber/10 border border-brand-amber/20 px-2 py-0.5 rounded uppercase font-bold">Official Seal</span>
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2">Quality & Legal Integrity Assurance</h3>
                  <p className="text-xs text-slate-400 leading-relaxed mb-4">
                    Every retainer signed with NexFLY represents a legal service contract covered by premium indemnity insurance. This protects your interests from day one.
                  </p>
                </div>
                <div className="border-t border-white/10 pt-4 flex justify-between items-center">
                  <span className="text-[9px] font-mono text-slate-400">CODE: NEXFLY-LEGAL-2026</span>
                  <div className="flex items-center gap-1.5 text-xs text-brand-green font-bold">
                    <span>98% Verified Audits</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="px-4 max-w-7xl mx-auto mb-24 text-left">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-extrabold tracking-widest uppercase text-brand-blue font-mono bg-blue-50 px-3 py-1 rounded-full">
            Our Pillars
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight mt-3 text-slate-900">
            Immigration Principles We Live By
          </h2>
          <p className="text-slate-500 mt-4 text-sm">
            Our company guidelines prevent commercial pressure from compromising legal accuracy. We operate on rigid parameters of professional excellence.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {coreValues.map((value, idx) => (
            <div key={idx} className="bg-white border border-slate-100 p-8 rounded-3xl shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 bg-blue-50 text-brand-blue rounded-2xl flex items-center justify-center mb-6">
                  <value.icon className="w-6 h-6" />
                </div>
                <h3 className="font-bold text-lg text-slate-800 mb-3">{value.title}</h3>
                <p className="text-xs text-slate-500 leading-relaxed">{value.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-20 bg-slate-50 border-y border-slate-100 px-4 mb-24">
        <div className="max-w-4xl mx-auto text-left">
          <div className="text-center mb-16">
            <span className="text-xs font-extrabold tracking-widest uppercase text-brand-blue font-mono bg-blue-50 px-3 py-1 rounded-full">
              Our Journey
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight mt-3 text-slate-900">
              The NexFLY Evolution
            </h2>
          </div>

          <div className="relative border-l border-slate-200 ml-4 space-y-12">
            {milestones.map((m, idx) => (
              <div key={idx} className="relative pl-8">
                <div className="absolute -left-3.5 top-0.5 w-7 h-7 rounded-full bg-white border-2 border-brand-blue flex items-center justify-center text-brand-blue font-bold font-mono text-xs shadow-sm">
                  ✓
                </div>
                <div>
                  <span className="inline-block px-3 py-1 bg-brand-blue/10 border border-brand-blue/20 text-brand-blue text-xs font-bold font-mono rounded-lg mb-2">
                    {m.year}
                  </span>
                  <h4 className="text-lg font-bold text-slate-800 mb-1">{m.title}</h4>
                  <p className="text-xs text-slate-500 leading-relaxed max-w-2xl">{m.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership Section */}
      <section className="px-4 max-w-7xl mx-auto mb-24 text-left">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-extrabold tracking-widest uppercase text-brand-blue font-mono bg-blue-50 px-3 py-1 rounded-full">
            The Experts
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight mt-3 text-slate-900">
            Meet Our Legal Advisors
          </h2>
          <p className="text-slate-500 mt-4 text-sm">
            Highly experienced legal counsel members certified by regulatory associations to advocate for files before global boards.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {advisors.map((advisor, idx) => (
            <div key={idx} className="bg-white border border-slate-100 rounded-3xl overflow-hidden shadow-sm hover:shadow-lg transition-all group">
              <div className="h-64 relative overflow-hidden">
                <img
                  src={advisor.img}
                  alt={advisor.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent"></div>
                <div className="absolute bottom-4 left-6">
                  <span className="text-white text-lg font-bold block">{advisor.name}</span>
                  <span className="text-brand-amber font-mono text-[10px] font-bold uppercase tracking-wider">{advisor.role}</span>
                </div>
              </div>
              <div className="p-6">
                <span className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 font-mono">Specialty Core</span>
                <p className="text-xs font-semibold text-slate-700 leading-relaxed">{advisor.specialty}</p>
                <div className="mt-4 border-t border-slate-50 pt-4 flex items-center gap-2 text-[10px] font-mono text-brand-blue font-bold">
                  <span>✓ Licensed Active Board Counselor</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Final CTA */}
      <section className="px-4 max-w-7xl mx-auto">
        <div className="bg-slate-900 text-white rounded-3xl p-8 sm:p-16 text-center relative overflow-hidden shadow-2xl">
          <div className="absolute top-0 right-0 w-80 h-80 bg-brand-blue/10 rounded-full blur-[100px] pointer-events-none"></div>
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-brand-amber/5 rounded-full blur-[100px] pointer-events-none"></div>
          
          <span className="text-xs font-bold uppercase tracking-wider text-brand-amber font-mono bg-white/5 border border-white/10 px-3 py-1 rounded">
            Partner with licensed leaders
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold mt-6 mb-4 max-w-2xl mx-auto tracking-tight font-display">
            Ready to secure your accredited visa evaluation?
          </h2>
          <p className="text-slate-400 text-sm sm:text-base max-w-lg mx-auto mb-10 leading-relaxed">
            Take the first step. Enter your professional parameters, experience years, and English language scores to receive a 100% legal pre-screening evaluation from our RCIC team.
          </p>

          <button
            onClick={onNavigateToEnquire}
            className="px-8 py-4 bg-white text-slate-900 rounded-xl font-bold flex items-center justify-center gap-3 hover:bg-slate-100 transition-all shadow-xl shadow-white/5 mx-auto cursor-pointer group"
          >
            Start Profile Inquiry
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </section>
    </div>
  );
}
