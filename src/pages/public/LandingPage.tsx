import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  ArrowRight, 
  ShieldCheck, 
  GraduationCap, 
  Building2, 
  Clock, 
  IndianRupee, 
  Award, 
  Sparkles, 
  CheckCircle2, 
  Smartphone, 
  Layout, 
  Code2, 
  FileText, 
  Layers, 
  X, 
  Check, 
  Lock, 
  AlertCircle,
  ExternalLink,
  ChevronRight,
  TrendingUp,
  Terminal,
  Cpu,
  Heart,
  Smile,
  Zap,
  Folder,
  Sliders,
  Compass
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { Opportunity } from '../../types';

export const LandingPage: React.FC = () => {
  const { opportunities } = useApp();

  // Published opportunities
  const publishedOpps = opportunities.filter(o => o.status === 'Published');
  const previewOpps = publishedOpps.slice(0, 4);

  // Modal states
  const [selectedOpp, setSelectedOpp] = useState<Opportunity | null>(null);
  const [isSafeguardsModalOpen, setIsSafeguardsModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'student' | 'coordinator' | 'enterprise'>('student');

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#0F172A] font-sans antialiased selection:bg-[#FACC15] selection:text-[#0F172A]">
      
      {/* ================= RETRO OS CHROME HEADER BAR ================= */}
      <div className="bg-[#0F172A] text-white text-[11px] font-mono px-4 py-2 border-b-2 border-black">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
          
          {/* Retro Window Traffic Light Controls */}
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-full bg-[#EF4444] border border-black/40 inline-block shadow-xs" />
              <span className="w-3 h-3 rounded-full bg-[#F59E0B] border border-black/40 inline-block shadow-xs" />
              <span className="w-3 h-3 rounded-full bg-[#10B981] border border-black/40 inline-block shadow-xs" />
            </div>
            <span className="text-gray-400 font-bold tracking-wider">
              [ EARNEST-OS v2.4 // CAMPUS_SAFEGUARDS_ACTIVE ]
            </span>
          </div>

          {/* Live Status Indicators */}
          <div className="flex items-center gap-4 text-gray-300">
            <span className="hidden sm:inline-flex items-center gap-1.5 text-emerald-400">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>SYSTEM: ONLINE</span>
            </span>
            <span className="text-gray-500">|</span>
            <span className="text-yellow-300 font-bold">20H CAP: ENFORCED</span>
            <span className="text-gray-500">|</span>
            <span className="text-cyan-300 font-bold">CGPA: 7.0+ LOCK</span>
          </div>

        </div>
      </div>

      {/* ================= MAIN NAVIGATION BAR (Retro Desktop Folder Style) ================= */}
      <header className="sticky top-0 z-40 bg-[#FAF8F5]/95 backdrop-blur-md border-b-2 border-[#0F172A] transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-18 flex items-center justify-between">
          
          {/* Brand Logo in Heavy Bounded Stamp Style */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="px-3 py-1.5 rounded-lg bg-[#0F172A] text-white font-display font-black text-xl tracking-tighter border-2 border-black brutal-shadow-sm group-hover:translate-x-0.5 group-hover:translate-y-0.5 transition-transform">
              EARNEST<span className="text-[#FACC15]">.</span>
            </div>
            <span className="hidden md:inline-block font-mono text-[11px] font-bold uppercase tracking-wider text-gray-600 bg-amber-100/80 px-2 py-0.5 rounded border border-amber-300">
              UGC & AICTE Safeguarded
            </span>
          </Link>

          {/* Retro Nav Chips */}
          <nav className="hidden md:flex items-center gap-2 font-mono text-xs font-bold">
            <a
              href="#overview"
              className="px-3 py-1.5 rounded-md hover:bg-gray-200/80 text-gray-800 transition-colors flex items-center gap-1"
            >
              <span>[ 📂 Overview ]</span>
            </a>
            <a
              href="#safeguards"
              className="px-3 py-1.5 rounded-md hover:bg-gray-200/80 text-gray-800 transition-colors flex items-center gap-1"
            >
              <span>[ 🛡️ Safeguards ]</span>
            </a>
            <a
              href="#quests"
              className="px-3 py-1.5 rounded-md hover:bg-gray-200/80 text-gray-800 transition-colors flex items-center gap-1"
            >
              <span>[ ⚡ Quests ]</span>
            </a>
            <a
              href="#portals"
              className="px-3 py-1.5 rounded-md hover:bg-gray-200/80 text-gray-800 transition-colors flex items-center gap-1"
            >
              <span>[ 🏛️ Portals ]</span>
            </a>
          </nav>

          {/* Action Sticker Buttons */}
          <div className="flex items-center gap-3">
            <Link
              to="/student/login"
              className="px-4 py-2 font-mono text-xs font-bold text-gray-800 hover:text-black transition-colors"
            >
              SIGN IN
            </Link>
            <Link
              to="/student/opportunities"
              className="px-5 py-2.5 rounded-lg bg-[#FACC15] hover:bg-[#EAB308] text-[#0F172A] font-display font-black text-xs uppercase tracking-wider border-2 border-[#0F172A] brutal-shadow-sm brutal-shadow-hover transition-all flex items-center gap-1.5"
            >
              <span>EXPLORE QUESTS</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

        </div>
      </header>

      <main>

        {/* ================= FRAME 1: BOUNDING-BOX HERO (Moodboard Frame 1 Inspo) ================= */}
        <section id="overview" className="notebook-ruled relative pt-12 pb-20 md:pt-16 md:pb-28 border-b-2 border-[#0F172A] overflow-hidden">
          
          {/* Decorative Corner Washi Tapes */}
          <div className="washi-tape-yellow absolute top-4 left-6 w-24 h-6 rotate-[-5deg] z-10 hidden sm:block" />
          <div className="washi-tape-cyan absolute top-6 right-8 w-28 h-6 rotate-[4deg] z-10 hidden sm:block" />

          <div className="max-w-5xl mx-auto px-4 sm:px-6 text-center space-y-8">
            
            {/* Top metadata tag */}
            <div className="inline-flex items-center gap-2 font-mono text-xs font-bold text-gray-600 bg-white px-3 py-1 rounded-full border border-gray-300 shadow-xs">
              <span>CAMPUS PROTOCOL 0.1</span>
              <span>•</span>
              <span className="text-emerald-600">SAFEGUARDS ENABLED</span>
            </div>

            {/* THE BOUNDING SELECTION BOX (Moodboard Robin Frame Style with 8 handles) */}
            <div className="relative inline-block mx-auto max-w-3xl p-6 sm:p-10 bg-white/70 backdrop-blur-xs rounded-xl bounding-box shadow-xs">
              
              {/* 8 Bounding Box Blue Resize Handles */}
              <span className="bounding-handle -top-1.5 -left-1.5" />
              <span className="bounding-handle -top-1.5 left-1/2 -translate-x-1/2" />
              <span className="bounding-handle -top-1.5 -right-1.5" />
              <span className="bounding-handle top-1/2 -translate-y-1/2 -left-1.5" />
              <span className="bounding-handle top-1/2 -translate-y-1/2 -right-1.5" />
              <span className="bounding-handle -bottom-1.5 -left-1.5" />
              <span className="bounding-handle -bottom-1.5 left-1/2 -translate-x-1/2" />
              <span className="bounding-handle -bottom-1.5 -right-1.5" />

              {/* Surrounding Floating Sticker Chips (Exact style from Robin frame) */}
              <div className="flex flex-wrap items-center justify-center gap-2.5 mb-6">
                <span className="px-3 py-1 rounded-md bg-[#BAE6FD] text-[#0369A1] font-mono text-xs font-bold border border-[#0284C7] shadow-xs rotate-[-2deg]">
                  [ 🎓 CAMPUS FREELANCING ]
                </span>
                <span className="px-3 py-1 rounded-md bg-[#FEF08A] text-[#854D0E] font-mono text-xs font-bold border border-[#EAB308] shadow-xs rotate-[1.5deg]">
                  [ ⏱️ 20H MONTHLY CAP ]
                </span>
                <span className="px-3 py-1 rounded-md bg-[#BBF7D0] text-[#166534] font-mono text-xs font-bold border border-[#22C55E] shadow-xs rotate-[-1deg]">
                  [ 🛡️ CGPA 7.0+ LOCK ]
                </span>
                <span className="px-3 py-1 rounded-md bg-[#FECDD3] text-[#9F1239] font-mono text-xs font-bold border border-[#F43F5E] shadow-xs rotate-[2deg]">
                  [ 💳 ₹ INR DIRECT ESCROW ]
                </span>
              </div>

              {/* Giant Brutalist Display Title */}
              <h1 className="text-5xl sm:text-7xl lg:text-8xl font-display font-black text-[#0F172A] tracking-tighter uppercase leading-none">
                EARNEST
              </h1>

              {/* Tagline with cute playful icons */}
              <p className="font-display font-bold text-lg sm:text-2xl text-[#0F172A] mt-5 flex items-center justify-center flex-wrap gap-2">
                <span>Where student skills meet verified campus work</span>
                <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-emerald-500 text-white text-xs">✓</span>
                <span className="text-rose-500 text-xl font-bold">✿</span>
              </p>

              <p className="font-mono text-xs sm:text-sm text-gray-600 max-w-xl mx-auto mt-3 leading-relaxed">
                Connect with verified Indian enterprises (Infosys BPM, Fractal Ink, Delhivery) for pre-funded deliverables with automated academic safeguards.
              </p>

              {/* Action Sticker Buttons */}
              <div className="flex flex-wrap items-center justify-center gap-4 mt-8">
                <Link
                  to="/student/opportunities"
                  className="px-7 py-3.5 rounded-xl bg-[#0F172A] hover:bg-[#1E293B] text-white font-display font-black text-sm tracking-wide border-2 border-black brutal-shadow brutal-shadow-hover transition-all flex items-center gap-2"
                >
                  <span>BROWSE CAMPUS QUESTS</span>
                  <ArrowRight className="w-4 h-4 text-[#FACC15]" />
                </Link>

                <button
                  onClick={() => setIsSafeguardsModalOpen(true)}
                  className="px-6 py-3.5 rounded-xl bg-white hover:bg-gray-100 text-[#0F172A] font-display font-bold text-sm border-2 border-[#0F172A] brutal-shadow-sm brutal-shadow-hover transition-all flex items-center gap-2"
                >
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  <span>HOW SAFEGUARDS WORK</span>
                </button>
              </div>

            </div>

            {/* Pinned Polaroid Cards Floating Left & Right */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-3xl mx-auto pt-6 text-left">
              
              {/* Polaroid 1: Priya Sharma */}
              <div className="relative p-4 bg-white rounded-xl border-2 border-[#0F172A] brutal-shadow-sm rotate-[-2deg] transition-transform hover:rotate-0">
                <div className="washi-tape-yellow absolute -top-3 left-6 w-20 h-5 rotate-[-4deg]" />
                <div className="flex items-center gap-3">
                  <img
                    src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&auto=format&fit=crop&q=80"
                    alt="Priya Sharma"
                    className="w-14 h-14 rounded-lg object-cover border border-gray-300"
                  />
                  <div>
                    <span className="font-mono text-[10px] font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded">
                      VERIFIED SCHOLAR
                    </span>
                    <h4 className="font-display font-bold text-base text-[#0F172A] mt-0.5">
                      Priya Sharma · IIT Delhi
                    </h4>
                    <p className="font-mono text-xs text-gray-600">
                      CGPA 8.4 / 10.0 · Earned ₹22,100
                    </p>
                  </div>
                </div>
              </div>

              {/* Polaroid 2: Active Safeguard Monitor */}
              <div className="relative p-4 bg-white rounded-xl border-2 border-[#0F172A] brutal-shadow-sm rotate-[2deg] transition-transform hover:rotate-0">
                <div className="washi-tape-cyan absolute -top-3 right-6 w-20 h-5 rotate-[3deg]" />
                <div className="space-y-1.5">
                  <div className="flex justify-between items-center text-xs font-mono font-bold">
                    <span>MONTHLY CAP METER</span>
                    <span className="text-emerald-700">12 / 20 HRS</span>
                  </div>
                  <div className="w-full bg-gray-200 h-3 rounded border border-black overflow-hidden p-0.5">
                    <div className="bg-[#10B981] h-full rounded" style={{ width: '60%' }} />
                  </div>
                  <p className="font-mono text-[11px] text-gray-500 flex justify-between">
                    <span>Status: Compliant</span>
                    <span className="font-bold text-[#0F172A]">8h Safe Buffer</span>
                  </p>
                </div>
              </div>

            </div>

          </div>
        </section>

        {/* ================= FRAME 2: "JUST FOR FUN" CAMPUS COLLAGE (Moodboard Inspo) ================= */}
        <section className="py-16 bg-[#F3F4F6] border-b-2 border-[#0F172A] relative">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
              <div>
                <span className="font-mono text-xs font-bold uppercase tracking-wider text-purple-700 bg-purple-100 px-2.5 py-1 rounded border border-purple-300">
                  CAMPUS ARTIFACTS
                </span>
                <h2 className="text-3xl sm:text-4xl font-display font-black text-[#0F172A] tracking-tight mt-1.5">
                  CAMPUS ECOSYSTEM IN ACTION
                </h2>
              </div>
              <p className="font-mono text-xs text-gray-600 max-w-md">
                Tactile proof of real college deliverables, audited escrow vouchers, and student milestones.
              </p>
            </div>

            {/* Collage Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              
              {/* Card 1: Retro Mac / Terminal Computer */}
              <div className="p-6 bg-white rounded-2xl border-2 border-[#0F172A] brutal-shadow relative">
                <div className="washi-tape-pink absolute -top-3 left-8 w-24 h-5 rotate-[-2deg]" />
                <div className="bg-[#0F172A] text-white p-4 rounded-xl font-mono text-xs space-y-2 border-2 border-black">
                  <div className="flex items-center justify-between text-[10px] text-gray-400 border-b border-gray-800 pb-1.5">
                    <span>earnest-daemon.sh</span>
                    <span>ACTIVE</span>
                  </div>
                  <p className="text-emerald-400">&gt; verifying student eligibility...</p>
                  <p className="text-yellow-300">&gt; CGPA: 8.4 (Threshold: 7.0) [OK]</p>
                  <p className="text-cyan-300">&gt; monthly hours: 12/20 [OK]</p>
                  <p className="text-rose-400">&gt; milestone stipend: ₹8,500 held in escrow</p>
                  <p className="text-white">&gt; status: certified by Dr. Ananya Bhatt</p>
                </div>
                <div className="mt-4 pt-3 border-t border-gray-200 flex justify-between items-center font-mono text-xs font-bold">
                  <span>FACULTY AUDIT ENGINE</span>
                  <span className="text-emerald-600">✓ CERTIFIED</span>
                </div>
              </div>

              {/* Card 2: Interactive Level / XP Badge */}
              <div className="p-6 bg-[#FEF9C3] rounded-2xl border-2 border-[#0F172A] brutal-shadow relative">
                <div className="washi-tape-cyan absolute -top-3 right-8 w-24 h-5 rotate-[3deg]" />
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-bold text-amber-800 bg-amber-200 px-2 py-0.5 rounded">
                      GAMIFIED TIER
                    </span>
                    <span className="font-display font-black text-xl text-[#0F172A]">LVL 3</span>
                  </div>
                  <h3 className="font-display font-black text-2xl text-[#0F172A]">
                    Campus Scholar Badge
                  </h3>
                  <p className="font-mono text-xs text-amber-900 leading-relaxed">
                    Earned by students completing 2+ enterprise projects while keeping their semester CGPA strictly above 8.0.
                  </p>
                  <div className="pt-2 flex flex-wrap gap-2">
                    <span className="px-2.5 py-1 rounded bg-white text-xs font-mono font-bold border border-black shadow-xs">
                      +850 XP
                    </span>
                    <span className="px-2.5 py-1 rounded bg-white text-xs font-mono font-bold border border-black shadow-xs">
                      ₹13,600 Payout
                    </span>
                  </div>
                </div>
              </div>

              {/* Card 3: Enterprise Trust Card */}
              <div className="p-6 bg-[#E0E7FF] rounded-2xl border-2 border-[#0F172A] brutal-shadow relative">
                <div className="washi-tape-mint absolute -top-3 left-10 w-24 h-5 rotate-[-3deg]" />
                <div className="space-y-3">
                  <span className="font-mono text-xs font-bold text-indigo-800 bg-indigo-200 px-2 py-0.5 rounded">
                    ENTERPRISE ESCROW
                  </span>
                  <h3 className="font-display font-black text-2xl text-[#0F172A]">
                    100% Pre-Funded
                  </h3>
                  <p className="font-mono text-xs text-indigo-900 leading-relaxed">
                    Zero payment defaults. Every milestone deliverable is pre-funded into escrow by verified corporate partners before student work starts.
                  </p>
                  <div className="pt-2 font-mono text-xs font-bold text-indigo-950 flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    <span>Direct UPI & NEFT Transfers</span>
                  </div>
                </div>
              </div>

            </div>

          </div>
        </section>

        {/* ================= FRAME 3 & 4: "WHAT'S UP" & "ABOUT EARNEST" (Moodboard Row 2 Inspo) ================= */}
        <section className="notebook-ruled py-16 md:py-24 border-b-2 border-[#0F172A] relative">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
              
              {/* Left Column: Yellow Sticky Note "WHAT'S UP" Card */}
              <div className="lg:col-span-6 bg-[#FEF08A] rounded-2xl border-2 border-[#0F172A] brutal-shadow p-7 sm:p-9 relative flex flex-col justify-between">
                <div className="washi-tape-yellow absolute -top-3 left-10 w-28 h-6 rotate-[-3deg]" />
                
                <div className="space-y-5">
                  {/* Sticky Header Pill */}
                  <div className="inline-block px-3 py-1 rounded bg-[#0F172A] text-white font-mono text-xs font-black uppercase tracking-wider">
                    [ WHAT'S UP ]
                  </div>

                  <p className="font-display font-bold text-xl sm:text-2xl text-[#0F172A] leading-snug">
                    "We are India's university student micro-freelancing ecosystem. We get a little too excited about helping college students earn real stipends, build audited portfolios, and graduate with proof — without ever compromising lecture attendance or exam scores 🚀"
                  </p>

                  {/* Colorful Sticker Skill Chips in a Row (Exact match to Robin Frame 3) */}
                  <div className="flex flex-wrap gap-2 pt-2">
                    <span className="px-3 py-1.5 rounded-lg bg-[#FDE047] text-[#0F172A] font-mono text-xs font-black border-2 border-black shadow-xs">
                      [ Full-Stack Dev ]
                    </span>
                    <span className="px-3 py-1.5 rounded-lg bg-[#86EFAC] text-[#0F172A] font-mono text-xs font-black border-2 border-black shadow-xs">
                      [ UI/UX Design ]
                    </span>
                    <span className="px-3 py-1.5 rounded-lg bg-[#F472B6] text-white font-mono text-xs font-black border-2 border-black shadow-xs">
                      [ AI & Python ]
                    </span>
                    <span className="px-3 py-1.5 rounded-lg bg-[#38BDF8] text-[#0F172A] font-mono text-xs font-black border-2 border-black shadow-xs">
                      [ Tech Writing ]
                    </span>
                  </div>
                </div>

                <div className="mt-8 pt-4 border-t-2 border-black/20 flex justify-between items-center font-mono text-xs font-bold text-amber-950">
                  <span>IITs · NITs · B-Schools</span>
                  <span>Semester 4 & 6 Cohorts</span>
                </div>
              </div>

              {/* Right Column: "ABOUT EARNEST" with Stacked 01 02 03 Tabs (Exact match to Frame 4) */}
              <div className="lg:col-span-6 bg-white rounded-2xl border-2 border-[#0F172A] brutal-shadow p-7 sm:p-9 relative flex flex-col justify-between">
                <div className="washi-tape-cyan absolute -top-3 right-10 w-28 h-6 rotate-[3deg]" />

                <div className="space-y-6">
                  <div>
                    <span className="font-mono text-xs font-bold uppercase tracking-wider text-rose-600 bg-rose-100 px-2.5 py-1 rounded border border-rose-300">
                      THE CORE CHARTER
                    </span>
                    <h2 className="text-4xl sm:text-5xl font-display font-black text-[#0F172A] tracking-tight uppercase mt-2">
                      ABOUT EARNEST
                    </h2>
                  </div>

                  {/* 3 Stacked Numbered Tabs */}
                  <div className="space-y-4">
                    
                    <div className="flex items-start gap-3.5 p-3.5 rounded-xl bg-gray-50 border border-gray-300">
                      <span className="px-2.5 py-1 rounded-md bg-[#F43F5E] text-white font-mono text-xs font-black shrink-0 border border-black shadow-xs">
                        01
                      </span>
                      <div>
                        <h4 className="font-display font-bold text-sm text-[#0F172A]">
                          Strict 20-Hour Monthly Ceiling
                        </h4>
                        <p className="font-mono text-xs text-gray-600 mt-0.5">
                          Work cannot exceed 20 hours/month (~5h weekly). Automated application freeze prevents burnout.
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3.5 p-3.5 rounded-xl bg-gray-50 border border-gray-300">
                      <span className="px-2.5 py-1 rounded-md bg-[#FACC15] text-[#0F172A] font-mono text-xs font-black shrink-0 border border-black shadow-xs">
                        02
                      </span>
                      <div>
                        <h4 className="font-display font-bold text-sm text-[#0F172A]">
                          Minimum 7.0 CGPA Standard
                        </h4>
                        <p className="font-mono text-xs text-gray-600 mt-0.5">
                          If grades drop below 7.0 on the 10-point Indian scale, work locks automatically until recovery.
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3.5 p-3.5 rounded-xl bg-gray-50 border border-gray-300">
                      <span className="px-2.5 py-1 rounded-md bg-[#3B82F6] text-white font-mono text-xs font-black shrink-0 border border-black shadow-xs">
                        03
                      </span>
                      <div>
                        <h4 className="font-display font-bold text-sm text-[#0F172A]">
                          Faculty Audit & Escrow Payouts
                        </h4>
                        <p className="font-mono text-xs text-gray-600 mt-0.5">
                          Every deliverable is pre-funded in escrow and audited by faculty coordinators before release.
                        </p>
                      </div>
                    </div>

                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-gray-200">
                  <button
                    onClick={() => setIsSafeguardsModalOpen(true)}
                    className="font-mono text-xs font-bold text-blue-600 hover:text-blue-800 flex items-center gap-1"
                  >
                    <span>Read complete AICTE/UGC safeguard documentation</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* ================= FRAME 5 & 6: "FEATURED DELIVERABLES / ACTIVE QUESTS" (Moodboard Row 3 Chamfered Cards) ================= */}
        <section id="quests" className="py-16 md:py-24 bg-[#0F172A] text-white border-b-2 border-black relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
              <div>
                <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#FACC15] bg-[#FACC15]/10 px-3 py-1 rounded border border-[#FACC15]/30">
                  LIVE QUEST BOARD
                </span>
                <h2 className="text-4xl sm:text-5xl font-display font-black text-white tracking-tight uppercase mt-2">
                  FEATURED DELIVERABLES
                </h2>
              </div>
              <p className="font-mono text-xs text-gray-400 max-w-md">
                Verified micro-projects with pre-funded ₹ INR stipends and faculty oversight.
              </p>
            </div>

            {/* Chamfered Tab Project Cards (Exact match to Tandem & Forge in Image!) */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              
              {/* CARD 1: Infosys BPM (Tandem Electric Blue Style) */}
              <div className="rounded-2xl bg-[#1E293B] border-2 border-gray-700 overflow-hidden brutal-shadow">
                {/* Chamfered Tab Header */}
                <div className="bg-[#2563EB] text-white p-4 font-mono text-xs font-bold flex items-center justify-between chamfer-tab">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-white animate-ping" />
                    <span>[ PROJECT.01 ] · INFOSYS BPM</span>
                  </div>
                  <span className="bg-white/20 px-2 py-0.5 rounded text-[10px]">REMOTE</span>
                </div>

                <div className="p-6 sm:p-8 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="px-3 py-1 rounded-md bg-[#FEF08A] text-[#854D0E] font-display font-black text-base border border-black shadow-xs">
                      ₹8,500 STIPEND
                    </span>
                    <span className="font-mono text-xs text-gray-400">
                      ⏱️ 12 Hours Total · B.Tech / B.Des
                    </span>
                  </div>

                  <h3 className="font-display font-black text-2xl sm:text-3xl text-white">
                    Design System Documentation & Tokens
                  </h3>

                  <p className="font-mono text-xs sm:text-sm text-gray-300 leading-relaxed">
                    Create accessible UI component specifications and color/typography tokens in Figma for enterprise client portal modules.
                  </p>

                  <div className="pt-2 flex flex-wrap gap-2">
                    <span className="px-2.5 py-1 rounded bg-[#0F172A] text-gray-300 text-xs font-mono border border-gray-700">
                      Figma
                    </span>
                    <span className="px-2.5 py-1 rounded bg-[#0F172A] text-gray-300 text-xs font-mono border border-gray-700">
                      Design Systems
                    </span>
                    <span className="px-2.5 py-1 rounded bg-[#0F172A] text-gray-300 text-xs font-mono border border-gray-700">
                      WCAG 2.1
                    </span>
                  </div>

                  <div className="pt-4 border-t border-gray-800 flex items-center justify-between">
                    <span className="font-mono text-xs text-emerald-400">
                      ✓ 100% Escrow Protected
                    </span>
                    <Link
                      to="/student/opportunities/opp-1"
                      className="px-5 py-2.5 rounded-lg bg-white hover:bg-gray-200 text-[#0F172A] font-display font-black text-xs uppercase tracking-wider border-2 border-black brutal-shadow-sm transition-all flex items-center gap-1.5"
                    >
                      <span>VIEW QUEST DETAILS</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </div>

              {/* CARD 2: Delhivery Tech (Forge Mustard Yellow Style) */}
              <div className="rounded-2xl bg-[#1E293B] border-2 border-gray-700 overflow-hidden brutal-shadow">
                {/* Chamfered Tab Header */}
                <div className="bg-[#FACC15] text-[#0F172A] p-4 font-mono text-xs font-bold flex items-center justify-between chamfer-tab">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-black" />
                    <span>[ PROJECT.02 ] · DELHIVERY TECH</span>
                  </div>
                  <span className="bg-black/10 px-2 py-0.5 rounded text-[10px]">HYBRID</span>
                </div>

                <div className="p-6 sm:p-8 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="px-3 py-1 rounded-md bg-[#BAE6FD] text-[#0369A1] font-display font-black text-base border border-black shadow-xs">
                      ₹9,500 STIPEND
                    </span>
                    <span className="font-mono text-xs text-gray-400">
                      ⏱️ 18 Hours Total · B.Tech CSE
                    </span>
                  </div>

                  <h3 className="font-display font-black text-2xl sm:text-3xl text-white">
                    Route Optimization Python Microservice
                  </h3>

                  <p className="font-mono text-xs sm:text-sm text-gray-300 leading-relaxed">
                    Build lightweight Python scripts to calculate multi-drop delivery heuristics and parse dispatch GPS telemetry feeds.
                  </p>

                  <div className="pt-2 flex flex-wrap gap-2">
                    <span className="px-2.5 py-1 rounded bg-[#0F172A] text-gray-300 text-xs font-mono border border-gray-700">
                      Python 3.11
                    </span>
                    <span className="px-2.5 py-1 rounded bg-[#0F172A] text-gray-300 text-xs font-mono border border-gray-700">
                      FastAPI
                    </span>
                    <span className="px-2.5 py-1 rounded bg-[#0F172A] text-gray-300 text-xs font-mono border border-gray-700">
                      PostgreSQL
                    </span>
                  </div>

                  <div className="pt-4 border-t border-gray-800 flex items-center justify-between">
                    <span className="font-mono text-xs text-emerald-400">
                      ✓ Pre-Screened by IIT Cell
                    </span>
                    <Link
                      to="/student/opportunities/opp-3"
                      className="px-5 py-2.5 rounded-lg bg-[#FACC15] hover:bg-[#EAB308] text-[#0F172A] font-display font-black text-xs uppercase tracking-wider border-2 border-black brutal-shadow-sm transition-all flex items-center gap-1.5"
                    >
                      <span>VIEW QUEST DETAILS</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </div>

            </div>

            {/* Bottom Button */}
            <div className="mt-12 text-center">
              <Link
                to="/student/opportunities"
                className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-[#FACC15] hover:bg-[#EAB308] text-[#0F172A] font-display font-black text-sm uppercase tracking-wider border-2 border-black brutal-shadow brutal-shadow-hover transition-all"
              >
                <span>EXPLORE ALL 24+ ACTIVE QUESTS</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

          </div>
        </section>

        {/* ================= FRAME 7: "WAYLINE / THE SAFEGUARD ENGINE" (Moodboard Row 4 Inspo) ================= */}
        <section id="safeguards" className="notebook-ruled py-16 md:py-24 border-b-2 border-[#0F172A] relative">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
              <div>
                <span className="font-mono text-xs font-bold uppercase tracking-wider text-emerald-700 bg-emerald-100 px-3 py-1 rounded border border-emerald-300">
                  SAFEGUARD DASHBOARD
                </span>
                <h2 className="text-4xl sm:text-5xl font-display font-black text-[#0F172A] tracking-tight uppercase mt-2">
                  THE SAFEGUARD ENGINE
                </h2>
              </div>
              <p className="font-mono text-xs text-gray-600 max-w-md">
                Real-time automated telemetry enforcing workload boundaries across all student accounts.
              </p>
            </div>

            {/* 3 Pastel Wash Stat Blocks (Exact Match to Frame 7!) */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
              
              {/* Stat Block 1: Purple Pastel Wash */}
              <div className="p-6 rounded-2xl bg-[#EDE9FE] border-2 border-[#0F172A] brutal-shadow space-y-2">
                <span className="font-mono text-xs font-bold text-purple-900 uppercase">
                  MONTHLY WORK CEILING
                </span>
                <div className="font-display font-black text-4xl sm:text-5xl text-[#0F172A]">
                  20h Max
                </div>
                <p className="font-mono text-xs text-purple-950 font-bold">
                  -60% Safe Buffer Enforced
                </p>
                <p className="font-mono text-[11px] text-gray-600 pt-1">
                  Average 5 hours weekly. Automatically freezes new applications when reached.
                </p>
              </div>

              {/* Stat Block 2: Yellow Pastel Wash */}
              <div className="p-6 rounded-2xl bg-[#FEF08A] border-2 border-[#0F172A] brutal-shadow space-y-2">
                <span className="font-mono text-xs font-bold text-amber-900 uppercase">
                  ACADEMIC BENCHMARK
                </span>
                <div className="font-display font-black text-4xl sm:text-5xl text-[#0F172A]">
                  7.0 CGPA
                </div>
                <p className="font-mono text-xs text-amber-950 font-bold">
                  10-Point Indian Scale
                </p>
                <p className="font-mono text-[11px] text-gray-600 pt-1">
                  Automatic recovery lock pauses work if semester GPA declines below policy cutoff.
                </p>
              </div>

              {/* Stat Block 3: Mint Pastel Wash */}
              <div className="p-6 rounded-2xl bg-[#BBF7D0] border-2 border-[#0F172A] brutal-shadow space-y-2">
                <span className="font-mono text-xs font-bold text-emerald-900 uppercase">
                  PAYOUT CERTIFICATION
                </span>
                <div className="font-display font-black text-4xl sm:text-5xl text-[#0F172A]">
                  100%
                </div>
                <p className="font-mono text-xs text-emerald-950 font-bold">
                  Escrow Verified via UPI
                </p>
                <p className="font-mono text-[11px] text-gray-600 pt-1">
                  Faculty coordinator reviews milestone proof before company funds reach student account.
                </p>
              </div>

            </div>

          </div>
        </section>

        {/* ================= FRAME 8: "LET'S TALK / ONBOARDING" (Moodboard Row 4 Inspo with Yellow Smiley 🙂) ================= */}
        <section id="portals" className="py-16 md:py-24 bg-[#FAF8F5] border-b-2 border-[#0F172A] relative overflow-hidden">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 text-center space-y-8">
            
            {/* BIG YELLOW SMILEY FACE STICKER (Exact Match to Moodboard Frame 8!) */}
            <div className="w-20 h-20 rounded-full bg-[#FACC15] border-3 border-[#0F172A] brutal-shadow mx-auto flex items-center justify-center text-4xl shadow-md rotate-[-6deg] hover:rotate-6 transition-transform">
              🙂
            </div>

            {/* Giant Bold Headline */}
            <div>
              <h2 className="text-5xl sm:text-7xl font-display font-black text-[#0F172A] tracking-tighter uppercase leading-none">
                LET'S TALK
              </h2>
              <p className="font-mono text-xs sm:text-sm text-gray-600 mt-2">
                Select your campus portal to enter the Earnest ecosystem.
              </p>
            </div>

            {/* Yellow Sticky Note Card with Bounding Box Handles */}
            <div className="relative max-w-2xl mx-auto bg-[#FEF08A] rounded-2xl border-2 border-[#0F172A] brutal-shadow p-8 sm:p-10 space-y-6">
              
              <div className="washi-tape-cyan absolute -top-3 left-10 w-28 h-6 rotate-[-3deg]" />
              <div className="washi-tape-pink absolute -top-3 right-10 w-28 h-6 rotate-[3deg]" />

              <span className="inline-block px-3 py-1 rounded bg-[#0F172A] text-white font-mono text-xs font-black uppercase">
                [ CHOOSE YOUR ENTRY POINT ]
              </span>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                
                {/* Button 1: Student */}
                <Link
                  to="/student/login"
                  className="p-4 rounded-xl bg-white hover:bg-gray-50 border-2 border-[#0F172A] brutal-shadow-sm brutal-shadow-hover transition-all text-center space-y-1 block"
                >
                  <div className="text-2xl">🎓</div>
                  <h4 className="font-display font-bold text-sm text-[#0F172A]">Students</h4>
                  <p className="font-mono text-[10px] text-gray-500">Find quests & earn</p>
                </Link>

                {/* Button 2: Faculty */}
                <Link
                  to="/coordinator/login"
                  className="p-4 rounded-xl bg-white hover:bg-gray-50 border-2 border-[#0F172A] brutal-shadow-sm brutal-shadow-hover transition-all text-center space-y-1 block"
                >
                  <div className="text-2xl">🏛️</div>
                  <h4 className="font-display font-bold text-sm text-[#0F172A]">Coordinators</h4>
                  <p className="font-mono text-[10px] text-gray-500">Safeguards & audit</p>
                </Link>

                {/* Button 3: Enterprise */}
                <Link
                  to="/enterprise/login"
                  className="p-4 rounded-xl bg-white hover:bg-gray-50 border-2 border-[#0F172A] brutal-shadow-sm brutal-shadow-hover transition-all text-center space-y-1 block"
                >
                  <div className="text-2xl">🏢</div>
                  <h4 className="font-display font-bold text-sm text-[#0F172A]">Enterprises</h4>
                  <p className="font-mono text-[10px] text-gray-500">Hire campus talent</p>
                </Link>

              </div>

              <div className="pt-2">
                <Link
                  to="/student/signup"
                  className="w-full py-3.5 rounded-xl bg-[#0F172A] hover:bg-[#1E293B] text-white font-display font-black text-sm uppercase tracking-wider border-2 border-black brutal-shadow-sm transition-all block text-center"
                >
                  CREATE NEW STUDENT ACCOUNT ➔
                </Link>
              </div>

            </div>

          </div>
        </section>

      </main>

      {/* ================= DARK MIDNIGHT FOOTER ================= */}
      <footer className="bg-[#0F172A] text-white py-14 border-t-2 border-black font-mono">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-gray-800">
            
            <div className="md:col-span-5 space-y-3">
              <div className="flex items-center gap-2">
                <div className="px-2.5 py-1 rounded bg-[#FACC15] text-[#0F172A] font-display font-black text-base border border-black">
                  EARNEST.
                </div>
                <span className="text-xs text-gray-400">Campus Micro-Work Platform</span>
              </div>
              <p className="text-xs text-gray-400 leading-relaxed max-w-sm">
                Empowering India's university students to build audited work transcripts and earn protected stipends under automated faculty safeguards.
              </p>
            </div>

            <div className="md:col-span-3 space-y-2">
              <h4 className="text-xs font-bold uppercase tracking-wider text-gray-300">
                CAMPUS PORTALS
              </h4>
              <ul className="space-y-1.5 text-xs text-gray-400">
                <li><Link to="/student/login" className="hover:text-white">&gt; Student Workspace</Link></li>
                <li><Link to="/coordinator/login" className="hover:text-white">&gt; Faculty Coordinator Console</Link></li>
                <li><Link to="/enterprise/login" className="hover:text-white">&gt; Enterprise Partner Hub</Link></li>
                <li><Link to="/student/opportunities" className="hover:text-white">&gt; Active Quest Directory</Link></li>
              </ul>
            </div>

            <div className="md:col-span-4 space-y-2">
              <h4 className="text-xs font-bold uppercase tracking-wider text-gray-300">
                CAMPUS SAFEGUARDS
              </h4>
              <div className="space-y-1.5 text-xs text-gray-400">
                <p className="text-emerald-400">✓ 20-Hour Monthly Ceiling Enforced</p>
                <p className="text-yellow-300">✓ 7.0 CGPA Minimum Cutoff Standard</p>
                <p className="text-cyan-300">✓ 100% Pre-Funded Escrow with Direct UPI</p>
                <p className="text-purple-300">✓ Aligned with AICTE & UGC Student Directives</p>
              </div>
            </div>

          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-gray-500 gap-3">
            <p>© {new Date().getFullYear()} Earnest Platform. Built for Indian Universities.</p>
            <p className="flex items-center gap-1">
              Protected by automated academic recovery holds.
            </p>
          </div>

        </div>
      </footer>

      {/* ================= SAFEGUARDS EXPLANATION MODAL ================= */}
      {isSafeguardsModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-in fade-in duration-150">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 sm:p-8 border-3 border-black brutal-shadow space-y-5 font-mono">
            
            <div className="flex items-center justify-between border-b-2 border-black pb-3">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold border border-black">
                  🛡️
                </div>
                <div>
                  <h3 className="font-display font-black text-lg text-[#0F172A]">
                    EARNEST SAFEGUARD PROTOCOL
                  </h3>
                  <p className="text-[10px] text-gray-500">UGC & AICTE Academic Boundaries</p>
                </div>
              </div>

              <button
                onClick={() => setIsSafeguardsModalOpen(false)}
                className="p-1.5 rounded-lg hover:bg-gray-100 border border-black transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-3 text-xs text-gray-700">
              <div className="p-3 bg-yellow-50 rounded-lg border border-yellow-300 space-y-1">
                <span className="font-bold text-amber-900 block">1. 20-Hour Monthly Ceiling</span>
                <p className="text-gray-600">Students cannot log more than 20 hours per calendar month (~5h/week), ensuring studies, lectures, and lab work remain uninterrupted.</p>
              </div>

              <div className="p-3 bg-blue-50 rounded-lg border border-blue-300 space-y-1">
                <span className="font-bold text-blue-900 block">2. 7.0 CGPA Barrier</span>
                <p className="text-gray-600">If a student's GPA drops below 7.0 on the 10-point Indian scale, work applications automatically pause until semester recovery.</p>
              </div>

              <div className="p-3 bg-emerald-50 rounded-lg border border-emerald-300 space-y-1">
                <span className="font-bold text-emerald-900 block">3. Faculty Audit & Escrow</span>
                <p className="text-gray-600">All enterprise stipends are held in escrow. University coordinators sign off on deliverables before INR release to student UPI.</p>
              </div>
            </div>

            <button
              onClick={() => setIsSafeguardsModalOpen(false)}
              className="w-full py-2.5 rounded-lg bg-[#0F172A] text-white font-bold text-xs uppercase tracking-wider border-2 border-black brutal-shadow-sm"
            >
              UNDERSTOOD [ CLOSE ]
            </button>

          </div>
        </div>
      )}

    </div>
  );
};
