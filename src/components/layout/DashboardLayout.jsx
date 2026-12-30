import { useState, useEffect } from 'react';
import { NavLink, Link, useLocation, useNavigate } from 'react-router-dom';
import {
  LayoutGrid,
  PlusSquare,
  BookOpenCheck,
  Users,
  Briefcase,
  FileCheck2,
  UserCircle2,
  Bell,
  Sun,
  Moon,
  ArrowLeft,
  Menu,
  X,
  LogOut,
} from 'lucide-react';
import { LearnGridLogo } from '../ui/LearnGridLogo';
import { useAuth } from '../../context/AuthContext';

const ADMIN_NAV = [
  { label: 'Dashboard', to: '/admin', icon: LayoutGrid, end: true },
  { label: 'Create Tuition', to: '/admin/create-tuition', icon: PlusSquare },
  { label: 'Manage Tuitions', to: '/admin/tuitions', icon: BookOpenCheck },
  { label: 'Applications', to: '/admin/applications', icon: FileCheck2 },
  { label: 'Manage Tutors', to: '/admin/tutors', icon: Users },
];

export function DashboardLayout({ title = 'Dashboard', children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  useEffect(() => {
    setSidebarOpen(false);
  }, [pathname]);

  const navItems = ADMIN_NAV;
  const outerBg = darkMode ? 'bg-[#0F1522] text-[#E6ECF8]' : 'bg-[#F5F7FC] text-[#1E293B]';
  const railBg = darkMode ? 'bg-[#172033] border-white/8' : 'bg-[#DFE6FA] border-[#D2DCF6]';
  const topBarBorder = darkMode ? 'border-white/8' : 'border-[#E6EBF5]';

  const handleLogout = () => {
    logout();
    navigate('/login', { replace: true });
  };

  const SidebarContent = (
    <div className="flex h-full flex-col justify-between">
      <div>
        <div className="px-6 pt-7 pb-8">
          <Link to="/" className="inline-flex items-center" aria-label="Home">
            <LearnGridLogo theme={darkMode ? 'dark' : 'light'} size="md" />
          </Link>
          <span
            className={`mt-2 block text-[11px] font-semibold uppercase tracking-[0.14em] ${
              darkMode ? 'text-[#93A8D6]' : 'text-[#5C70A1]'
            }`}
          >
            Admin Panel
          </span>
        </div>

        <nav className="flex flex-col gap-1.5 pl-3 pr-0" aria-label="Admin dashboard navigation">
          {navItems.map(({ label, to, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                `group relative flex items-center gap-3.5 rounded-l-2xl px-4 py-3 text-[14.5px] font-medium transition-all ${
                  isActive
                    ? darkMode
                      ? 'bg-[#0F1522] text-white shadow-sm'
                      : 'bg-[#F5F7FC] text-[#1E293B] shadow-[-4px_4px_12px_-8px_rgba(30,41,59,0.12)]'
                    : darkMode
                      ? 'text-[#A6B4CF] hover:bg-white/6 hover:text-white mr-3 rounded-r-2xl'
                      : 'text-[#5E6D8C] hover:bg-[#D2DCF6]/65 hover:text-[#1E293B] mr-3 rounded-r-2xl'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <Icon
                    className={`h-[19px] w-[19px] shrink-0 transition-colors ${
                      isActive
                        ? darkMode
                          ? 'text-[#8FA8F0]'
                          : 'text-[#4C649B]'
                        : darkMode
                          ? 'text-[#8396B8]'
                          : 'text-[#7382A1]'
                    }`}
                    aria-hidden="true"
                  />
                  <span>{label}</span>
                </>
              )}
            </NavLink>
          ))}
        </nav>
      </div>

      <div className={`space-y-1.5 border-t px-4 py-5 ${darkMode ? 'border-white/8' : 'border-[#CFD9F3]'}`}>
        <Link
          to="/"
          className={`flex items-center gap-2.5 rounded-xl px-3 py-2 text-[13px] font-medium transition-colors ${
            darkMode
              ? 'text-[#A6B4CF] hover:bg-white/8 hover:text-white'
              : 'text-[#4E5E7E] hover:bg-[#CFD9F3]/70 hover:text-[#1E293B]'
          }`}
        >
          <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Back to Website</span>
        </Link>
        <button
          type="button"
          onClick={handleLogout}
          className={`flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-[13px] font-medium transition-colors cursor-pointer ${
            darkMode
              ? 'text-[#F1A3A8] hover:bg-white/8'
              : 'text-[#8F353B] hover:bg-[#F8DFE1]/75'
          }`}
        >
          <LogOut className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Log out</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className={`flex min-h-screen w-full transition-colors duration-200 ${outerBg}`}>
      <aside className={`hidden w-[240px] shrink-0 border-r lg:block ${railBg}`}>
        <div className="sticky top-0 h-screen">{SidebarContent}</div>
      </aside>

      {sidebarOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-[#0F172A]/40 backdrop-blur-[2px]"
            onClick={() => setSidebarOpen(false)}
            aria-hidden="true"
          />
          <aside className={`relative z-10 h-full w-[256px] border-r shadow-xl ${railBg}`}>
            <button
              type="button"
              onClick={() => setSidebarOpen(false)}
              aria-label="Close sidebar"
              className={`absolute right-3 top-4 inline-flex h-8 w-8 items-center justify-center rounded-lg cursor-pointer ${
                darkMode ? 'text-white/75 hover:bg-white/10' : 'text-[#4E5E7E] hover:bg-white/60'
              }`}
            >
              <X className="h-4 w-4" />
            </button>
            {SidebarContent}
          </aside>
        </div>
      )}

      <div className="flex min-w-0 flex-1 flex-col">
        <header className={`flex h-[72px] items-center justify-between border-b px-5 sm:px-8 ${topBarBorder}`}>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open sidebar menu"
              className={`inline-flex h-9 w-9 items-center justify-center rounded-xl border lg:hidden cursor-pointer ${
                darkMode
                  ? 'border-white/12 bg-white/6 text-white'
                  : 'border-[#DCE3F2] bg-white text-[#334155]'
              }`}
            >
              <Menu className="h-4 w-4" />
            </button>
            <h1
              className={`font-display text-[22px] font-bold tracking-[-0.02em] leading-none sm:text-[26px] ${
                darkMode ? 'text-white' : 'text-[#3F4A5C]'
              }`}
            >
              {title}
            </h1>
          </div>

          <div className="flex items-center gap-3">
            {user?.email && (
              <span
                className={`hidden rounded-full px-3 py-1 text-[12px] font-medium sm:inline-flex ${
                  darkMode ? 'bg-[#26334D] text-[#A8BCEC]' : 'bg-[#E6ECFB] text-[#4B6196]'
                }`}
              >
                {user.name || user.email}
              </span>
            )}

            <button
              type="button"
              aria-label="Notifications"
              className={`inline-flex h-9 w-9 items-center justify-center rounded-full transition-colors cursor-pointer ${
                darkMode ? 'text-[#A6B4CF] hover:bg-white/8' : 'text-[#475569] hover:bg-[#E7ECF7]'
              }`}
            >
              <Bell className="h-[18px] w-[18px]" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => setDarkMode((v) => !v)}
              aria-label={darkMode ? 'Switch to light theme' : 'Switch to dark theme'}
              className={`relative flex h-8 w-14 items-center rounded-full p-1 transition-colors cursor-pointer ${
                darkMode ? 'bg-[#28354E]' : 'bg-[#E4E9F4]'
              }`}
            >
              <span
                className={`inline-flex h-6 w-6 items-center justify-center rounded-full shadow-sm transition-transform duration-200 ${
                  darkMode
                    ? 'translate-x-6 bg-[#8FA8F0] text-[#0F1522]'
                    : 'translate-x-0 bg-[#525E75] text-white'
                }`}
              >
                {darkMode ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
              </span>
            </button>
          </div>
        </header>

        <main className="mx-auto w-full max-w-[1440px] flex-1 px-5 py-6 sm:px-8 sm:py-7">
          {typeof children === 'function' ? children({ darkMode }) : children}
        </main>
      </div>
    </div>
  );
}
