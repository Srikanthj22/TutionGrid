import { useState, useEffect } from 'react';
import { NavLink, Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, LogOut, UserCircle2, ArrowUpRight, Shield } from 'lucide-react';
import { LearnGridLogo } from '../ui/LearnGridLogo';
import { useAuth } from '../../context/AuthContext';

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { user, isAuthenticated, logout } = useAuth();
  const { pathname } = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const isAdmin = user?.role === 'ADMIN';
  const isTutor = user?.role === 'TUTOR';

  const navLinks = [
    { label: 'Home', to: '/' },
    { label: 'Find Tuitions', to: '/tuitions' },
    ...(isTutor
      ? [
          { label: 'My Applications', to: '/my-applications' },
          { label: 'My Profile', to: '/my-profile' },
        ]
      : []),
    { label: 'About', to: '/about' },
    { label: 'Contact', to: '/contact' },
  ];

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full border-b transition-colors duration-200 ${
        scrolled
          ? 'bg-[#0A0B0A]/96 backdrop-blur-md border-white/12'
          : 'bg-[#0A0B0A] border-white/10'
      }`}
    >
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-5 sm:px-8">
        <Link to="/" className="shrink-0 focus-visible:outline-offset-4" aria-label="Home">
          <LearnGridLogo theme="dark" />
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main navigation">
          {navLinks.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `rounded-md px-3.5 py-2 text-[13.5px] font-medium transition-colors ${
                  isActive
                    ? 'text-[#A3F730]'
                    : 'text-white/80 hover:text-white hover:bg-white/6'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          {isAuthenticated ? (
            <div className="flex items-center gap-2.5">
              {isAdmin ? (
                <Link
                  to="/admin"
                  className="inline-flex items-center gap-2 rounded-full border border-[#A3F730]/45 bg-[#A3F730]/12 px-3.5 py-1.5 text-[13px] font-semibold text-[#A3F730] hover:bg-[#A3F730] hover:text-[#0B0D0A] transition-colors"
                >
                  <Shield className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Admin Panel</span>
                </Link>
              ) : (
                <Link
                  to="/my-profile"
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/6 px-3.5 py-1.5 text-[13px] font-medium text-white hover:border-[#A3F730]/60 transition-colors"
                >
                  <UserCircle2 className="h-4 w-4 text-[#A3F730]" aria-hidden="true" />
                  <span className="max-w-[140px] truncate">
                    {(user?.name || 'Tutor').split(' ')[0]}
                  </span>
                </Link>
              )}
              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex items-center gap-1.5 rounded-md px-2.5 py-2 text-[13px] font-medium text-white/70 hover:text-white hover:bg-white/8 transition-colors cursor-pointer"
                aria-label="Log out"
              >
                <LogOut className="h-4 w-4" aria-hidden="true" />
                <span>Log out</span>
              </button>
            </div>
          ) : (
            <>
              <Link
                to="/login"
                className="rounded-md px-3.5 py-2 text-[13.5px] font-medium text-white/85 hover:text-white transition-colors"
              >
                Login
              </Link>
              <Link
                to="/register"
                className="group inline-flex items-center gap-2.5 rounded-full border border-white/18 bg-white/6 py-1.5 pl-4 pr-1.5 text-[13.5px] font-medium text-white transition-all hover:border-[#A3F730]/60 hover:bg-white/10"
              >
                <span>Join as Tutor</span>
                <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#A3F730] text-[#0B0D0A] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  <ArrowUpRight className="h-3.5 w-3.5 stroke-[2.5]" aria-hidden="true" />
                </span>
              </Link>
            </>
          )}
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-white/15 text-white hover:bg-white/10 lg:hidden cursor-pointer"
          aria-expanded={menuOpen}
          aria-label="Toggle navigation menu"
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {menuOpen && (
        <div className="border-t border-white/10 bg-[#0E100E] px-5 pb-6 pt-4 lg:hidden">
          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            {navLinks.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `rounded-md px-3.5 py-2.5 text-[15px] font-medium ${
                    isActive
                      ? 'bg-[#A3F730]/12 text-[#A3F730]'
                      : 'text-white/85 hover:bg-white/6 hover:text-white'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="mt-4 flex flex-col gap-2.5 border-t border-white/10 pt-4">
            {isAuthenticated ? (
              <>
                {isAdmin && (
                  <Link
                    to="/admin"
                    className="flex h-11 items-center justify-center gap-2 rounded-md bg-[#A3F730] text-sm font-semibold text-[#0B0D0A]"
                  >
                    <Shield className="h-4 w-4" />
                    Admin Panel
                  </Link>
                )}
                <button
                  type="button"
                  onClick={handleLogout}
                  className="flex h-11 items-center justify-center gap-2 rounded-md border border-white/20 text-sm font-medium text-white hover:bg-white/10 cursor-pointer"
                >
                  <LogOut className="h-4 w-4" />
                  Log out
                </button>
              </>
            ) : (
              <div className="grid grid-cols-2 gap-2.5">
                <Link
                  to="/login"
                  className="flex h-11 items-center justify-center rounded-md border border-white/25 text-sm font-medium text-white hover:bg-white/10"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="flex h-11 items-center justify-center rounded-md bg-[#A3F730] text-sm font-semibold text-[#0B0D0A] hover:bg-[#B4FF4D]"
                >
                  Join as Tutor
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
