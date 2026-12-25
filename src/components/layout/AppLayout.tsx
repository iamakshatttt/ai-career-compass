import React, { useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import {
  BarChart3,
  Bot,
  Brain,
  Compass,
  FileDown,
  GitCompare,
  Heart,
  LayoutDashboard,
  LogIn,
  LogOut,
  Map,
  Menu,
  Settings,
  ShieldCheck,
  Sparkles,
  User,
  Users,
  X,
} from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { BrandLogo } from '@/components/common/BrandLogo';
import { BackendStatusBanner } from '@/components/common/BackendStatusBanner';
import { SoundToggle } from '@/components/common/SoundToggle';
import { cn, initials } from '@/lib/utils';

interface NavSection {
  title: string;
  items: Array<{ label: string; to: string; icon: React.ReactNode }>;
}

const NAV_SECTIONS: NavSection[] = [
  {
    title: 'Overview',
    items: [
      { label: 'Dashboard', to: '/dashboard', icon: <LayoutDashboard className="h-4 w-4" /> },
      { label: 'Student Profile', to: '/profile', icon: <User className="h-4 w-4" /> },
    ],
  },
  {
    title: 'Assessments',
    items: [
      { label: 'Aptitude Check', to: '/assessment/aptitude', icon: <Brain className="h-4 w-4" /> },
      { label: 'Interest Check', to: '/assessment/interest', icon: <Heart className="h-4 w-4" /> },
    ],
  },
  {
    title: 'AI Career Guidance',
    items: [
      { label: 'Recommendations', to: '/recommendations', icon: <Sparkles className="h-4 w-4" /> },
      { label: 'Skill Gap Analysis', to: '/skill-gap', icon: <BarChart3 className="h-4 w-4" /> },
      { label: 'Learning Roadmap', to: '/roadmap', icon: <Map className="h-4 w-4" /> },
      { label: 'AI Career Chatbot', to: '/chat', icon: <Bot className="h-4 w-4" /> },
      { label: 'Download Report', to: '/report', icon: <FileDown className="h-4 w-4" /> },
    ],
  },
  {
    title: 'Family & Vocational',
    items: [
      { label: 'Parent Dashboard', to: '/parent-dashboard', icon: <Users className="h-4 w-4" /> },
      { label: 'Compare Pathways', to: '/comparison', icon: <GitCompare className="h-4 w-4" /> },
    ],
  },
  {
    title: 'System',
    items: [
      { label: 'Admin Dashboard', to: '/admin', icon: <ShieldCheck className="h-4 w-4" /> },
      { label: 'Settings & Setup', to: '/settings', icon: <Settings className="h-4 w-4" /> },
    ],
  },
];

export function AppLayout({ children }: { children: React.ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { user, profile, signOut } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = async () => {
    await signOut();
    navigate('/');
  };

  const sidebarContent = (
    <div className="flex h-full flex-col bg-[#06070d]/82 backdrop-blur-xl border-r border-white/[0.08] text-[#d4d4d8]">
      <div className="flex h-16 items-center justify-between border-b border-white/[0.07] px-5">
        <Link to="/" onClick={() => setSidebarOpen(false)}>
          <BrandLogo dark />
        </Link>
        <button
          type="button"
          onClick={() => setSidebarOpen(false)}
          className="rounded-lg p-1.5 text-[#a1a1aa] hover:bg-white/[0.06] hover:text-white lg:hidden"
          aria-label="Close navigation menu"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <nav className="min-h-0 flex-1 overflow-y-auto px-3 py-3 space-y-3.5">
        {NAV_SECTIONS.map((section) => (
          <div key={section.title}>
            <div className="px-3 pb-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#71717a]">
              {section.title}
            </div>
            <div className="space-y-0.5">
              {section.items.map((item) => {
                const isActive =
                  location.pathname === item.to ||
                  (item.to === '/recommendations' && location.pathname.startsWith('/careers/'));
                return (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    onClick={() => setSidebarOpen(false)}
                    className={cn(
                      'flex items-center gap-2.5 rounded-xl px-3 py-1.5 text-[13px] font-medium transition-all',
                      isActive
                        ? 'bg-gradient-to-r from-[#6366f1]/25 to-[#818cf8]/10 text-white border border-[#818cf8]/30 shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]'
                        : 'text-[#a1a1aa] hover:bg-white/[0.05] hover:text-[#f5f5f7] border border-transparent'
                    )}
                  >
                    <span className={isActive ? 'text-[#a5b4fc]' : ''}>{item.icon}</span>
                    <span>{item.label}</span>
                  </NavLink>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      <div className="border-t border-white/[0.07] bg-[#060608] p-3 space-y-2">
        {user ? (
          <>
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#6366f1]/20 text-xs font-semibold text-[#c7d2fe] border border-[#818cf8]/30">
                {initials(profile?.full_name || user.email)}
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-xs font-semibold text-[#f5f5f7]">
                  {profile?.full_name || 'Student'}
                </p>
                <p className="truncate text-[11px] text-[#71717a] capitalize">{profile?.role || 'student'} account</p>
              </div>
            </div>
            <button
              type="button"
              onClick={handleLogout}
              className="flex w-full items-center justify-center gap-2 rounded-xl border border-white/[0.1] bg-white/[0.03] px-3 py-1.5 text-xs font-medium text-[#d4d4d8] hover:bg-white/[0.07] hover:text-white"
            >
              <LogOut className="h-3.5 w-3.5" />
              Sign Out
            </button>
          </>
        ) : (
          <div className="space-y-1.5">
            <Link
              to="/login"
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#f5f5f7] px-3 py-1.5 text-xs font-semibold text-[#050507] hover:bg-white"
            >
              <LogIn className="h-3.5 w-3.5" />
              Sign In
            </Link>
            <Link
              to="/register"
              className="flex w-full items-center justify-center gap-2 rounded-xl border border-white/[0.12] bg-white/[0.03] px-3 py-1.5 text-xs font-medium text-[#d4d4d8] hover:bg-white/[0.07] hover:text-white"
            >
              Create Account
            </Link>
          </div>
        )}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-transparent flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:fixed lg:inset-y-0 lg:flex lg:w-64 lg:flex-col no-print">
        {sidebarContent}
      </aside>

      {/* Mobile Drawer */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden no-print">
          <div
            className="fixed inset-0 bg-navy-950/60 backdrop-blur-sm"
            onClick={() => setSidebarOpen(false)}
          />
          <aside className="relative z-10 flex w-72 max-w-[85vw] flex-col shadow-2xl">
            {sidebarContent}
          </aside>
        </div>
      )}

      {/* Main Content */}
      <div className="flex flex-1 flex-col lg:pl-64 min-w-0">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-white/[0.08] bg-[#05060c]/65 px-4 backdrop-blur-xl sm:px-6 lg:px-8 no-print">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="rounded-xl border border-slate-200 p-2 text-navy-900 hover:bg-slate-100 lg:hidden"
              aria-label="Open navigation menu"
            >
              <Menu className="h-5 w-5" />
            </button>
            <Link to="/" className="lg:hidden">
              <BrandLogo compact />
            </Link>
            <div className="hidden sm:flex items-center gap-2 text-xs text-slate-500">
              <Compass className="h-3.5 w-3.5 text-brand-purple" />
              <span>AI-Enabled Career & Vocational Decision Support</span>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <SoundToggle />
            <Link
              to="/chat"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-xl bg-navy-50 px-3 py-1.5 text-xs font-semibold text-navy-900 hover:bg-navy-100 border border-navy-100"
            >
              <Bot className="h-3.5 w-3.5 text-brand-purple" />
              Ask AI
            </Link>
          </div>
        </header>

        <main className="flex-1 px-4 py-6 sm:px-6 lg:px-8 max-w-7xl w-full mx-auto animate-fade-in">
          <BackendStatusBanner />
          {children}
        </main>

        <footer className="border-t border-white/[0.08] bg-[#04050b]/60 backdrop-blur-md px-4 py-4 text-center text-xs text-[#71717a] sm:px-6 lg:px-8 no-print">
          AI Career Compass • Recommendations are exploratory guidance for student-family discussion, not final decisions or guaranteed outcomes.
        </footer>
      </div>
    </div>
  );
}
