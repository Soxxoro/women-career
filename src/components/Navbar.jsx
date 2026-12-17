import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Sun, Moon, Menu, X, LogOut, UserCheck } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';

export function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const { currentAccount, logout } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const navLinks = [
    { label: 'Home', to: '/' },
    { label: 'Communities', to: '/communities' },
    { label: 'Mentorship', to: '/mentorship' },
    ...(currentAccount?.role === 'member'
      ? [{ label: 'Member Portal', to: '/member' }]
      : []),
    ...(currentAccount?.role === 'manager'
      ? [{ label: 'Manager Portal', to: '/manager' }]
      : []),
    ...(currentAccount?.role === 'partner'
      ? [{ label: 'Partner Portal', to: '/partner' }]
      : []),
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-[#DCE5F0] dark:border-slate-700/40 bg-[#F8FAFD]/95 dark:bg-[#141A24]/95 backdrop-blur-md">
      <div className="wc-container h-20 flex items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-full bg-[#536FA6] text-white flex items-center justify-center font-page-landing text-xl font-bold tracking-wider border border-[#B58C4C]">
            W
          </div>
          <div>
            <span className="font-page-landing text-2xl font-bold tracking-wide text-[#202B3C] dark:text-white block leading-none">
              WOMEN CAREER
            </span>
            <span className="text-[11px] uppercase tracking-[0.18em] text-[#536FA6] dark:text-[#719BC5] font-semibold">
              Lifelong Career Identity
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-7">
          {navLinks.map((link) => {
            const active = location.pathname === link.to;
            return (
              <Link
                key={link.to}
                to={link.to}
                className={`relative py-1.5 text-[15px] font-semibold transition-colors ${
                  active
                    ? 'text-[#536FA6] dark:text-[#719BC5]'
                    : 'text-[#39485C] dark:text-slate-300 hover:text-[#202B3C] dark:hover:text-white'
                }`}
              >
                {link.label}
                {active && (
                  <motion.span
                    layoutId="nav-underline"
                    className="absolute left-0 right-0 -bottom-0.5 h-0.5 bg-[#536FA6] dark:bg-[#719BC5] rounded-full"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Right Controls */}
        <div className="hidden lg:flex items-center gap-3">
          <button
            onClick={toggleTheme}
            className="p-2.5 rounded-full border border-[#DCE5F0] dark:border-slate-700 bg-white dark:bg-[#1D2533] hover:bg-[#E8F1FA] transition-colors"
            aria-label="Toggle dark mode"
            title="Toggle theme (Dark-mode wipe)"
          >
            {theme === 'dark' ? (
              <Sun className="w-4 h-4 text-[#B58C4C]" />
            ) : (
              <Moon className="w-4 h-4 text-[#202B3C]" />
            )}
          </button>

          {currentAccount ? (
            <div className="flex items-center gap-2.5 pl-2">
              <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E8F1FA] dark:bg-[#263142] text-sm font-semibold text-[#202B3C] dark:text-white">
                <UserCheck className="w-4 h-4 text-[#536FA6]" />
                <span>{currentAccount.label.split(' (')[0]}</span>
              </div>
              <button
                onClick={handleLogout}
                className="flex items-center gap-1.5 px-4 py-1.5 rounded-full border border-[#DCE5F0] bg-white dark:bg-[#1D2533] text-sm font-semibold text-[#202B3C] dark:text-white hover:bg-[#536FA6] hover:text-white transition-colors"
              >
                <LogOut className="w-4 h-4" />
                Switch Role
              </button>
            </div>
          ) : (
            <Link
              to="/login"
              className="px-5 py-2.5 rounded-full bg-[#536FA6] text-white text-[15px] font-semibold hover:bg-[#3f588a] transition-colors shadow-sm"
            >
              Demo Portal Login
            </Link>
          )}
        </div>

        {/* Mobile Menu Button */}
        <div className="flex lg:hidden items-center gap-2">
          <button
            onClick={toggleTheme}
            className="p-2 rounded-full border border-[#55263D]/15"
            aria-label="Toggle dark mode"
          >
            {theme === 'dark' ? <Sun className="w-4 h-4 text-[#C69B68]" /> : <Moon className="w-4 h-4" />}
          </button>
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="p-2 rounded-lg border border-[#55263D]/15"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[#55263D]/10 bg-[#FAF5EF] dark:bg-[#1A1116] px-6 py-4 space-y-3">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              onClick={() => setMobileOpen(false)}
              className="block py-2 text-base font-medium text-[#30252B] dark:text-[#FAF5EF]"
            >
              {link.label}
            </Link>
          ))}
          <div className="pt-2 border-t border-[#55263D]/10">
            {currentAccount ? (
              <button
                onClick={() => {
                  setMobileOpen(false);
                  handleLogout();
                }}
                className="w-full py-2.5 rounded-full bg-[#55263D] text-white text-sm font-semibold"
              >
                Switch Role ({currentAccount.label.split(' (')[0]})
              </button>
            ) : (
              <Link
                to="/login"
                onClick={() => setMobileOpen(false)}
                className="block text-center w-full py-2.5 rounded-full bg-[#55263D] text-white text-sm font-semibold"
              >
                Demo Portal Login
              </Link>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
