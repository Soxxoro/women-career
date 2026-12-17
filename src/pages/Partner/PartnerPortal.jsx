import React, { useState } from 'react';
import { Briefcase, CheckCircle2, ShieldAlert, UserCheck } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useApp } from '../../context/AppContext';
import { maskEmail } from '../../utils/helpers';
import { NumberOdometer, CheckmarkDraw, StaggerContainer, StaggerItem, AnimatedCard } from '../../animations';

export function PartnerPortal() {
  const { currentAccount } = useAuth();
  const {
    users,
    programmes,
    applications,
    invitations,
    markCandidateHired,
    verifyOutcome,
  } = useApp();

  const partnerId = currentAccount?.partnerId || 'partner-1';
  const partnerName = currentAccount?.partnerName || 'TechNova India';
  const [roleTitle, setRoleTitle] = useState('Product Manager');
  const [justHiredId, setJustHiredId] = useState(null);

  // Strict partner-specific visibility
  const myProgrammes = programmes.filter((p) => p.partnerId === partnerId);
  const myProgIds = myProgrammes.map((p) => p.id);
  const myInvites = invitations.filter((i) => myProgIds.includes(i.programmeId));
  const myApps = applications.filter((a) => myProgIds.includes(a.programmeId));

  const participated = myApps.filter((a) =>
    ['Sessions', 'Completed', 'Placed'].includes(a.stage)
  ).length;
  const completed = myApps.filter((a) => ['Completed', 'Placed'].includes(a.stage)).length;
  const placed = myApps.filter((a) => a.hired).length;

  const handleHire = (appId) => {
    markCandidateHired(appId, roleTitle, partnerName);
    setJustHiredId(appId);
    setTimeout(() => setJustHiredId(null), 2500);
  };

  return (
    <div className="wc-container py-10 space-y-10">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <p className="text-sm uppercase tracking-[0.18em] text-[#536FA6] font-semibold">
            Employer / Partner Portal
          </p>
          <h1 className="font-page-partner text-4xl sm:text-5xl font-bold mt-1 text-[#202B3C] dark:text-white">
            {partnerName}
          </h1>
        </div>
        <div className="px-4 py-2 rounded-full bg-[#E8F1FA] dark:bg-[#263142] border border-[#DCE5F0] text-sm font-semibold text-[#263449] dark:text-white inline-flex items-center gap-2">
          <ShieldAlert className="w-4 h-4 text-[#536FA6]" />
          Demo Isolation: Showing only {partnerName} programmes
        </div>
      </div>

      {/* Programme Funnel — Distinct Pastel Metric Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
        {[
          { label: 'Invited', val: myInvites.length, bg: 'bg-[#E8F1FA] border-[#C9DCF0]' },
          { label: 'Registered', val: myApps.length, bg: 'bg-[#F0EAF8] border-[#DCD0EE]' },
          { label: 'Participated', val: participated, bg: 'bg-[#E6F2EC] border-[#C8E2D4]' },
          { label: 'Completed', val: completed, bg: 'bg-[#FFF0E6] border-[#F2D6C3]' },
          { label: 'Placed', val: placed, bg: 'bg-[#F8F1DF] border-[#E8DBB8]' },
        ].map((step) => (
          <div
            key={step.label}
            className={`p-6 rounded-2xl border shadow-sm text-center ${step.bg} dark:bg-[#1D2533] dark:border-slate-700`}
          >
            <div className="text-4xl font-bold text-[#202B3C] dark:text-white">
              <NumberOdometer value={step.val} />
            </div>
            <p className="text-sm font-semibold uppercase tracking-wide text-[#39485C] dark:text-slate-300 mt-1.5">
              {step.label}
            </p>
          </div>
        ))}
      </div>

      {justHiredId && (
        <div className="p-5 rounded-2xl bg-[#F3DDE2] dark:bg-[#33202B] flex items-center gap-4">
          <CheckmarkDraw size={40} />
          <div className="text-sm">
            <strong>Candidate Marked as Hired!</strong> Placement recorded across Member and Manager portals.
          </div>
        </div>
      )}

      {/* Shortlisted & Completed Talent */}
      <section className="p-7 rounded-3xl bg-white dark:bg-[#1D2533] border border-[#DCE5F0] space-y-5 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-2xl bg-[#E8F1FA]/70 dark:bg-[#263142]">
          <div>
            <h2 className="font-page-partner text-2xl sm:text-3xl font-bold text-[#263449] dark:text-white">
              Permitted Talent & Hiring Pipeline
            </h2>
            <p className="text-sm text-[#39485C] dark:text-slate-300 mt-1">
              Only consented, shortlisted/completed candidates in your programmes are visible.
            </p>
          </div>
          <input
            type="text"
            value={roleTitle}
            onChange={(e) => setRoleTitle(e.target.value)}
            placeholder="Role Title for Hire"
            className="px-4 py-2.5 rounded-xl border border-[#DCE5F0] bg-white dark:bg-[#141A24] text-[15px] text-[#202B3C] dark:text-white"
          />
        </div>

        {myApps.length === 0 ? (
          <p className="text-sm text-[#5C4B53] dark:text-[#D9A6B5]">
            No candidates in your programme funnel yet.
          </p>
        ) : (
          <div className="space-y-4">
            {myApps.map((app) => {
              const member = users.find((u) => u.id === app.memberId);
              const prog = myProgrammes.find((p) => p.id === app.programmeId);
              return (
                <div
                  key={app.id}
                  className="p-5 rounded-2xl bg-[#FAF5EF] dark:bg-[#1A1116] border border-[#55263D]/10 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
                >
                  <div className="space-y-1">
                    <span className="text-xs font-semibold text-[#A64F6B]">{prog?.name}</span>
                    <h4 className="font-editorial text-xl font-bold">{member?.name}</h4>
                    <p className="text-xs text-[#5C4B53] dark:text-[#D9A6B5]">
                      {member?.careerStage} · {maskEmail(member?.email)} · Stage: <strong>{app.stage}</strong>
                    </p>
                    {app.outcomeCheckIn && (
                      <p className="text-xs text-[#55263D] dark:text-[#C69B68] pt-1">
                        3-Month Check-In: “{app.outcomeCheckIn.response}”
                      </p>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    {!app.hired ? (
                      <button
                        onClick={() => handleHire(app.id)}
                        className="px-5 py-2.5 rounded-full bg-[#E6F2EC] border border-[#709B83]/40 text-[#166534] text-[15px] font-semibold inline-flex items-center gap-2 hover:bg-[#d2eadf] transition-colors"
                      >
                        <Briefcase className="w-4 h-4" /> Mark as Hired
                      </button>
                    ) : (
                      <span className="px-3.5 py-1.5 rounded-full bg-emerald-100 text-emerald-800 text-xs font-semibold inline-flex items-center gap-1.5">
                        <UserCheck className="w-3.5 h-3.5" /> Hired: {app.placementDetails?.roleTitle}
                      </span>
                    )}

                    {app.outcomeCheckIn && !app.outcomeVerified && (
                      <button
                        onClick={() => verifyOutcome(app.id)}
                        className="px-4 py-2 rounded-full bg-[#C69B68] text-[#30252B] text-xs font-semibold inline-flex items-center gap-1.5"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" /> Verify Outcome
                      </button>
                    )}
                    {app.outcomeVerified && (
                      <span className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                        Outcome Verified ✓
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
