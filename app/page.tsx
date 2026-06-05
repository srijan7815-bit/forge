'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ArrowRight, Users, TrendingUp, Award, MapPin, Calendar, 
  Briefcase, Mail, X, ExternalLink, Play 
} from 'lucide-react';
import CountUp from 'react-countup';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar, PieChart, Pie, Cell 
} from 'recharts';
import { toast } from 'sonner';

// Types
interface Company {
  id: number;
  name: string;
  tagline: string;
  sector: string;
  funding: string;
  valuation: string;
  founded: string;
  description: string;
  founders: string;
  logo: string;
  color: string;
}

interface Position {
  id: number;
  title: string;
  location: string;
  type: string;
  description: string;
  requirements: string[];
}

interface ResearchItem {
  id: number;
  title: string;
  excerpt: string;
  date: string;
  author: string;
  readTime: string;
  category: string;
}

// Data
const portfolioCompanies: Company[] = [
  {
    id: 1,
    name: "AETHER",
    tagline: "Autonomous infrastructure for the physical world",
    sector: "AI Infrastructure",
    funding: "$142M",
    valuation: "$1.8B",
    founded: "2022",
    description: "Building the operating system for autonomous factories, warehouses, and cities. AETHER's platform enables robots to coordinate at scale with zero human intervention.",
    founders: "Elena Vasquez & Marcus Chen",
    logo: "A",
    color: "#AFFF00"
  },
  {
    id: 2,
    name: "QUANTUM FORGE",
    tagline: "Error-corrected quantum computing for enterprise",
    sector: "Quantum Computing",
    funding: "$89M",
    valuation: "$920M",
    founded: "2021",
    description: "Making quantum computing practical for drug discovery, materials science, and optimization at unprecedented scales. First commercial deployment in 2025.",
    founders: "Dr. Priya Sharma & James Liu",
    logo: "Q",
    color: "#AFFF00"
  },
  {
    id: 3,
    name: "NEXUS HEALTH",
    tagline: "Precision medicine platform powered by longitudinal data",
    sector: "Healthtech",
    funding: "$67M",
    valuation: "$480M",
    founded: "2023",
    description: "Combining genomics, wearables, and AI to predict and prevent disease years before symptoms. Partnerships with 12 major health systems.",
    founders: "Dr. Amara Okonkwo & David Park",
    logo: "N",
    color: "#AFFF00"
  },
  {
    id: 4,
    name: "VERTEX FINANCE",
    tagline: "Institutional-grade on-chain capital markets",
    sector: "Fintech",
    funding: "$124M",
    valuation: "$1.2B",
    founded: "2022",
    description: "The infrastructure layer for tokenized real-world assets. Processing $4.2B in volume with institutional custody and compliance built-in.",
    founders: "Sofia Rodriguez & Alex Kim",
    logo: "V",
    color: "#AFFF00"
  },
  {
    id: 5,
    name: "SYNTHESIS",
    tagline: "AI-native drug discovery at 100x speed",
    sector: "Biotech",
    funding: "$53M",
    valuation: "$340M",
    founded: "2023",
    description: "Using foundation models trained on proprietary biological data to design novel therapeutics. Three candidates in Phase II trials.",
    founders: "Dr. Lena Petrova & Michael Torres",
    logo: "S",
    color: "#AFFF00"
  },
  {
    id: 6,
    name: "ORBITAL",
    tagline: "Next-generation satellite constellation for Earth observation",
    sector: "Space Tech",
    funding: "$78M",
    valuation: "$610M",
    founded: "2021",
    description: "Hyperspectral imaging at 10cm resolution. Delivering real-time planetary intelligence to governments and enterprises.",
    founders: "Captain Raj Patel & Dr. Yuki Tanaka",
    logo: "O",
    color: "#AFFF00"
  }
];

const positions: Position[] = [
  {
    id: 1,
    title: "Principal, Deep Tech",
    location: "San Francisco / Remote",
    type: "Full-time",
    description: "Lead investment decisions in quantum, space, and advanced materials. Work directly with founders on technical diligence and strategy.",
    requirements: ["10+ years in deep tech", "PhD in relevant field preferred", "Proven track record of technical investments"]
  },
  {
    id: 2,
    title: "Founder in Residence",
    location: "New York",
    type: "Full-time",
    description: "Join our studio to build the next category-defining company. Full operational support, capital, and network.",
    requirements: ["Serial founder or operator experience", "Domain expertise in AI, biotech, or fintech", "Willingness to relocate"]
  },
  {
    id: 3,
    title: "Head of Platform",
    location: "London / Remote",
    type: "Full-time",
    description: "Build and scale our founder platform: talent, legal, finance, and go-to-market functions across the portfolio.",
    requirements: ["Experience scaling startups to $100M+", "Strong operator background", "Global network in tech"]
  }
];

