import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Menu, X, LogOut, UserCheck } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export function Navbar() {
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
    <header className="sticky top-0 z-40 border-b border-[rgba(160,135,185,0.24)] bg-white/85 backdrop-blur-md">
      <div className="wc-container h-20 flex items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-full bg-[#987BB5] text-white flex items-center justify-center font-page-landing text-xl font-bold tracking-wider shadow-sm">
            W
          </div>
          <div>
            <span className="font-page-landing text-2xl font-bold tracking-wide text-[#30283A] block leading-none">
              WOMEN CAREER
            </span>
            <span className="text-[11px] uppercase tracking-[0.18em] text-[#87689F] font-semibold">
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
                    ? 'text-[#87689F]'
                    : 'text-[#30283A] hover:text-[#87689F]'
                }`}
              >
                {link.label}
                {active && (
                  <motion.span
                    layoutId="nav-underline"
                    className="absolute left-0 right-0 -bottom-0.5 h-0.5 bg-[#987BB5] rounded-full"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Right Controls */}
        <div className="hidden lg:flex items-center gap-3">
          {currentAccount ? (
            <div className="flex items-center gap-2.5 pl-2">
              <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EEE7F7] text-sm font-semibold text-[#30283A] border border-[rgba(160,135,185,0.24)]">
                <UserCheck className="w-4 h-4 text-[#87689F]" />
                <span>{currentAccount.label.split(' (')[0]}</span>
              </div>
              <button
                onClick={handleLogout}
                className="flex items-center gap-1.5 px-4 py-1.5 rounded-full border border-[rgba(160,135,185,0.35)] bg-white text-sm font-semibold text-[#30283A] hover:bg-[#987BB5] hover:text-white transition-colors"
              >
                <LogOut className="w-4 h-4" />
                Switch Role
              </button>
            </div>
          ) : (
            <Link
              to="/login"
              className="px-5 py-2.5 rounded-full bg-[#987BB5] text-white text-[15px] font-semibold hover:bg-[#87689F] transition-colors shadow-sm"
            >
              Demo Portal Login
            </Link>
          )}
        </div>

        {/* Mobile Menu Button */}
        <div className="flex lg:hidden items-center gap-2">
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="p-2 rounded-lg border border-[rgba(160,135,185,0.24)] bg-white text-[#30283A]"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[rgba(160,135,185,0.24)] bg-white/95 px-6 py-4 space-y-3">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              onClick={() => setMobileOpen(false)}
              className="block py-2 text-base font-medium text-[#30283A]"
            >
              {link.label}
            </Link>
          ))}
          <div className="pt-2 border-t border-[rgba(160,135,185,0.2)]">
            {currentAccount ? (
              <button
                onClick={() => {
                  setMobileOpen(false);
                  handleLogout();
                }}
                className="w-full py-2.5 rounded-full bg-[#987BB5] text-white text-sm font-semibold"
              >
                Switch Role ({currentAccount.label.split(' (')[0]})
              </button>
            ) : (
              <Link
                to="/login"
                onClick={() => setMobileOpen(false)}
                className="block text-center w-full py-2.5 rounded-full bg-[#987BB5] text-white text-sm font-semibold"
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
