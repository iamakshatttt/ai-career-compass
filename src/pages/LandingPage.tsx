import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BarChart3,
  Bot,
  Brain,
  CheckCircle2,
  Compass,
  ExternalLink,
  FileDown,
  GitCompare,
  GraduationCap,
  Map,
  ShieldCheck,
  Sparkles,
  Users,
  Wrench,
} from 'lucide-react';
import { BrandLogo } from '@/components/common/BrandLogo';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { OFFICIAL_PATHWAYS, OFFICIAL_RESOURCES } from '@/data/vocationalPathways';
import { useAuth } from '@/contexts/AuthContext';

const FEATURES = [
  {
    icon: <Brain className="h-5 w-5" />,
    title: 'Balanced Self-Check Assessments',
    desc: 'One-question-at-a-time aptitude and interest reflections covering logic, math, creativity, communication, and work preferences.',
  },
  {
    icon: <Sparkles className="h-5 w-5" />,
    title: 'Real Gemini AI Counselling',
    desc: 'Structured AI recommendations powered securely by Google Gemini API through Supabase Edge Functions — never hardcoded guesses.',
  },
  {
    icon: <Wrench className="h-5 w-5" />,
    title: 'Vocational-First Career Mapping',
    desc: 'Compare ITI (CTS), Polytechnic Diploma, NAPS apprenticeships, NSQF certifications, and B.Tech degrees on equal footing.',
  },
  {
    icon: <BarChart3 className="h-5 w-5" />,
    title: 'Skill Gap Analysis',
    desc: 'Spot your existing strengths, missing foundations, and high-priority skills with practical beginner next steps.',
  },
  {
    icon: <Map className="h-5 w-5" />,
    title: 'Personalised Learning Roadmap',
    desc: 'Beginner, intermediate, and advanced milestones with hands-on projects and trusted free learning resources.',
  },
  {
    icon: <Users className="h-5 w-5" />,
    title: 'Consent-Based Parent Support',
    desc: 'Students control what they share using a private share code so families can discuss costs, education routes, and options together.',
  },
];

const STEPS = [
  {
    num: '01',
    title: 'Build Your Profile',
    desc: 'Share your education level, stream, skills, interests, location, and family budget preferences.',
  },
  {
    num: '02',
    title: 'Complete Assessments',
    desc: 'Take the interactive aptitude & interest checks at your own pace with progress saving and answer review.',
  },
  {
    num: '03',
    title: 'Unlock Gemini AI Analysis',
    desc: 'Receive tailored career options, skill gaps, vocational pathways, and a step-by-step learning roadmap.',
  },
  {
    num: '04',
    title: 'Decide Together as a Family',
    desc: 'Compare pathways side-by-side, share your summary with parents via consent code, and export a clean PDF report.',
  },
];

