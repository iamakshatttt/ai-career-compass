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
import { SoundToggle } from '@/components/common/SoundToggle';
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
    <div className="min-h-screen bg-transparent text-[#f5f5f7]">
      {/* Top Navbar */}
      <header className="sticky top-0 z-40 border-b border-white/[0.08] bg-[#04050b]/60 backdrop-blur-xl">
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
            <SoundToggle />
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
      <section className="relative overflow-hidden bg-navy-mesh text-white border-b border-white/[0.07]">
        {/* Subtle Minimal Grid & Soft Bottom Fade over Live Galaxy Canvas */}
        <div className="pointer-events-none absolute inset-0 bg-minimal-grid opacity-45" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent to-[#04050c]/40" />

        <div className="relative z-10 mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6 space-y-6 animate-fade-up">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/[0.12] bg-white/[0.04] px-3.5 py-1.5 text-xs font-medium text-[#d4d4d8] backdrop-blur-md">
                <span className="h-1.5 w-1.5 rounded-full bg-[#818cf8] shadow-[0_0_8px_#818cf8]" />
                AI Career Counselling & Family Decision Support
              </div>
              <h1 className="font-display text-4xl font-bold leading-[1.08] tracking-[-0.03em] sm:text-5xl lg:text-[58px] text-[#f5f5f7]">
                Clarity for every{' '}
                <span className="bg-gradient-to-r from-white via-[#c7d2fe] to-[#818cf8] bg-clip-text text-transparent">
                  student & family
                </span>{' '}
                decision.
              </h1>
              <p className="max-w-xl text-base text-[#a1a1aa] leading-relaxed sm:text-[17px]">
                AI Career Compass helps Indian students compare academic and vocational pathways — B.Tech, Polytechnic Diplomas, ITI, NAPS apprenticeships, and NSQF skill certifications — powered by live Google Gemini AI and consent-based parent sharing.
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link to={user ? '/dashboard' : '/register'}>
                  <Button variant="brand" size="lg" className="px-7">
                    {user ? 'Go to Dashboard' : 'Start Free Exploration'}
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
                <Link to="/comparison">
                  <Button variant="outline" size="lg">
                    <GitCompare className="h-4 w-4" />
                    Compare Pathways
                  </Button>
                </Link>
              </div>
              <div className="flex flex-wrap gap-x-6 gap-y-2 pt-3 text-xs text-[#8b8b96]">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#34d399]" /> Live Google Gemini AI
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#34d399]" /> Privacy-First Consent
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#34d399]" /> Zero Fake Guarantees
                </span>
              </div>
            </div>

            {/* Hero Right: Abstract Geometric 3D-Style AI Compass / Neural Constellation + Floating Glass Cards */}
            <div className="lg:col-span-6 relative flex items-center justify-center min-h-[380px] sm:min-h-[430px]">
              {/* Orbital Neural AI Compass SVG Backdrop — wider frame so rings & nodes shine around the glass card */}
              <svg
                viewBox="0 0 640 500"
                className="pointer-events-none absolute -inset-x-10 -inset-y-8 h-[calc(100%+4rem)] w-[calc(100%+5rem)]"
                fill="none"
                aria-hidden="true"
              >
                <defs>
                  <radialGradient id="coreGlow" cx="50%" cy="50%" r="46%">
                    <stop offset="0%" stopColor="#6366f1" stopOpacity="0.46" />
                    <stop offset="48%" stopColor="#818cf8" stopOpacity="0.16" />
                    <stop offset="100%" stopColor="#050507" stopOpacity="0" />
                  </radialGradient>
                  <linearGradient id="ringStroke" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="rgba(255,255,255,0.52)" />
                    <stop offset="50%" stopColor="rgba(129,140,248,0.48)" />
                    <stop offset="100%" stopColor="rgba(56,189,248,0.18)" />
                  </linearGradient>
                  <linearGradient id="prismGrad" x1="20%" y1="0%" x2="80%" y2="100%">
                    <stop offset="0%" stopColor="#f5f5f7" stopOpacity="0.95" />
                    <stop offset="50%" stopColor="#a5b4fc" stopOpacity="0.72" />
                    <stop offset="100%" stopColor="#4f46e5" stopOpacity="0.45" />
                  </linearGradient>
                </defs>

                <circle cx="320" cy="250" r="245" fill="url(#coreGlow)" />

                {/* 3D Tilted Orbital Rings extending cleanly around card edges */}
                <ellipse cx="320" cy="250" rx="285" ry="118" transform="rotate(-17 320 250)" stroke="url(#ringStroke)" strokeWidth="1.25" />
                <ellipse cx="320" cy="250" rx="242" ry="168" transform="rotate(21 320 250)" stroke="url(#ringStroke)" strokeWidth="1.15" opacity="0.82" />
                <circle cx="320" cy="250" r="228" stroke="rgba(255,255,255,0.14)" strokeWidth="1" strokeDasharray="3 7" />

                {/* Neural Constellation Lines */}
                <g stroke="rgba(165,180,252,0.42)" strokeWidth="1">
                  <line x1="68" y1="158" x2="210" y2="52" />
                  <line x1="572" y1="138" x2="430" y2="48" />
                  <line x1="582" y1="336" x2="452" y2="452" />
                  <line x1="64" y1="348" x2="195" y2="450" />
                  <line x1="68" y1="158" x2="140" y2="232" />
                  <line x1="572" y1="138" x2="500" y2="218" />
                </g>

                {/* Glowing Constellation Nodes orbiting outside card */}
                <g className="animate-pulse-soft">
                  <circle cx="68" cy="158" r="10" fill="rgba(199,210,254,0.18)" />
                  <circle cx="68" cy="158" r="4.5" fill="#e0e7ff" />
                  <circle cx="572" cy="138" r="11" fill="rgba(56,189,248,0.2)" />
                  <circle cx="572" cy="138" r="5" fill="#38bdf8" />
                  <circle cx="582" cy="336" r="10" fill="rgba(129,140,248,0.2)" />
                  <circle cx="582" cy="336" r="4.5" fill="#818cf8" />
                  <circle cx="64" cy="348" r="10" fill="rgba(52,211,153,0.2)" />
                  <circle cx="64" cy="348" r="4.5" fill="#34d399" />
                  <circle cx="210" cy="52" r="3.5" fill="#f5f5f7" />
                  <circle cx="430" cy="48" r="3.5" fill="#c7d2fe" />
                  <circle cx="452" cy="452" r="3.5" fill="#38bdf8" />
                  <circle cx="195" cy="450" r="3.5" fill="#c7d2fe" />
                </g>
              </svg>

              {/* Floating Frosted Glass Workspace Cards */}
              <div className="relative z-10 w-full max-w-md space-y-3">
                {/* Main Floating Card */}
                <div className="glass-panel rounded-3xl p-5 space-y-4 animate-float-slow">
                  <div className="flex items-center justify-between border-b border-white/[0.08] pb-3.5">
                    <div className="flex items-center gap-2.5">
                      <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/[0.14] bg-white/[0.06] text-[#c7d2fe]">
                        <Compass className="h-4.5 w-4.5" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-[#f5f5f7]">Career Compass OS</p>
                        <p className="text-[11px] text-[#8b8b96]">Student & Family Workspace</p>
                      </div>
                    </div>
                    <Badge variant="purple">Live AI</Badge>
                  </div>

                  <div className="grid grid-cols-2 gap-2.5">
                    {[
                      { label: 'Self-Check', val: '24 Questions', icon: <Brain className="h-4 w-4 text-[#38bdf8]" /> },
                      { label: 'Official Tracks', val: '5 Pathways', icon: <GraduationCap className="h-4 w-4 text-[#a5b4fc]" /> },
                      { label: 'AI Mentor', val: 'Gemini Chat', icon: <Bot className="h-4 w-4 text-[#34d399]" /> },
                      { label: 'Summary', val: 'PDF Export', icon: <FileDown className="h-4 w-4 text-[#fbbf24]" /> },
                    ].map((tile) => (
                      <div
                        key={tile.label}
                        className="rounded-2xl border border-white/[0.07] bg-white/[0.03] p-3.5 transition-colors hover:border-white/[0.15]"
                      >
                        <div className="mb-2">{tile.icon}</div>
                        <p className="text-[13px] font-semibold text-[#f5f5f7]">{tile.val}</p>
                        <p className="text-[11px] text-[#8b8b96]">{tile.label}</p>
                      </div>
                    ))}
                  </div>

                  <div className="rounded-2xl border border-white/[0.07] bg-black/35 p-3.5 space-y-2.5">
                    <div className="flex items-center justify-between text-[11px]">
                      <span className="font-medium text-[#d4d4d8]">Pathway Mobility</span>
                      <span className="text-[#6ee7b7] font-medium">NSQF / NCrF</span>
                    </div>
                    <div className="flex items-center justify-between text-[11px] gap-1.5">
                      <span className="rounded-lg border border-white/[0.08] bg-white/[0.05] px-2.5 py-1.5 text-[#d4d4d8]">ITI (CTS)</span>
                      <ArrowRight className="h-3 w-3 shrink-0 text-[#71717a]" />
                      <span className="rounded-lg border border-white/[0.08] bg-white/[0.05] px-2.5 py-1.5 text-[#d4d4d8]">Diploma</span>
                      <ArrowRight className="h-3 w-3 shrink-0 text-[#71717a]" />
                      <span className="rounded-lg border border-[#818cf8]/40 bg-[#6366f1]/20 px-2.5 py-1.5 font-semibold text-[#e0e7ff]">Degree / Career</span>
                    </div>
                  </div>
                </div>

                {/* Subtle Floating Pill Row */}
                <div className="flex items-center justify-between gap-2 px-1">
                  <div className="glass-panel rounded-2xl px-3.5 py-2 flex items-center gap-2 text-[11px] text-[#d4d4d8]">
                    <ShieldCheck className="h-3.5 w-3.5 text-[#34d399]" />
                    <span>Consent-based parent view</span>
                  </div>
                  <div className="glass-panel rounded-2xl px-3.5 py-2 flex items-center gap-2 text-[11px] text-[#c7d2fe]">
                    <Sparkles className="h-3.5 w-3.5 text-[#818cf8]" />
                    <span>Gemini 3.5 Flash</span>
                  </div>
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
                  <span className="text-xs font-medium text-slate-500 text-right shrink-0">
                    {pathway.typicalDuration.replace(/\s*\([^)]*\)/, '')}
                  </span>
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