const researchItems: ResearchItem[] = [
  {
    id: 1,
    title: "The State of Autonomous Infrastructure 2026",
    excerpt: "Our annual report on the $180B market opportunity in physical AI and robotics coordination.",
    date: "May 12, 2026",
    author: "Elena Vasquez",
    readTime: "24 min",
    category: "Infrastructure"
  },
  {
    id: 2,
    title: "Quantum Advantage: When Will It Arrive?",
    excerpt: "Analysis of error-correction milestones and commercial timelines across major quantum modalities.",
    date: "April 28, 2026",
    author: "Dr. Priya Sharma",
    readTime: "31 min",
    category: "Quantum"
  },
  {
    id: 3,
    title: "Tokenization: The $10T Opportunity",
    excerpt: "How real-world asset tokenization will reshape capital markets over the next decade.",
    date: "March 15, 2026",
    author: "Sofia Rodriguez",
    readTime: "18 min",
    category: "Finance"
  }
];

// Chart Data
const fundingData = [
  { year: '2021', amount: 12, cumulative: 12 },
  { year: '2022', amount: 89, cumulative: 101 },
  { year: '2023', amount: 156, cumulative: 257 },
  { year: '2024', amount: 203, cumulative: 460 },
  { year: '2025', amount: 287, cumulative: 747 },
  { year: '2026', amount: 142, cumulative: 889 },
];

const sectorData = [
  { name: 'AI Infra', value: 38, color: '#AFFF00' },
  { name: 'Quantum', value: 22, color: '#B3FF33' },
  { name: 'Healthtech', value: 18, color: '#99E600' },
  { name: 'Fintech', value: 14, color: '#80CC00' },
  { name: 'Other', value: 8, color: '#66B300' },
];

const mapLocations = [
  { id: 1, name: "San Francisco", x: 18, y: 42, funding: "$312M" },
  { id: 2, name: "New York", x: 28, y: 38, funding: "$241M" },
  { id: 3, name: "London", x: 47, y: 32, funding: "$178M" },
  { id: 4, name: "Singapore", x: 72, y: 52, funding: "$94M" },
  { id: 5, name: "Bangalore", x: 68, y: 58, funding: "$64M" },
];

// Magnetic Card Component
const MagneticCard: React.FC<{ company: Company; onExpand: (company: Company) => void }> = ({ company, onExpand }) => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 20;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 20;
    setMousePosition({ x, y });
  };

  const handleMouseLeave = () => {
    setMousePosition({ x: 0, y: 0 });
    setIsHovered(false);
  };

  return (
    <div
      className="magnetic-card group relative cursor-pointer overflow-hidden rounded-none border border-[#2a2a2a] bg-[#111111] p-8 transition-all duration-300 hover:border-[#AFFF00]"
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      onClick={() => onExpand(company)}
      style={{
        transform: `perspective(1000px) rotateX(${-mousePosition.y * 0.3}deg) rotateY(${mousePosition.x * 0.3}deg)`,
      }}
    >
      <div className="flex items-start justify-between">
        <div 
          className="flex h-16 w-16 items-center justify-center rounded-none border-2 text-3xl font-mono font-bold"
          style={{ borderColor: company.color, color: company.color }}
        >
          {company.logo}
        </div>
        <div className="text-right">
          <div className="font-mono text-xs tracking-[3px] text-[#888888]">{company.founded}</div>
          <div className="font-mono text-sm text-[#AFFF00]">{company.funding}</div>
        </div>
      </div>

      <div className="mt-8">
        <h3 className="font-mono text-3xl tracking-[-1.5px] text-white group-hover:text-[#AFFF00] transition-colors">
          {company.name}
        </h3>
        <p className="mt-3 text-lg leading-tight text-[#cccccc]">{company.tagline}</p>
      </div>

      <div className="mt-8 flex items-center justify-between border-t border-[#2a2a2a] pt-6">
        <div>
          <div className="font-mono text-xs tracking-[2px] text-[#888888]">VALUATION</div>
          <div className="text-xl font-medium text-white">{company.valuation}</div>
        </div>
        <div className="text-right">
          <div className="font-mono text-xs tracking-[2px] text-[#888888]">SECTOR</div>
          <div className="text-sm text-[#AFFF00]">{company.sector}</div>
        </div>
      </div>

      <div className="absolute bottom-0 right-0 p-8 opacity-0 transition-all group-hover:opacity-100">
        <div className="flex items-center gap-2 text-sm text-[#AFFF00]">
          VIEW DETAILS <ArrowRight className="h-4 w-4" />
        </div>
      </div>
    </div>
  );
};

