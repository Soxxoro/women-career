import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShieldAlert, UserCheck, Building2, Briefcase, PhoneCall } from 'lucide-react';
import { DEMO_ACCOUNTS } from '../../data/mockUsers';
import { useAuth } from '../../context/AuthContext';
import { useApp } from '../../context/AppContext';
import { detectDuplicateMember } from '../../utils/helpers';
import { CheckmarkDraw, StaggerContainer, StaggerItem, AnimatedCard } from '../../animations';

export function LoginPage() {
  const { loginAsDemo } = useAuth();
  const { users, resetDemoData } = useApp();
  const navigate = useNavigate();

  const [phoneInput, setPhoneInput] = useState('+91 98450 11223');
  const [emailInput, setEmailInput] = useState('priya.sharma@example.in');
  const [lookupResult, setLookupResult] = useState(null);

  const handleSelectRole = (account) => {
    loginAsDemo(account.id);
    if (account.role === 'member') navigate('/member');
    else if (account.role === 'manager') navigate('/manager');
    else if (account.role === 'partner') navigate('/partner');
  };

  const handleIdentityCheck = (e) => {
    e.preventDefault();
    const res = detectDuplicateMember(phoneInput, emailInput, users);
    setLookupResult(res);
  };

  return (
    <div className="wc-container py-12 lg:py-16">
      <div className="max-w-5xl mx-auto space-y-10">
        <div className="text-center space-y-3">
          <p className="text-xs uppercase tracking-[0.2em] text-[#A64F6B] font-semibold">
            WOMEN CAREER · Prototype Portal
          </p>
          <h1 className="font-editorial text-4xl sm:text-6xl font-bold">
            Select a Demo Role to Explore
          </h1>
          <p className="text-sm sm:text-base text-[#5C4B53] dark:text-[#D9A6B5] max-w-2xl mx-auto">
            All three portals share live state via React Context and browser <code className="px-1.5 py-0.5 rounded bg-[#F3DDE2] dark:bg-[#33202B] text-xs">localStorage</code>.
          </p>
        </div>

        {/* Security Disclaimer */}
        <div className="p-4 rounded-2xl bg-[#F3DDE2]/70 dark:bg-[#33202B] border border-[#55263D]/20 flex items-start gap-3 text-xs sm:text-sm text-[#30252B] dark:text-[#FAF5EF]">
          <ShieldAlert className="w-5 h-5 text-[#55263D] dark:text-[#C69B68] shrink-0 mt-0.5" />
          <div>
            <strong>Frontend-Only Prototype Notice:</strong> Role selection and <code className="px-1 rounded bg-white/60 dark:bg-black/20">localStorage</code> access controls are for demonstration only, not production security. Real authentication and multi-user sync require a backend in production.
          </div>
        </div>

        {/* Demo Accounts Grid */}
        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {DEMO_ACCOUNTS.map((acc) => {
            const Icon =
              acc.role === 'member'
                ? UserCheck
                : acc.role === 'manager'
                ? Briefcase
                : Building2;
            return (
              <StaggerItem key={acc.id}>
                <AnimatedCard
                  onClick={() => handleSelectRole(acc)}
                  className="h-full text-left p-6 rounded-2xl bg-white dark:bg-[#251920] border border-[#55263D]/15 hover:border-[#55263D] cursor-pointer group"
                >
                  <div className="flex items-center justify-between mb-3">
                    <span className="px-3 py-1 rounded-full text-[11px] font-semibold uppercase tracking-wider bg-[#F3DDE2] dark:bg-[#33202B] text-[#55263D] dark:text-[#E8D7DD]">
                      {acc.role}
                    </span>
                    <Icon className="w-5 h-5 text-[#A64F6B] group-hover:scale-110 transition-transform" />
                  </div>
                  <h3 className="font-editorial text-xl font-bold text-[#55263D] dark:text-[#FFFFFF]">
                    {acc.label.split(' (')[0]}
                  </h3>
                  <p className="text-xs text-[#725663] dark:text-[#E8D7DD] mt-1">{acc.subtitle}</p>
                  <p className="text-xs font-semibold text-[#55263D] dark:text-[#E5BD83] mt-4 group-hover:translate-x-1 transition-transform">
                    Enter {acc.role} portal →
                  </p>
                </AnimatedCard>
              </StaggerItem>
            );
          })}
        </StaggerContainer>

        {/* Identity Recognition / Duplicate Detection Demo */}
        <div className="p-7 rounded-3xl bg-white dark:bg-[#251920] border border-[#55263D]/15 shadow-sm">
          <div className="flex items-center gap-2.5 mb-2">
            <PhoneCall className="w-5 h-5 text-[#A64F6B]" />
            <h2 className="font-editorial text-2xl font-bold">
              One-Identity Recognition & Duplicate Check
            </h2>
          </div>
          <p className="text-sm text-[#5C4B53] dark:text-[#D9A6B5] mb-5">
            Test how WOMEN CAREER recognises Priya’s existing profile by phone & email instead of creating duplicate records.
          </p>
          <form onSubmit={handleIdentityCheck} className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <input
              type="text"
              value={phoneInput}
              onChange={(e) => setPhoneInput(e.target.value)}
              placeholder="Phone number"
              className="px-4 py-2.5 rounded-xl border border-[#55263D]/20 bg-[#FAF5EF] dark:bg-[#1A1116] text-sm"
            />
            <input
              type="email"
              value={emailInput}
              onChange={(e) => setEmailInput(e.target.value)}
              placeholder="Email address"
              className="px-4 py-2.5 rounded-xl border border-[#55263D]/20 bg-[#FAF5EF] dark:bg-[#1A1116] text-sm"
            />
            <button
              type="submit"
              className="px-5 py-2.5 rounded-xl bg-[#55263D] text-white text-sm font-semibold hover:bg-[#A64F6B] transition-colors"
            >
              Check Identity
            </button>
          </form>

          {lookupResult && (
            <div className="mt-4 p-4 rounded-xl bg-[#F3DDE2]/60 dark:bg-[#33202B] flex items-center gap-4">
              {lookupResult.status === 'exact' && (
                <>
                  <CheckmarkDraw size={36} />
                  <div className="text-sm">
                    <strong>Existing Identity Recognised:</strong> {lookupResult.member.name} ({lookupResult.member.careerStage}). Existing profile reused—only missing details requested.
                  </div>
                </>
              )}
              {lookupResult.status === 'unclear' && (
                <div className="text-sm text-[#55263D] dark:text-[#FAF5EF]">
                  <strong>Unclear Match:</strong> {lookupResult.reason} Sent to Manager Manual Review Queue (no silent merge).
                </div>
              )}
              {lookupResult.status === 'new' && (
                <div className="text-sm">
                  <strong>New Member:</strong> No existing identity found. Ready for fresh registration.
                </div>
              )}
            </div>
          )}
        </div>

        <div className="text-center">
          <button
            onClick={() => {
              resetDemoData();
              alert('Demo data reset to initial seeded state.');
            }}
            className="text-xs underline text-[#5C4B53] hover:text-[#55263D]"
          >
            Reset Prototype Demo Data to Initial Seed
          </button>
        </div>
      </div>
    </div>
  );
}
