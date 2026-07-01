import React, { useState } from "react";
import {
  Search,
  BookOpen,
  Calendar,
  Clock,
  User,
  ArrowRight,
  Filter,
  X,
  Sparkles,
  Share2,
  Bookmark,
  TrendingUp,
  FileText
} from "lucide-react";

interface BlogViewProps {
  onNavigateToEnquire: () => void;
}

interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string[]; // Detailed multi-paragraph body
  image: string;
  category: string;
  readTime: string;
  date: string;
  author: string;
  authorRole: string;
  tags: string[];
}

export default function BlogView({ onNavigateToEnquire }: BlogViewProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [readingPost, setReadingPost] = useState<BlogPost | null>(null);

  const categories = ["All", "Immigration News", "Visa Guides", "Analysis", "Coaching Tips"];

  const blogPosts: BlogPost[] = [
    {
      id: "news-1",
      title: "Canada Express Entry CRS Draw Forecast & PNP Quotas",
      excerpt: "An in-depth regulatory analysis of the latest Express Entry category-based selection draws and growing Provincial Nominee pathways.",
      category: "Immigration News",
      readTime: "4 min read",
      date: "June 28, 2026",
      author: "Consultant Sarah Miller",
      authorRole: "Lead Express Entry Audit Specialist",
      image: "https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=600&q=80",
      tags: ["Canada PR", "Express Entry", "PNP Draws", "CRS Optimization"],
      content: [
        "The Canadian Department of Immigration, Refugees and Citizenship (IRCC) has updated its quota forecasts for the remaining quarters of 2026. This review focuses specifically on category-based selections, particularly targeting STEM professionals, healthcare experts, and French language speakers.",
        "Based on recent historical draws, the general Comprehensive Ranking System (CRS) baseline remains high, sitting around 495 to 508 points. However, candidates falling under specified category-based streams (such as Software Engineers and Web Developers) have seen invitations issued as low as 435 points, indicating a strategic advantage for technical practitioners.",
        "For candidates who cannot cross the general threshold, Provincial Nominee Programs (PNP) are expanding. Provinces like Ontario (OINP) and British Columbia (BCPNP) have received increased allocations, offering an immediate 600-point boost to Express Entry profiles. We recommend entering target province pools immediately.",
        "NexFLY advice: If you have a CRS score between 410 and 460, your primary path should be targeting state nominations or scheduling French language training (TEF/TCF), which adds up to 62 additional points to your Express Entry profile."
      ]
    },
    {
      id: "news-2",
      title: "Germany's Opportunity Card: Comprehensive Application Walkthrough",
      excerpt: "Step-by-step guide on how the new Chancenkarte points-based system works, how to claim your points, and visa application procedures.",
      category: "Visa Guides",
      readTime: "6 min read",
      date: "June 22, 2026",
      author: "German Desk Specialist",
      authorRole: "Senior EU Counselor",
      image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=600&q=80",
      tags: ["Germany", "Opportunity Card", "EU Blue Card", "Job Seeker"],
      content: [
        "Germany's new Opportunity Card (Chancenkarte) represents a major shift in European skilled migration policy. Effective immediately, skilled professionals from non-EU countries can enter Germany for up to one year to seek employment without needing a pre-existing job offer.",
        "The Chancenkarte operates on a transparent points-based system. To qualify, you must achieve a minimum of 6 points. Points are awarded based on language proficiency (German or English), professional experience years, age limits, and historical connections to Germany.",
        "Additionally, applicants must prove financial sustainability. The German Federal Foreign Office requires establishing a Sperrkonto (Blocked Account) containing at least €11,904, or demonstrating a valid part-time work contract in Germany of at least 20 hours per week.",
        "NexFLY is fully prepared to assist you in calculating your point totals, translating your academic certificates into the official ANABIN database, and establishing your German escrow account in under 48 hours."
      ]
    },
    {
      id: "news-3",
      title: "Navigating Australian GSM Subclasses: 189 vs 190 Visas",
      excerpt: "Understand the subtle and critical differences between Skilled Independent and State Nominated visa pathways to choose your best fit.",
      category: "Analysis",
      readTime: "5 min read",
      date: "June 15, 2026",
      author: "Immigration Counsel",
      authorRole: "MARA Registered Solicitor",
      image: "https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&w=600&q=80",
      tags: ["Australia", "Subclass 189", "Subclass 190", "Skills Assessment"],
      content: [
        "Australia's General Skilled Migration (GSM) programs are excellent pathways for professionals seeking permanent residency. However, choosing between the Skilled Independent (Subclass 189) and Skilled Nominated (Subclass 190) can be confusing for many applicants.",
        "The Subclass 189 is a federal points-based visa that does not require sponsorship. However, competition is intense, and invite bands remain high. The Subclass 190, on the other hand, is a state-nominated visa that grants an automatic 5-point boost. In return, you must commit to living and working in the nominating state (e.g., Victoria, NSW) for your first two years.",
        "Before applying for either subclass, you must secure a positive Skills Assessment from a designated authority (like ACS for tech, or Engineers Australia for technical fields). Your employment reference letters must precisely match specified ANZSCO code duty definitions.",
        "NexFLY’s dedicated MARA desk ensures your job duty declarations are flawlessly drafted, minimizing the risk of Skills Assessment rejections which account for 45% of Australian visa delays."
      ]
    },
    {
      id: "news-4",
      title: "IELTS Writing Task 2: Critical Band 8 Template Formulas",
      excerpt: "The exact lexical resource patterns, essay structures, and coherence tactics used by high-band IELTS test takers.",
      category: "Coaching Tips",
      readTime: "5 min read",
      date: "May 29, 2026",
      author: "Master Trainer Dev",
      authorRole: "Head of Language Coaching",
      image: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=600&q=80",
      tags: ["IELTS Prep", "Writing Task 2", "Band 8 Templates", "Vocabulary"],
      content: [
        "Many IELTS candidates struggle to score above Band 6.5 in the Writing section, even with fluent English. This is because examiners grade essays on strict, non-negotiable parameters: Task Response, Coherence and Cohesion, Lexical Resource, and Grammatical Range.",
        "To score a Band 8 or higher, you must follow a highly structured essay skeleton. Your introduction must feature a precise paraphrase of the prompt followed by a clear thesis statement. Body paragraphs must start with an unambiguous topic sentence, followed by detailed elaboration and an illustrative example.",
        "Avoid repetitive vocabulary. Instead of saying 'important', use lexical resources like 'pivotal', 'indispensable', or 'paramount'. Ensure you employ cohesive linkers ('consequently', 'subsequently', 'notwithstanding') naturally rather than forcing them.",
        "Our specialized 4-week IELTS prep module features over 45 custom band templates and daily live writing corrections to help you lock in a premium CLB 9 score on your very first try."
      ]
    },
    {
      id: "news-5",
      title: "Aperture into the UK Skilled Worker Visa Changes in 2026",
      excerpt: "Analyzing the latest minimum salary adjustments and sponsor license audits implemented by the UK Home Office.",
      category: "Immigration News",
      readTime: "4 min read",
      date: "May 14, 2026",
      author: "Attorney David Finch",
      authorRole: "Senior UK Corporate Solicitor",
      image: "https://images.unsplash.com/photo-1513635269975-59663e0ca1ad?auto=format&fit=crop&w=600&q=80",
      tags: ["United Kingdom", "Skilled Worker", "Sponsor License", "Salary Thresh"],
      content: [
        "The UK Home Office has completed its mid-year review of Skilled Worker visa guidelines. The updated rules mandate higher salary thresholds for foreign workers, aimed at ensuring incoming professionals match national average rates.",
        "The standard minimum salary requirement for sponsored skilled worker visas has been adjusted. However, health and care sectors, along with occupations on the Immigration Salary List (ISL), remain exempt from these high thresholds, offering a viable path for nurses, carers, and specialized engineers.",
        "Employer compliance is also being audited strictly. Firms holding a Sponsor License must prove active tracking of their foreign staff. It is crucial to verify that your prospective UK sponsor is in good standing before accepting a Certificate of Sponsorship (CoS).",
        "NexFLY assists applicants in conducting background checks on UK sponsors and ensures that CoS documents are drafted in complete alignment with Home Office salary brackets."
      ]
    },
    {
      id: "news-6",
      title: "Secrets of Proof of Funds: Satisfying Visa Officers with Absolute Integrity",
      excerpt: "How to structure bank statements, GIC transfers, and source-of-wealth records to bypass standard visitor visa refusals.",
      category: "Visa Guides",
      readTime: "5 min read",
      date: "April 30, 2026",
      author: "Legal Compliance Auditor",
      authorRole: "Director of Documentation Audit",
      image: "https://images.unsplash.com/photo-1559526324-4b87b5e36e44?auto=format&fit=crop&w=600&q=80",
      tags: ["Proof of Funds", "Visa Approval", "Sperrkonto", "Compliance"],
      content: [
        "The number one cause of temporary resident visa (TRV) and visitor visa refusals is 'insufficient proof of financial standing' or 'unexplained financial transactions'. Many applicants make the mistake of depositing a large lump sum of money into their bank accounts just before filing, which triggers immediate red flags.",
        "Visa officers check for financial stability, not just a high balance. They analyze your banking history over a 3 to 6-month window to ensure your funds are stable, earned legally, and match your declared occupation salary levels.",
        "If you receive money as a gift from family, it must be supported by a registered Gift Deed and clear proof of the donor's source of wealth. For students, setting up official GIC or Sperrkonto accounts remains the safest path since the money is held in regulated escrow.",
        "NexFLY’s documentation audit desk runs a mock audit on your financial portfolios before filing. We guide you on exactly how to declare tax returns (ITR), property assets, and bank statements to satisfy consulates on your first attempt."
      ]
    }
  ];

  // Filter posts based on search and category
  const filteredPosts = blogPosts.filter((post) => {
    const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          post.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    
    const matchesCategory = selectedCategory === "All" || post.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="pt-28 pb-20 animate-fade-in text-left">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Header Block */}
        <div className="mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-50 border border-blue-100 rounded-full mb-4">
            <BookOpen className="w-4 h-4 text-brand-blue" />
            <span className="text-xs font-bold uppercase tracking-wider text-brand-blue font-mono">NexFLY Knowledge Base</span>
          </div>
          <h1 className="text-4xl sm:text-6xl font-extrabold text-slate-900 leading-none tracking-tight mb-4 font-display">
            Regulatory Deep Dives &{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-blue to-emerald-500">
              Immigration Logs.
            </span>
          </h1>
          <p className="text-slate-500 text-sm sm:text-base max-w-xl">
            Stay ahead of global visa changes. Our registered ICCRC and MARA legal coordinators break down immigration policy decisions weekly.
          </p>
        </div>

        {/* Search and Filters panel */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center mb-12 bg-white border border-slate-100 p-4 rounded-2xl shadow-sm">
          {/* Search bar */}
          <div className="md:col-span-4 relative">
            <Search className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search pathways, countries, or tips..."
              className="w-full bg-slate-50 border border-slate-200/60 focus:outline-none focus:border-brand-blue rounded-xl pl-11 pr-4 py-3 text-xs font-medium text-slate-800 transition-all"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          {/* Category Tabs */}
          <div className="md:col-span-8 flex flex-wrap gap-2 justify-start md:justify-end">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  selectedCategory === cat
                    ? "bg-slate-900 text-white shadow-md"
                    : "bg-slate-50 text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Blog grid */}
        {filteredPosts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPosts.map((post) => (
              <article
                key={post.id}
                onClick={() => setReadingPost(post)}
                className="group bg-white border border-slate-100 rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between cursor-pointer"
              >
                <div>
                  <div className="h-52 relative overflow-hidden">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                    <span className="absolute top-4 left-4 bg-slate-900 text-white font-mono text-[9px] font-bold uppercase tracking-wider px-3 py-1 rounded-lg">
                      {post.category}
                    </span>
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-3 text-slate-400 text-[10px] font-mono mb-3">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5" />
                        {post.date}
                      </span>
                      <span>•</span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" />
                        {post.readTime}
                      </span>
                    </div>
                    <h3 className="font-extrabold text-base text-slate-800 mb-2 line-clamp-2 group-hover:text-brand-blue transition-colors">
                      {post.title}
                    </h3>
                    <p className="text-xs text-slate-500 line-clamp-3 leading-relaxed mb-4">
                      {post.excerpt}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-6 border-t border-slate-50 pt-4 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 bg-slate-100 rounded-full flex items-center justify-center text-slate-500 font-bold text-[10px]">
                      {post.author[0]}
                    </div>
                    <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">
                      {post.author}
                    </span>
                  </div>
                  <span className="text-xs font-bold text-brand-blue group-hover:translate-x-1 transition-transform flex items-center gap-1">
                    Read Post <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="bg-white border border-slate-100 rounded-3xl p-16 text-center max-w-md mx-auto">
            <BookOpen className="w-12 h-12 text-slate-300 mx-auto mb-4" />
            <h3 className="font-bold text-slate-800 text-lg mb-1">No articles found</h3>
            <p className="text-xs text-slate-500 mb-6">No matches found for "{searchQuery}". Try searching for standard terms like 'Canada', 'Goethe', or 'Score'.</p>
            <button
              onClick={() => { setSearchQuery(""); setSelectedCategory("All"); }}
              className="px-4 py-2 bg-slate-900 text-white rounded-xl text-xs font-bold"
            >
              Reset Filters
            </button>
          </div>
        )}

      </div>

      {/* FULL POST READER MODAL */}
      {readingPost && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-3xl w-full h-[90vh] sm:h-[80vh] overflow-hidden shadow-2xl relative border border-slate-100 animate-fade-in flex flex-col">
            
            {/* Header / Cover */}
            <div className="h-56 sm:h-64 relative shrink-0">
              <img
                src={readingPost.image}
                alt={readingPost.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/40 to-transparent"></div>
              
              <button
                onClick={() => setReadingPost(null)}
                className="absolute top-6 right-6 text-white hover:text-slate-200 bg-black/40 backdrop-blur-md p-2 rounded-xl transition-all"
              >
                <X className="w-5 h-5" />
              </button>
              
              <div className="absolute bottom-6 left-8 right-8">
                <span className="bg-brand-blue text-white text-[9px] font-mono font-bold uppercase tracking-wider px-2.5 py-1 rounded-md">
                  {readingPost.category}
                </span>
                <h3 className="text-xl sm:text-3xl font-extrabold text-white mt-3 leading-tight">
                  {readingPost.title}
                </h3>
              </div>
            </div>

            {/* Author details block */}
            <div className="bg-slate-50 border-b border-slate-100 py-3.5 px-8 shrink-0 flex items-center justify-between text-xs text-slate-500">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-slate-200 rounded-full flex items-center justify-center text-slate-600 font-extrabold">
                  {readingPost.author[0]}
                </div>
                <div>
                  <span className="block font-bold text-slate-700">{readingPost.author}</span>
                  <span className="block text-[9px] text-slate-400 font-mono uppercase font-bold">{readingPost.authorRole}</span>
                </div>
              </div>
              <div className="flex items-center gap-3 font-mono text-[10px]">
                <span>{readingPost.date}</span>
                <span>•</span>
                <span>{readingPost.readTime}</span>
              </div>
            </div>

            {/* Content body */}
            <div className="flex-1 overflow-y-auto p-8 space-y-6 text-slate-600 text-sm leading-relaxed text-left">
              {readingPost.content.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}

              {/* Tags panel */}
              <div className="border-t border-slate-100 pt-6">
                <div className="text-xs font-bold text-slate-400 uppercase tracking-wider font-mono mb-2">Subject Tags:</div>
                <div className="flex flex-wrap gap-1.5">
                  {readingPost.tags.map((t) => (
                    <span key={t} className="bg-slate-100 text-slate-600 text-[10px] font-semibold px-2.5 py-1 rounded-lg">
                      #{t}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* CTA action footer */}
            <div className="bg-slate-50 border-t border-slate-100 p-6 flex flex-col sm:flex-row gap-4 items-center justify-between shrink-0">
              <div className="text-xs text-slate-500 text-center sm:text-left">
                <span className="block font-bold text-slate-800">Interested in this immigration pathway?</span>
                <span>Audit your personal CRS scores with our registered legal practitioners.</span>
              </div>
              <button
                onClick={() => {
                  setReadingPost(null);
                  onNavigateToEnquire();
                }}
                className="bg-brand-blue text-white text-xs font-bold px-5 py-3 rounded-xl hover:bg-blue-600 transition-all shadow-md shadow-brand-blue/20 cursor-pointer shrink-0"
              >
                Inquire About Pathway
              </button>
            </div>

          </div>
        </div>
      )}
    </div>
  );
}