// Animated Funding Map
const FundingMap: React.FC = () => {
  const [activeLocation, setActiveLocation] = useState<number | null>(null);

  return (
    <div className="relative h-[420px] w-full overflow-hidden rounded-none border border-[#2a2a2a] bg-[#0a0a0a]">
      <svg viewBox="0 0 100 70" className="absolute inset-0 h-full w-full opacity-40">
        {/* Simplified world map outline */}
        <path d="M8 18 Q15 12 25 20 Q35 15 45 22 Q55 18 68 25 Q78 20 92 28" fill="none" stroke="#333" strokeWidth="0.4" />
        <path d="M12 32 Q20 28 32 35 Q42 30 55 38 Q65 33 78 40" fill="none" stroke="#333" strokeWidth="0.4" />
        <path d="M18 48 Q28 42 40 50 Q52 45 65 52 Q75 48 88 55" fill="none" stroke="#333" strokeWidth="0.4" />
      </svg>

      {/* Grid overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(#222_1px,transparent_1px),linear-gradient(90deg,#222_1px,transparent_1px)] bg-[length:20px_20px] opacity-30" />

      {mapLocations.map((loc, index) => (
        <motion.div
          key={loc.id}
          className="absolute flex cursor-pointer flex-col items-center"
          style={{ left: `${loc.x}%`, top: `${loc.y}%` }}
          onMouseEnter={() => setActiveLocation(loc.id)}
          onMouseLeave={() => setActiveLocation(null)}
          whileHover={{ scale: 1.1 }}
        >
          {/* Pulsing dot */}
          <div className="relative">
            <div 
              className="h-3 w-3 rounded-full bg-[#AFFF00]"
              style={{ 
                boxShadow: activeLocation === loc.id ? '0 0 0 12px rgba(175, 255, 0, 0.2)' : 'none' 
              }}
            />
            <motion.div 
              className="absolute inset-0 h-3 w-3 rounded-full bg-[#AFFF00]"
              animate={{ 
                scale: [1, 2.2, 1],
                opacity: [0.8, 0.1, 0.8]
              }}
              transition={{ 
                duration: 2.5, 
                repeat: Infinity,
                delay: index * 0.4 
              }}
            />
          </div>
          
          {/* Location label */}
          <div className={`mt-3 text-center transition-all ${activeLocation === loc.id ? 'opacity-100' : 'opacity-60'}`}>
            <div className="font-mono text-xs tracking-[2px] text-[#AFFF00]">{loc.name}</div>
            <div className="mt-0.5 font-mono text-[10px] text-[#666]">{loc.funding}</div>
          </div>

          {/* Connection lines when active */}
          {activeLocation === loc.id && mapLocations.map((otherLoc, idx) => {
            if (otherLoc.id === loc.id) return null;
            return (
              <svg 
                key={idx} 
                className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none" 
                width="100" 
                height="100"
              >
                <line 
                  x1="0" y1="0" 
                  x2={(otherLoc.x - loc.x) * 1.2} 
                  y2={(otherLoc.y - loc.y) * 1.2} 
                  stroke="#AFFF00" 
                  strokeWidth="0.5" 
                  strokeOpacity="0.3"
                  strokeDasharray="2 2"
                />
              </svg>
            );
          })}
        </motion.div>
      ))}

      <div className="absolute bottom-8 left-8 font-mono text-xs tracking-[3px] text-[#666]">
        GLOBAL DEPLOYMENT • $889M DEPLOYED
      </div>
    </div>
  );
};