export function LandingPage() {
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-[#06070a] text-slate-100">
      {/* Top Navbar */}
      <header className="sticky top-0 z-40 border-b border-[#1f2636] bg-[#07090e]/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link to="/">
            <BrandLogo dark />
          </Link>
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-300">
            <a href="#features" className="hover:text-white transition-colors">Features</a>
            <a href="#pathways" className="hover:text-white transition-colors">Vocational Pathways</a>
            <a href="#how-it-works" className="hover:text-white transition-colors">How It Works</a>
            <Link to="/comparison" className="hover:text-white transition-colors">Compare Routes</Link>
          </nav>
          <div className="flex items-center gap-2.5">
            {user ? (
              <Link to="/dashboard">
                <Button variant="brand" size="sm">
                  Open Dashboard
                  <ArrowRight className="h-3.5 w-3.5" />
                </Button>
              </Link>
            ) : (
              <>
                <Link to="/login">
                  <Button variant="ghost" size="sm" className="text-slate-200 hover:bg-white/10 hover:text-white">
                    Sign In
                  </Button>
                </Link>
                <Link to="/register">
                  <Button variant="brand" size="sm">
                    Get Started
                  </Button>
                </Link>
              </>
            )}
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main>
      <section className="relative overflow-hidden bg-navy-mesh text-white border-b border-[#1f2636]">
        {/* Custom Gotham Skyline & Bat-Signal Spotlight SVG Graphic */}
        <svg
          viewBox="0 0 1440 520"
          preserveAspectRatio="xMidYMax slice"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full opacity-90"
        >
          <defs>
            <radialGradient id="batSignalGlow" cx="76%" cy="18%" r="48%">
              <stop offset="0%" stopColor="#f5c518" stopOpacity="0.34" />
              <stop offset="35%" stopColor="#f5c518" stopOpacity="0.11" />
              <stop offset="100%" stopColor="#06070a" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="beamGrad" x1="58%" y1="100%" x2="78%" y2="0%">
              <stop offset="0%" stopColor="#f5c518" stopOpacity="0.0" />
              <stop offset="45%" stopColor="#f5c518" stopOpacity="0.09" />
              <stop offset="100%" stopColor="#f5c518" stopOpacity="0.22" />
            </linearGradient>
            <linearGradient id="cityFade" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#141a28" />
              <stop offset="100%" stopColor="#050608" />
            </linearGradient>
          </defs>
          {/* Ambient glow & spotlight beam */}
          <rect width="1440" height="520" fill="url(#batSignalGlow)" />
          <polygon points="780,520 845,520 1245,0 1005,0" fill="url(#beamGrad)" className="animate-pulse-signal" />
          {/* Signal emblem floating subtly inside spotlight */}
          <g transform="translate(1070, 52) scale(2.1)" opacity="0.22" fill="#f5c518">
            <circle cx="18" cy="12" r="18" fill="none" stroke="#f5c518" strokeWidth="0.9" opacity="0.55" />
            <path d="M18 3.5 20.4 7.6c2.2-.2 4.3-1.2 5.6-2.7.4 2.8 2 4.9 5.1 5.4-2.1 1.4-3.3 3.4-3.6 6-2-1.6-3.9-1.9-5.5-.7-1.3 1-2.2 2.8-4 5-1.7-2.2-2.6-4-4-5-1.6-1.2-3.5-.9-5.5.7-.3-2.6-1.5-4.6-3.6-6 3.1-.5 4.7-2.6 5.1-5.4 1.3 1.5 3.4 2.5 5.6 2.7L18 3.5Z" />
          </g>
          {/* Far Gotham skyline silhouette */}
          <path
            d="M0 520V385h45v-42h28v42h38v-75h52v75h30v-28h46v28h28v-112h24v-24h16v24h22v112h36v-64h58v64h26v-92h42v92h34v-45h48v45h22v-128h30v-26h10v-26h6v26h10v26h30v128h42v-58h52v58h24v-88h40v88h36v-115h46v-20h20v135h32v-55h54v55h28v-96h38v96h44v-72h50v72h42v-108h56v108h54v-66h58v135H0Z"
            fill="url(#cityFade)"
            opacity="0.72"
          />
          {/* Foreground dark towers with tiny warm gold windows */}
          <path
            d="M0 520V435h82v-65h64v65h48v-105h72v105h56v-42h84v42h64v-88h74v88h90v-54h68v54h80v-122h52v-22h22v144h66v-68h88v68h74v-94h76v94h90v-118h70v118h118v85H0Z"
            fill="#07090e"
          />
          <g fill="#f5c518" opacity="0.35">
            <rect x="214" y="352" width="5" height="6" />
            <rect x="228" y="352" width="5" height="6" />
            <rect x="214" y="370" width="5" height="6" />
            <rect x="520" y="370" width="5" height="6" />
            <rect x="534" y="370" width="5" height="6" />
            <rect x="852" y="330" width="5" height="6" />
            <rect x="852" y="346" width="5" height="6" />
            <rect x="1152" y="356" width="6" height="6" />
            <rect x="1166" y="356" width="6" height="6" />
            <rect x="1296" y="340" width="5" height="6" />
            <rect x="1310" y="340" width="5" height="6" />
          </g>
        </svg>
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#06070a] via-[#06070a]/75 to-transparent" />
        <div className="pointer-events-none absolute inset-0 bg-gotham-grid opacity-45" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7 space-y-6 animate-fade-up">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#f5c518]/35 bg-[#f5c518]/10 px-3.5 py-1.5 text-xs font-semibold text-[#fde047] backdrop-blur">
                <Sparkles className="h-3.5 w-3.5 text-[#f5c518]" />
                AI Career Counselling & Family Decision Support
              </div>
              <h1 className="font-display text-4xl font-extrabold leading-[1.12] tracking-tight sm:text-5xl lg:text-[54px] text-white">
                Clear, honest career guidance for{' '}
                <span className="bg-gradient-to-r from-[#fef08a] via-[#f5c518] to-[#f59e0b] bg-clip-text text-transparent">
                  students & families.
                </span>
              </h1>
              <p className="max-w-2xl text-base text-slate-300 leading-relaxed sm:text-lg">
                AI Career Compass helps Indian students discover well-suited academic and vocational education pathways — from B.Tech and Polytechnic Diplomas to ITI, NAPS apprenticeships, and NSQF skill certifications — with consent-based parent decision support.
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link to={user ? '/dashboard' : '/register'}>
                  <Button variant="brand" size="lg" className="px-7">
                    {user ? 'Go to Dashboard' : 'Start Your Free Exploration'}
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
                <Link to="/comparison">
                  <Button
                    variant="outline"
                    size="lg"
                    className="border-white/25 bg-white/5 text-white hover:bg-white/15 hover:border-white/40"
                  >
                    <GitCompare className="h-4 w-4" />
                    Compare Education Pathways
                  </Button>
                </Link>
              </div>
              <div className="flex flex-wrap gap-x-6 gap-y-2 pt-3 text-xs text-slate-300">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-teal-400" /> Real Google Gemini AI
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-teal-400" /> Privacy-First Consent Sharing
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-teal-400" /> Zero Fake Guarantees
                </span>
              </div>
            </div>

            {/* Hero Right Preview Card */}
            <div className="lg:col-span-5">
              <div className="rounded-3xl border border-[#f5c518]/25 bg-[#0b0e16]/85 p-5 backdrop-blur-md shadow-[0_24px_60px_-12px_rgba(0,0,0,0.85)] space-y-4">
                <div className="flex items-center justify-between border-b border-white/10 pb-3">
                  <div className="flex items-center gap-2.5">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-purple/40 text-indigo-100">
                      <Compass className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-white">Sample Platform Journey</p>
                      <p className="text-[11px] text-slate-300">Student + Family Decision Workspace</p>
                    </div>
                  </div>
                  <Badge variant="purple" className="bg-[#f5c518]/20 text-[#fde047] border-[#f5c518]/40">
                    Live Demo
                  </Badge>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  {[
                    { label: 'Aptitude & Interest', val: '24 Questions', icon: <Brain className="h-4 w-4 text-sky-300" /> },
                    { label: 'Pathway Routes', val: '5 Official Tracks', icon: <GraduationCap className="h-4 w-4 text-indigo-300" /> },
                    { label: 'AI Mentorship', val: 'Gemini Chatbot', icon: <Bot className="h-4 w-4 text-teal-300" /> },
                    { label: 'PDF Summary', val: 'Exportable Report', icon: <FileDown className="h-4 w-4 text-amber-300" /> },
                  ].map((tile) => (
                    <div key={tile.label} className="rounded-2xl border border-white/10 bg-navy-950/50 p-3.5">
                      <div className="mb-2">{tile.icon}</div>
                      <p className="text-sm font-bold text-white">{tile.val}</p>
                      <p className="text-[11px] text-slate-300">{tile.label}</p>
                    </div>
                  ))}
                </div>

                <div className="rounded-2xl border border-white/10 bg-navy-950/60 p-4 space-y-2.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-indigo-200">Pathway Mobility Example</span>
                    <span className="text-teal-300">NSQF / NCrF Aligned</span>
                  </div>
                  <div className="flex items-center justify-between text-[11px] text-slate-300 gap-1">
                    <span className="rounded-lg bg-white/10 px-2.5 py-1.5 font-medium">ITI (CTS)</span>
                    <ArrowRight className="h-3 w-3 shrink-0 text-slate-400" />
                    <span className="rounded-lg bg-white/10 px-2.5 py-1.5 font-medium">Diploma</span>
                    <ArrowRight className="h-3 w-3 shrink-0 text-slate-400" />
                    <span className="rounded-lg bg-[#f5c518]/20 border border-[#f5c518]/40 px-2.5 py-1.5 font-semibold text-[#fde047]">B.Tech / Career</span>
                  </div>
                  <p className="text-[11px] text-slate-400 leading-relaxed">
                    Different educational routes can lead to similar respected careers — hands-on vocational tracks keep upward mobility open.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Interactive Access Bar */}
      <section className="mx-auto -mt-7 max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-elevated sm:grid-cols-2 lg:grid-cols-4">
          {[
            { label: 'Take Aptitude Check', sub: '12 interactive questions', to: '/assessment/aptitude', icon: <Brain className="h-4 w-4" /> },
            { label: 'Take Interest Check', sub: 'Explore preferences', to: '/assessment/interest', icon: <Sparkles className="h-4 w-4" /> },
            { label: 'Compare ITI vs Degree', sub: 'Side-by-side matrix', to: '/comparison', icon: <GitCompare className="h-4 w-4" /> },
            { label: 'Parent Dashboard', sub: 'Consent-based view', to: '/parent-dashboard', icon: <Users className="h-4 w-4" /> },
          ].map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="group flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50/70 px-4 py-3 transition-all hover:border-brand-purple/40 hover:bg-indigo-50/40"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white text-brand-purple shadow-sm border border-slate-200/70">
                  {item.icon}
                </div>
                <div>
                  <p className="text-sm font-semibold text-navy-900">{item.label}</p>
                  <p className="text-xs text-slate-500">{item.sub}</p>
                </div>
              </div>
              <ArrowRight className="h-4 w-4 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:text-brand-purple" />
            </Link>
          ))}
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center mb-12">
          <Badge variant="purple" className="mb-3">Platform Capabilities</Badge>
          <h2 className="font-display text-3xl font-extrabold text-navy-900 sm:text-4xl">
            Everything students and parents need to explore with confidence
          </h2>
          <p className="mt-3 text-slate-600">
            Designed around transparency, Indian education realities, and beginner-friendly explanations — without overwhelming jargon.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f) => (
            <Card key={f.title} className="p-6 transition-all hover:-translate-y-0.5 hover:shadow-elevated">
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-navy-50 text-brand-purple">
                {f.icon}
              </div>
              <h3 className="font-display text-base font-bold text-navy-900">{f.title}</h3>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">{f.desc}</p>
            </Card>
          ))}
        </div>
      </section>

      {/* Vocational Pathways Showcase */}
      <section id="pathways" className="bg-white border-y border-slate-200/80 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between mb-10">
            <div>
              <Badge variant="teal" className="mb-3">Vocational & Academic Equivalence</Badge>
              <h2 className="font-display text-3xl font-extrabold text-navy-900 sm:text-4xl">
                Explore India’s recognized pathways
              </h2>
              <p className="mt-2 max-w-2xl text-slate-600">
                Reference information compiled from official bodies (NCVET, DGT, AICTE, MSDE, Skill India Digital Hub). Not AI-generated output.
              </p>
            </div>
            <Link to="/comparison">
              <Button variant="outline">
                Open Side-by-Side Comparison
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {OFFICIAL_PATHWAYS.map((pathway) => (
              <Card key={pathway.id} className="flex flex-col p-6">
                <div className="flex items-start justify-between gap-2 mb-3">
                  <Badge variant="navy">{pathway.pathwayType}</Badge>
                  <span className="text-xs font-semibold text-slate-500">{pathway.typicalDuration}</span>
                </div>
                <h3 className="font-display text-base font-bold text-navy-900">{pathway.title}</h3>
                <p className="mt-1 text-xs font-medium text-brand-purple">{pathway.governingBody}</p>
                <p className="mt-3 text-sm text-slate-600 leading-relaxed flex-1">{pathway.bestFor}</p>
                <div className="mt-4 pt-4 border-t border-slate-100 flex items-center justify-between">
                  <Link
                    to={`/careers/${pathway.id}`}
                    className="text-xs font-semibold text-navy-900 hover:text-brand-purple inline-flex items-center gap-1"
                  >
                    View Pathway Details
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                  <a
                    href={pathway.officialPortalUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="text-xs text-slate-500 hover:text-navy-900 inline-flex items-center gap-1"
                  >
                    Official Site <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center mb-12">
          <Badge variant="blue" className="mb-3">Simple 4-Step Flow</Badge>
          <h2 className="font-display text-3xl font-extrabold text-navy-900 sm:text-4xl">
            From confusion to a family-ready plan
          </h2>
        </div>
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((s) => (
            <div key={s.num} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-soft">
              <span className="font-display text-3xl font-extrabold text-gradient-brand">{s.num}</span>
              <h3 className="mt-3 font-display text-base font-bold text-navy-900">{s.title}</h3>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Official Portals Trust Strip */}
      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <Card className="p-8 bg-navy-900 text-white border-0 overflow-hidden">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-lg space-y-2">
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal-300">
                <ShieldCheck className="h-4 w-4" />
                Verified Government Ecosystem References
              </div>
              <h3 className="font-display text-2xl font-bold">
                Always verify admissions, fees, and eligibility on official portals
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                AI Career Compass never invents fake scheme names or guarantees jobs. We point students and parents directly to India’s official vocational and education portals.
              </p>
            </div>
            <div className="grid gap-2.5 sm:grid-cols-2 lg:w-[500px]">
              {OFFICIAL_RESOURCES.map((res) => (
                <a
                  key={res.name}
                  href={res.url}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-left transition hover:bg-white/10"
                >
                  <div>
                    <p className="text-sm font-bold text-white">{res.name}</p>
                    <p className="text-[11px] text-slate-300 line-clamp-1">{res.full}</p>
                  </div>
                  <ExternalLink className="h-3.5 w-3.5 shrink-0 text-slate-300" />
                </a>
              ))}
            </div>
          </div>
        </Card>
      </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white py-10">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
          <div>
            <BrandLogo />
            <p className="mt-2 max-w-md text-xs text-slate-500">
              AI-Enabled Career Counselling and Family Decision-Support Platform for Vocational Education.
            </p>
          </div>
          <div className="flex flex-wrap gap-5 text-xs font-medium text-slate-600">
            <Link to="/dashboard" className="hover:text-navy-900">Dashboard</Link>
            <Link to="/assessment/aptitude" className="hover:text-navy-900">Assessments</Link>
            <Link to="/recommendations" className="hover:text-navy-900">Recommendations</Link>
            <Link to="/parent-dashboard" className="hover:text-navy-900">Parent Portal</Link>
            <Link to="/admin" className="hover:text-navy-900">Admin</Link>
            <Link to="/settings" className="hover:text-navy-900">Settings</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
