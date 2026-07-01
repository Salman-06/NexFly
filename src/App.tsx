import React, { useState, useEffect, useRef } from "react";
import {
  Globe,
  Phone,
  Mail,
  Sparkles,
  ArrowRight,
  MessageSquare,
  Send,
  X,
  Bot,
  ExternalLink
} from "lucide-react";
import Header from "./components/Header";
import HomeView from "./components/pages/HomeView";
import AboutView from "./components/pages/AboutView";
import ServiceDetailView from "./components/pages/ServiceDetailView";
import BlogView from "./components/pages/BlogView";
import ContactView from "./components/pages/ContactView";
import EnquireView from "./components/pages/EnquireView";
import { ChatMessage } from "./types";
import { DESTINATIONS_DATA } from "./data";

export default function App() {
  // Navigation Routing States
  const [currentPage, setCurrentPage] = useState<string>("home");
  const [currentServiceId, setCurrentServiceId] = useState<string>("work-permit");

  // AI Chatbot States
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [chatMessage, setChatMessage] = useState("");
  const [chatHistory, setChatHistory] = useState<ChatMessage[]>([
    {
      id: "welcome",
      role: "model",
      content: "Hello! Welcome to **NexFLY Immigration**. I am **NexBot**, your accredited AI visa consultant. How may I assist you with your international dream today? (e.g., *'What is the German Opportunity Card?'* or *'How can I get Canada PR?'*)",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [isChatTyping, setIsChatTyping] = useState(false);
  const chatBottomRef = useRef<HTMLDivElement>(null);

  // Auto scroll chat to bottom
  useEffect(() => {
    if (chatBottomRef.current) {
      chatBottomRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [chatHistory, isChatTyping]);

  // Route Navigator Handler
  const handleNavigation = (pageId: string, serviceId?: string) => {
    setCurrentPage(pageId);
    if (serviceId) {
      setCurrentServiceId(serviceId);
    }
    // Always scroll window to top on page change
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Submit AI Chat
  const handleSendChat = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatMessage.trim()) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      role: "user",
      content: chatMessage,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setChatHistory(prev => [...prev, userMsg]);
    const currentQuery = chatMessage;
    setChatMessage("");
    setIsChatTyping(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: currentQuery,
          history: chatHistory.map(m => ({ role: m.role, content: m.content }))
        })
      });

      if (!response.ok) throw new Error("Could not fetch NexBot response");
      const data = await response.json();

      setChatHistory(prev => [...prev, {
        id: (Date.now() + 1).toString(),
        role: "model",
        content: data.response,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }]);
    } catch (error) {
      setChatHistory(prev => [...prev, {
        id: (Date.now() + 1).toString(),
        role: "model",
        content: "I encountered a slight connection error while checking our regulatory base. However, our direct RCIC counselor helpline remains available at **+1 (800) 555-NEXF**!",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }]);
    } finally {
      setIsChatTyping(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 relative selection:bg-brand-blue selection:text-white flex flex-col justify-between">
      
      {/* Background Ambient Blur Meshes */}
      <div className="absolute top-[-10%] left-[-10%] w-[45vw] h-[45vw] bg-brand-blue/5 rounded-full blur-[140px] pointer-events-none"></div>
      <div className="absolute top-[35%] right-[-10%] w-[40vw] h-[40vw] bg-brand-amber/5 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-[10%] left-[5%] w-[45vw] h-[45vw] bg-brand-green/5 rounded-full blur-[140px] pointer-events-none"></div>

      <div>
        {/* Sticky Premium Header */}
        <Header
          currentPage={currentPage}
          currentServiceId={currentServiceId}
          onNavigate={handleNavigation}
        />

        {/* PAGE CONTENT ROUTER */}
        <main>
          {currentPage === "home" && (
            <HomeView
              onNavigateToService={(id) => handleNavigation("service", id)}
              onNavigateToEnquire={() => handleNavigation("enquire")}
              onNavigateToAbout={() => handleNavigation("about")}
              onNavigateToContact={() => handleNavigation("contact")}
            />
          )}

          {currentPage === "about" && (
            <AboutView onNavigateToEnquire={() => handleNavigation("enquire")} />
          )}

          {currentPage === "service" && (
            <ServiceDetailView
              serviceId={currentServiceId}
              onNavigateToEnquire={() => handleNavigation("enquire")}
            />
          )}

          {currentPage === "blog" && (
            <BlogView
              onNavigateToEnquire={() => handleNavigation("enquire")}
            />
          )}

          {currentPage === "contact" && (
            <ContactView />
          )}

          {currentPage === "enquire" && (
            <EnquireView />
          )}
        </main>
      </div>

      {/* FOOTER */}
      <footer className="bg-slate-900 text-slate-400 border-t border-slate-800 pt-16 pb-8 mt-20 shrink-0">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12 text-left">
            
            {/* Col 1: Brand details */}
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <div className="w-9 h-9 bg-brand-blue rounded-lg flex items-center justify-center text-white font-extrabold text-lg">
                  <Globe className="w-5 h-5" />
                </div>
                <span className="text-xl font-display font-extrabold tracking-tight text-white">
                  Nex<span className="text-brand-blue">FLY</span>
                </span>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">
                NexFLY is a premier regulated immigration consultancy. We secure global placement, citizenship, and student visa approvals utilizing licensed RCIC and MARA legal frameworks.
              </p>
              <div className="flex items-center gap-1.5 text-xs text-brand-amber font-mono font-bold bg-brand-amber/10 px-2.5 py-1 rounded border border-brand-amber/20 w-max">
                RCIC Number: R708253
              </div>
            </div>

            {/* Col 2: Quick Links */}
            <div>
              <h4 className="font-bold text-white text-sm mb-4 font-mono uppercase tracking-wider">Navigations</h4>
              <ul className="space-y-2.5 text-xs font-semibold">
                <li><button onClick={() => handleNavigation("home")} className="hover:text-white transition-colors cursor-pointer text-left focus:outline-none">Home Landing</button></li>
                <li><button onClick={() => handleNavigation("about")} className="hover:text-white transition-colors cursor-pointer text-left focus:outline-none">About Us</button></li>
                <li><button onClick={() => handleNavigation("blog")} className="hover:text-white transition-colors cursor-pointer text-left focus:outline-none">Immigration Blog</button></li>
                <li><button onClick={() => handleNavigation("contact")} className="hover:text-white transition-colors cursor-pointer text-left focus:outline-none">Contact Us</button></li>
                <li><button onClick={() => handleNavigation("enquire")} className="hover:text-white transition-colors cursor-pointer text-left focus:outline-none text-brand-blue">Interactive Pre-Screening</button></li>
              </ul>
            </div>

            {/* Col 3: Popular pathways */}
            <div>
              <h4 className="font-bold text-white text-sm mb-4 font-mono uppercase tracking-wider">Popular Pathways</h4>
              <ul className="space-y-2.5 text-xs font-semibold">
                <li><button onClick={() => handleNavigation("service", "work-permit")} className="hover:text-white transition-colors cursor-pointer text-left focus:outline-none">Work Permits</button></li>
                <li><button onClick={() => handleNavigation("service", "study-visa")} className="hover:text-white transition-colors cursor-pointer text-left focus:outline-none">Study Visas</button></li>
                <li><button onClick={() => handleNavigation("service", "permanent-residency")} className="hover:text-white transition-colors cursor-pointer text-left focus:outline-none">Permanent Residency</button></li>
                <li><button onClick={() => handleNavigation("service", "investor-visa")} className="hover:text-white transition-colors cursor-pointer text-left focus:outline-none">Investor Visas</button></li>
              </ul>
            </div>

            {/* Col 4: Newsletter */}
            <div className="space-y-4">
              <h4 className="font-bold text-white text-sm mb-4 font-mono uppercase tracking-wider">Policy Bulletins</h4>
              <p className="text-xs text-slate-400">Subscribe to receive immediate email bulletins regarding draw CRS cuts and quota openings.</p>
              <form onSubmit={(e) => { e.preventDefault(); alert("Successfully subscribed to NexFLY policy alerts."); }} className="flex gap-2">
                <input
                  type="email"
                  required
                  placeholder="your@work.com"
                  className="bg-slate-800 text-white rounded-xl px-3 py-2 text-xs w-full focus:outline-none focus:ring-1 focus:ring-brand-blue"
                />
                <button type="submit" className="bg-brand-blue text-white px-4 py-2 rounded-xl text-xs font-bold hover:bg-blue-600 transition-all shrink-0 cursor-pointer">
                  Subscribe
                </button>
              </form>
            </div>
          </div>

          <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center text-xs font-mono text-slate-500">
            <div>
              <span>© {new Date().getFullYear()} NexFLY Immigration Consultancy Private Limited. All rights reserved.</span>
            </div>
            <div className="flex gap-4 mt-4 md:mt-0">
              <a href="#" className="hover:text-white">Privacy Contract</a>
              <span>•</span>
              <a href="#" className="hover:text-white">Terms of Registry</a>
              <span>•</span>
              <a href="https://www.nexfly.co.in/" target="_blank" rel="noopener noreferrer" className="hover:text-white flex items-center gap-1 text-brand-blue">
                <span>Original Site</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* AI FLOATING CHATBOT COMPONENT (NexBot) */}
      <div className="fixed bottom-6 right-6 z-40">
        {!isChatOpen ? (
          <button
            onClick={() => setIsChatOpen(true)}
            className="bg-brand-blue hover:bg-blue-600 text-white p-4.5 rounded-full shadow-2xl hover:-translate-y-1 active:translate-y-0 transition-all flex items-center justify-center cursor-pointer relative group border-0"
            id="chatbot-bubble"
          >
            <div className="absolute -top-1 -right-1 w-3 h-3 bg-brand-green rounded-full border-2 border-white animate-pulse"></div>
            <Bot className="w-6 h-6" />
            <span className="absolute right-14 bg-slate-900 text-white text-xs font-bold font-sans py-1 px-3 rounded-lg shadow opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
              NexBot Active
            </span>
          </button>
        ) : (
          <div className="bg-white rounded-3xl shadow-2xl border border-slate-100 w-80 sm:w-[360px] h-[480px] flex flex-col justify-between overflow-hidden animate-fade-in">
            {/* Chatbot Header */}
            <div className="bg-slate-900 text-white p-4 flex justify-between items-center shrink-0">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 bg-brand-blue rounded-xl flex items-center justify-center text-white relative">
                  <Bot className="w-4.5 h-4.5" />
                  <span className="absolute bottom-0 right-0 w-2 h-2 bg-brand-green rounded-full border border-slate-950"></span>
                </div>
                <div>
                  <span className="block font-bold text-sm">NexBot AI Consultant</span>
                  <span className="block text-[10px] text-emerald-400 font-mono">Licensed regulatory desk</span>
                </div>
              </div>
              <button
                onClick={() => setIsChatOpen(false)}
                className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800 transition-all border-0 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Chat Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50 text-left">
              {chatHistory.map((m) => {
                const isModel = m.role === "model";
                return (
                  <div key={m.id} className={`flex flex-col ${isModel ? "items-start" : "items-end"}`}>
                    <div
                      className={`max-w-[85%] rounded-2xl p-3 text-xs leading-relaxed shadow-sm ${
                        isModel
                          ? "bg-white text-slate-800 border border-slate-100"
                          : "bg-brand-blue text-white"
                      }`}
                    >
                      <p
                        dangerouslySetInnerHTML={{
                          __html: m.content
                            .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
                            .replace(/- (.*?)\n/g, "• $1<br/>")
                        }}
                      ></p>
                    </div>
                    <span className="text-[9px] text-slate-400 mt-1 px-1 font-mono">{m.timestamp}</span>
                  </div>
                );
              })}
              {isChatTyping && (
                <div className="flex items-start gap-1 p-2 bg-white rounded-xl border border-slate-100 w-16 shadow-sm justify-center">
                  <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce"></span>
                  <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></span>
                  <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></span>
                </div>
              )}
              <div ref={chatBottomRef} />
            </div>

            {/* Chat Input */}
            <form onSubmit={handleSendChat} className="p-3 border-t border-slate-100 bg-white flex gap-2 shrink-0">
              <input
                type="text"
                placeholder="Ask about subclass requirements..."
                className="flex-1 bg-slate-50 border border-slate-200 focus:outline-none focus:border-brand-blue rounded-xl px-4 py-2 text-xs font-medium text-slate-800"
                value={chatMessage}
                onChange={(e) => setChatMessage(e.target.value)}
              />
              <button
                type="submit"
                className="bg-brand-blue text-white p-2 rounded-xl hover:bg-blue-600 transition-all shadow shadow-brand-blue/10 flex items-center justify-center cursor-pointer border-0"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        )}
      </div>

    </div>
  );
}