// Main Component
export default function ForgeWebsite() {
  const [expandedCompany, setExpandedCompany] = useState<Company | null>(null);
  const [activePosition, setActivePosition] = useState<Position | null>(null);
  const [activeResearch, setActiveResearch] = useState<ResearchItem | null>(null);
  const [showApplyModal, setShowApplyModal] = useState(false);
  const [selectedPosition, setSelectedPosition] = useState<Position | null>(null);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [chartFilter, setChartFilter] = useState<'cumulative' | 'yearly'>('cumulative');

  // Smooth scroll
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition - bodyRect - offset;
      
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  // Handle company expansion
  const handleExpandCompany = (company: Company) => {
    setExpandedCompany(company);
  };

  // Handle apply
  const handleApply = (position: Position) => {
    setSelectedPosition(position);
    setShowApplyModal(true);
  };

  // Form submit
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1200));

    toast.success("Application received. We'll be in touch within 48 hours.", {
      description: "Thank you for your interest in FORGE.",
      duration: 5000,
    });

    setFormData({ name: '', email: '', message: '' });
    setIsSubmitting(false);
    setShowApplyModal(false);
    setSelectedPosition(null);
  };

  // Contact form
  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email) {
      toast.error("Please fill out name and email");
      return;
    }

    setIsSubmitting(true);
    await new Promise(resolve => setTimeout(resolve, 900));

    toast.success("Message sent. Our team will respond shortly.");
    setFormData({ name: '', email: '', message: '' });
    setIsSubmitting(false);
  };

  // Interactive metrics
  const metrics = [
    { label: "COMPANIES LAUNCHED", value: 47, suffix: "" },
    { label: "TOTAL FUNDING RAISED", value: 889, suffix: "M" },
    { label: "FOUNDERS SUPPORTED", value: 124, suffix: "" },
    { label: "AVG EXIT MULTIPLE", value: 14.2, suffix: "x" },
  ];

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white selection:bg-[#AFFF00] selection:text-[#0a0a0a]">
      {/* Navigation */}
      <nav className="fixed top-0 z-50 w-full border-b border-[#2a2a2a] bg-[#0a0a0a]/95 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-8 py-6">
          <div 
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} 
            className="flex cursor-pointer items-center gap-3"
          >
            <div className="flex h-8 w-8 items-center justify-center border-2 border-[#AFFF00] font-mono text-xl font-bold text-[#AFFF00]">
              F
            </div>
            <div className="font-mono text-2xl tracking-[-1.5px] font-bold">FORGE</div>
          </div>

          <div className="hidden items-center gap-10 text-sm font-medium md:flex">
            <button onClick={() => scrollToSection('portfolio')} className="hover:text-[#AFFF00] transition-colors">PORTFOLIO</button>
            <button onClick={() => scrollToSection('investments')} className="hover:text-[#AFFF00] transition-colors">INVESTMENTS</button>
            <button onClick={() => scrollToSection('research')} className="hover:text-[#AFFF00] transition-colors">RESEARCH</button>
            <button onClick={() => scrollToSection('careers')} className="hover:text-[#AFFF00] transition-colors">CAREERS</button>
            <button onClick={() => scrollToSection('contact')} className="hover:text-[#AFFF00] transition-colors">CONTACT</button>
          </div>

          <button 
            onClick={() => scrollToSection('contact')}
            className="btn flex items-center gap-2 px-6 py-2.5 text-sm font-medium tracking-[1px]"
          >
            BECOME A FOUNDER <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </nav>

      {/* HERO */}
      <section className="relative flex min-h-[100dvh] items-center justify-center overflow-hidden border-b border-[#2a2a2a] pt-20">
        {/* Dynamic Grid Background */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-[linear-gradient(#1f1f1f_1px,transparent_1px),linear-gradient(90deg,#1f1f1f_1px,transparent_1px)] bg-[length:48px_48px] opacity-60" />
          <div className="absolute inset-0 bg-[radial-gradient(#222_0.8px,transparent_1px)] bg-[length:4px_4px] opacity-40" />
        </div>

        <div className="relative z-10 mx-auto max-w-6xl px-8 text-center">
          <div className="mb-6 inline-block border border-[#AFFF00] px-4 py-1 font-mono text-xs tracking-[4px] text-[#AFFF00]">
            EST. 2019 • SAN FRANCISCO
          </div>

          <h1 className="section-title mx-auto max-w-5xl text-balance text-white">
            WE BUILD COMPANIES<br />BEFORE THE WORLD SEES THEM.
          </h1>

          <p className="mx-auto mt-8 max-w-md text-xl text-[#aaaaaa]">
            A brutalist venture studio operating at the frontier of technology.
          </p>

          {/* Interactive Metrics */}
          <div className="mt-16 grid grid-cols-2 gap-px border border-[#2a2a2a] bg-[#111111] md:grid-cols-4">
            {metrics.map((metric, index) => (
              <div key={index} className="bg-[#0a0a0a] p-8 text-center">
                <div className="font-mono text-[42px] font-medium tracking-tighter text-[#AFFF00]">
                  <CountUp 
                    end={metric.value} 
                    duration={2.2} 
                    separator="," 
                    decimals={metric.value % 1 !== 0 ? 1 : 0}
                  />
                  {metric.suffix}
                </div>
                <div className="mt-3 font-mono text-xs tracking-[3px] text-[#666666]">{metric.label}</div>
              </div>
            ))}
          </div>

          <div className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <button 
              onClick={() => scrollToSection('portfolio')}
              className="btn flex w-full items-center justify-center gap-3 px-10 py-4 text-sm font-medium tracking-[2px] sm:w-auto"
            >
              EXPLORE PORTFOLIO <ArrowRight className="h-4 w-4" />
            </button>
            <button 
              onClick={() => scrollToSection('careers')}
              className="flex w-full items-center justify-center gap-3 border border-[#2a2a2a] px-10 py-4 text-sm font-medium tracking-[2px] transition-all hover:bg-[#111111] sm:w-auto"
            >
              JOIN THE STUDIO
            </button>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-12 left-1/2 hidden -translate-x-1/2 flex-col items-center md:flex">
          <div className="font-mono text-[10px] tracking-[3px] text-[#666]">SCROLL TO BEGIN</div>
          <div className="mt-2 h-px w-8 bg-[#333]" />
        </div>
      </section>

      {/* PORTFOLIO SECTION */}
      <section id="portfolio" className="mx-auto max-w-7xl px-8 py-24">
        <div className="mb-12 flex items-end justify-between border-b border-[#2a2a2a] pb-8">
          <div>
            <div className="font-mono text-xs tracking-[4px] text-[#AFFF00]">01 — PORTFOLIO</div>
            <h2 className="section-title mt-3">COMPANIES WE BUILT</h2>
          </div>
          <div className="hidden text-right text-sm text-[#888] md:block">
            6 COMPANIES • $889M RAISED
          </div>
        </div>

        <div className="grid gap-px bg-[#2a2a2a] md:grid-cols-2 lg:grid-cols-3">
          {portfolioCompanies.map((company) => (
            <MagneticCard 
              key={company.id} 
              company={company} 
              onExpand={handleExpandCompany} 
            />
          ))}
        </div>

        <div className="mt-8 text-center text-xs tracking-[2px] text-[#666]">
          ALL COMPANIES ARE FORGE STUDIO ORIGINALS
        </div>
      </section>

      {/* INVESTMENTS SECTION */}
      <section id="investments" className="border-y border-[#2a2a2a] bg-[#111111]">
        <div className="mx-auto max-w-7xl px-8 py-24">
          <div className="mb-12 flex items-end justify-between border-b border-[#2a2a2a] pb-8">
            <div>
              <div className="font-mono text-xs tracking-[4px] text-[#AFFF00]">02 — INVESTMENTS</div>
              <h2 className="section-title mt-3">CAPITAL DEPLOYED</h2>
            </div>
          </div>

          {/* Stats */}
          <div className="mb-16 grid grid-cols-1 gap-px bg-[#2a2a2a] md:grid-cols-3">
            {[
              { label: "TOTAL DEPLOYED", value: "$889M" },
              { label: "ACTIVE PORTFOLIO", value: "47" },
              { label: "FOLLOW-ON RATE", value: "94%" }
            ].map((stat, i) => (
              <div key={i} className="bg-[#0a0a0a] p-10">
                <div className="font-mono text-sm tracking-[3px] text-[#666]">{stat.label}</div>
                <div className="mt-4 font-mono text-6xl tracking-[-2px] text-[#AFFF00]">{stat.value}</div>
              </div>
            ))}
          </div>

          {/* Interactive Charts */}
          <div className="grid gap-8 lg:grid-cols-5">
            {/* Line Chart */}
            <div className="lg:col-span-3 rounded-none border border-[#2a2a2a] bg-[#0a0a0a] p-10">
              <div className="mb-8 flex items-center justify-between">
                <div>
                  <div className="font-mono text-xs tracking-[3px] text-[#666]">CUMULATIVE FUNDING</div>
                  <div className="text-2xl tracking-tight">Capital Raised Over Time</div>
                </div>
                <div className="flex gap-2">
                  <button 
                    onClick={() => setChartFilter('cumulative')}
                    className={`px-4 py-1 text-xs tracking-widest transition-all ${chartFilter === 'cumulative' ? 'bg-[#AFFF00] text-black' : 'border border-[#333] hover:bg-[#1a1a1a]'}`}
                  >
                    CUMULATIVE
                  </button>
                  <button 
                    onClick={() => setChartFilter('yearly')}
                    className={`px-4 py-1 text-xs tracking-widest transition-all ${chartFilter === 'yearly' ? 'bg-[#AFFF00] text-black' : 'border border-[#333] hover:bg-[#1a1a1a]'}`}
                  >
                    YEARLY
                  </button>
                </div>
              </div>

              <div className="h-[320px]">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={fundingData}>
                    <CartesianGrid strokeDasharray="2 2" stroke="#222" />
                    <XAxis dataKey="year" stroke="#444" tick={{ fontSize: 11, fill: '#666' }} />
                    <YAxis stroke="#444" tick={{ fontSize: 11, fill: '#666' }} />
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#111', border: '1px solid #333', color: '#fff' }} 
                    />
                    <Line 
                      type="monotone" 
                      dataKey={chartFilter === 'cumulative' ? 'cumulative' : 'amount'} 
                      stroke="#AFFF00" 
                      strokeWidth={3} 
                      dot={{ fill: '#AFFF00', strokeWidth: 2, r: 4 }}
                      activeDot={{ r: 7, fill: '#AFFF00' }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Pie Chart */}
            <div className="lg:col-span-2 rounded-none border border-[#2a2a2a] bg-[#0a0a0a] p-10">
              <div className="mb-8">
                <div className="font-mono text-xs tracking-[3px] text-[#666]">ALLOCATION BY SECTOR</div>
                <div className="text-2xl tracking-tight">Portfolio Distribution</div>
              </div>

              <div className="h-[280px]">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={sectorData}
                      cx="50%"
                      cy="50%"
                      innerRadius={68}
                      outerRadius={118}
                      dataKey="value"
                      stroke="#0a0a0a"
                      strokeWidth={3}
                    >
                      {sectorData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2 text-xs">
                {sectorData.map((item, idx) => (
                  <div key={idx} className="flex items-center gap-3">
                    <div className="h-px w-4" style={{ backgroundColor: item.color }} />
                    <span>{item.name}</span>
                    <span className="ml-auto font-mono text-[#AFFF00]">{item.value}%</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Animated Funding Map */}
          <div className="mt-8">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <div className="font-mono text-xs tracking-[3px] text-[#666]">GEOGRAPHIC FOOTPRINT</div>
                <div className="text-2xl tracking-tight">Where the capital flows</div>
              </div>
            </div>
            <FundingMap />
          </div>
        </div>
      </section>

      {/* RESEARCH SECTION */}
      <section id="research" className="mx-auto max-w-7xl px-8 py-24">
        <div className="mb-12 flex items-end justify-between border-b border-[#2a2a2a] pb-8">
          <div>
            <div className="font-mono text-xs tracking-[4px] text-[#AFFF00]">03 — RESEARCH</div>
            <h2 className="section-title mt-3">FOUNDER STORIES &amp; INSIGHTS</h2>
          </div>
        </div>

        <div className="grid gap-px bg-[#2a2a2a] md:grid-cols-3">
          {researchItems.map((item) => (
            <div 
              key={item.id}
              onClick={() => setActiveResearch(item)}
              className="group cursor-pointer bg-[#111111] p-9 transition-all hover:bg-[#1a1a1a]"
            >
              <div className="flex justify-between text-xs tracking-[2px] text-[#666]">
                <div>{item.category}</div>
                <div>{item.date}</div>
              </div>
              <h3 className="mt-6 text-2xl leading-tight tracking-tight group-hover:text-[#AFFF00] transition-colors">
                {item.title}
              </h3>
              <p className="mt-4 text-[#aaaaaa] line-clamp-3">{item.excerpt}</p>
              <div className="mt-8 flex items-center justify-between text-sm">
                <div>{item.author}</div>
                <div className="font-mono text-xs text-[#AFFF00]">{item.readTime}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CAREERS SECTION */}
      <section id="careers" className="border-y border-[#2a2a2a] bg-[#111111]">
        <div className="mx-auto max-w-7xl px-8 py-24">
          <div className="mb-12 flex items-end justify-between border-b border-[#2a2a2a] pb-8">
            <div>
              <div className="font-mono text-xs tracking-[4px] text-[#AFFF00]">04 — CAREERS</div>
              <h2 className="section-title mt-3">BUILD WITH US</h2>
            </div>
            <div className="hidden text-sm text-[#888] md:block">3 OPEN ROLES • GLOBAL</div>
          </div>

          <div className="space-y-px bg-[#2a2a2a]">
            {positions.map((position) => (
              <div 
                key={position.id}
                className="group flex flex-col items-start justify-between gap-6 bg-[#0a0a0a] p-9 transition-all hover:bg-[#1a1a1a] md:flex-row md:items-center"
              >
                <div className="flex-1">
                  <div className="flex items-center gap-4">
                    <div className="font-mono text-2xl tracking-[-1px]">{position.title}</div>
                    <div className="rounded-none border border-[#333] px-3 py-px text-xs tracking-widest text-[#AFFF00]">{position.type}</div>
                  </div>
                  <div className="mt-1 flex items-center gap-2 text-[#888]">
                    <MapPin className="h-3.5 w-3.5" /> {position.location}
                  </div>
                  <p className="mt-4 max-w-2xl text-[#cccccc]">{position.description}</p>
                </div>
                <button 
                  onClick={() => handleApply(position)}
                  className="btn flex w-full items-center justify-center gap-2 px-8 py-3.5 text-sm tracking-[1.5px] md:w-auto"
                >
                  APPLY <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section id="contact" className="mx-auto max-w-4xl px-8 py-24 text-center">
        <div className="font-mono text-xs tracking-[4px] text-[#AFFF00]">05 — CONTACT</div>
        <h2 className="section-title mx-auto mt-4 max-w-lg">LET&apos;S BUILD SOMETHING THAT MATTERS.</h2>
        <p className="mx-auto mt-6 max-w-md text-lg text-[#aaaaaa]">
          Whether you&apos;re a founder with a vision or an operator looking to join the frontier.
        </p>

        <form onSubmit={handleContactSubmit} className="mx-auto mt-12 max-w-md space-y-4">
          <input 
            type="text" 
            placeholder="YOUR NAME" 
            value={formData.name}
            onChange={(e) => setFormData({...formData, name: e.target.value})}
            className="w-full border border-[#2a2a2a] bg-transparent px-6 py-4 text-sm placeholder:text-[#555] focus:border-[#AFFF00] focus:outline-none" 
            required 
          />
          <input 
            type="email" 
            placeholder="WORK EMAIL" 
            value={formData.email}
            onChange={(e) => setFormData({...formData, email: e.target.value})}
            className="w-full border border-[#2a2a2a] bg-transparent px-6 py-4 text-sm placeholder:text-[#555] focus:border-[#AFFF00] focus:outline-none" 
            required 
          />
          <textarea 
            placeholder="TELL US ABOUT YOUR PROJECT OR INTEREST" 
            rows={5}
            value={formData.message}
            onChange={(e) => setFormData({...formData, message: e.target.value})}
            className="w-full resize-y border border-[#2a2a2a] bg-transparent px-6 py-4 text-sm placeholder:text-[#555] focus:border-[#AFFF00] focus:outline-none" 
          />
          <button 
            type="submit" 
            disabled={isSubmitting}
            className="btn mt-4 w-full py-4 text-sm tracking-[2px] disabled:opacity-60"
          >
            {isSubmitting ? "SENDING..." : "SEND MESSAGE"}
          </button>
        </form>

        <div className="mt-16 text-xs tracking-[3px] text-[#555]">
          FORGE VENTURE STUDIO • SAN FRANCISCO • NEW YORK • LONDON
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#2a2a2a] py-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-8 text-xs tracking-[2px] text-[#555] md:flex-row">
          <div>© {new Date().getFullYear()} FORGE VENTURE STUDIO. ALL RIGHTS RESERVED.</div>
          <div>BRUTALIST MINIMALISM • MATTE BLACK × LIME</div>
        </div>
      </footer>

      {/* Company Detail Modal */}
      <AnimatePresence>
        {expandedCompany && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/90 p-6" onClick={() => setExpandedCompany(null)}>
            <motion.div 
              initial={{ opacity: 0, scale: 0.96, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 20 }}
              transition={{ ease: [0.23, 1, 0.32, 1] }}
              className="relative w-full max-w-3xl overflow-hidden border border-[#2a2a2a] bg-[#111111]"
              onClick={e => e.stopPropagation()}
            >
              <div className="flex items-start justify-between border-b border-[#2a2a2a] p-10">
                <div>
                  <div className="flex items-center gap-4">
                    <div 
                      className="flex h-14 w-14 items-center justify-center border-2 text-4xl font-mono font-bold" 
                      style={{ borderColor: expandedCompany.color, color: expandedCompany.color }}
                    >
                      {expandedCompany.logo}
                    </div>
                    <div>
                      <div className="font-mono text-5xl tracking-[-2px]">{expandedCompany.name}</div>
                      <div className="mt-1 text-[#AFFF00]">{expandedCompany.tagline}</div>
                    </div>
                  </div>
                </div>
                <button onClick={() => setExpandedCompany(null)} className="text-[#666] hover:text-white">
                  <X className="h-6 w-6" />
                </button>
              </div>

              <div className="grid gap-10 p-10 md:grid-cols-5">
                <div className="md:col-span-3">
                  <div className="prose prose-invert max-w-none text-[#cccccc]">
                    {expandedCompany.description}
                  </div>
                </div>
                <div className="md:col-span-2 space-y-8 border-l border-[#2a2a2a] pl-8 text-sm">
                  <div>
                    <div className="font-mono tracking-[2px] text-[#666]">FOUNDERS</div>
                    <div className="mt-2 text-lg">{expandedCompany.founders}</div>
                  </div>
                  <div>
                    <div className="font-mono tracking-[2px] text-[#666]">FUNDING</div>
                    <div className="mt-1 text-4xl tracking-tighter text-[#AFFF00]">{expandedCompany.funding}</div>
                  </div>
                  <div>
                    <div className="font-mono tracking-[2px] text-[#666]">VALUATION</div>
                    <div className="mt-1 text-4xl tracking-tighter">{expandedCompany.valuation}</div>
                  </div>
                  <div className="pt-4">
                    <button className="flex w-full items-center justify-center gap-2 border border-[#AFFF00] py-4 text-sm tracking-[2px] text-[#AFFF00] hover:bg-[#AFFF00] hover:text-black">
                      VISIT COMPANY SITE <ExternalLink className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Research Modal */}
      <AnimatePresence>
        {activeResearch && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/90 p-6" onClick={() => setActiveResearch(null)}>
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 30 }}
              className="w-full max-w-2xl border border-[#2a2a2a] bg-[#111111] p-12"
              onClick={e => e.stopPropagation()}
            >
              <button onClick={() => setActiveResearch(null)} className="float-right text-[#666]"><X /></button>
              <div className="font-mono text-xs tracking-[3px] text-[#AFFF00]">{activeResearch.category} • {activeResearch.date}</div>
              <h3 className="mt-4 text-4xl tracking-[-1.5px] leading-none">{activeResearch.title}</h3>
              <div className="mt-3 text-[#888]">{activeResearch.author} • {activeResearch.readTime}</div>
              
              <div className="prose prose-invert mt-10 text-lg text-[#cccccc]">
                {activeResearch.excerpt} This report examines the macro trends, technical breakthroughs, and capital allocation patterns that will define the next five years in this category.
              </div>

              <button className="mt-10 w-full border border-[#AFFF00] py-4 text-sm tracking-widest text-[#AFFF00] hover:bg-[#AFFF00] hover:text-black">
                DOWNLOAD FULL REPORT (PDF)
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Apply Modal */}
      <AnimatePresence>
        {showApplyModal && selectedPosition && (
          <div className="fixed inset-0 z-[70] flex items-center justify-center bg-black/95 p-6" onClick={() => setShowApplyModal(false)}>
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="w-full max-w-lg border border-[#2a2a2a] bg-[#0a0a0a] p-12"
              onClick={e => e.stopPropagation()}
            >
              <div className="flex justify-between">
                <div>
                  <div className="font-mono text-xs tracking-[3px] text-[#AFFF00]">APPLICATION</div>
                  <div className="mt-1 text-3xl tracking-tight">{selectedPosition.title}</div>
                </div>
                <button onClick={() => setShowApplyModal(false)}><X /></button>
              </div>

              <form onSubmit={handleSubmit} className="mt-10 space-y-5">
                <input 
                  type="text" 
                  placeholder="FULL NAME" 
                  className="w-full border border-[#333] bg-transparent px-6 py-4 text-sm focus:border-[#AFFF00] focus:outline-none" 
                  required 
                />
                <input 
                  type="email" 
                  placeholder="EMAIL ADDRESS" 
                  className="w-full border border-[#333] bg-transparent px-6 py-4 text-sm focus:border-[#AFFF00] focus:outline-none" 
                  required 
                />
                <textarea 
                  placeholder="WHY FORGE? TELL US ABOUT YOUR EXPERIENCE" 
                  rows={6} 
                  className="w-full resize-y border border-[#333] bg-transparent px-6 py-4 text-sm focus:border-[#AFFF00] focus:outline-none" 
                  required 
                />
                <button 
                  type="submit" 
                  disabled={isSubmitting}
                  className="btn mt-4 w-full py-4 text-sm tracking-[2px] disabled:opacity-70"
                >
                  {isSubmitting ? "SUBMITTING APPLICATION..." : "SUBMIT APPLICATION"}
                </button>
              </form>
              <div className="mt-6 text-center text-xs text-[#666]">We review every application personally.</div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
