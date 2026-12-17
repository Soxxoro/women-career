import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Award,
  Calendar,
  CheckCircle2,
  Download,
  HelpCircle,
  MapPin,
  Shield,
  Sparkles,
  Users,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useApp } from '../../context/AppContext';
import {
  getRecommendedOpportunities,
  downloadCertificate,
} from '../../utils/helpers';
import {
  TextDecode,
  NumberOdometer,
  CheckmarkDraw,
  ScrollReveal,
  AnimatedCard,
} from '../../animations';

export function MemberPortal() {
  const { currentAccount } = useAuth();
  const {
    users,
    programmes,
    applications,
    invitations,
    certificates,
    mentorships,
    applyToProgramme,
    submitOutcomeCheckIn,
    updateMemberProfile,
  } = useApp();

  const member = users.find((u) => u.id === currentAccount?.userId) || users[0];
  const [checkInText, setCheckInText] = useState(
    'Thriving in my Product Manager role at TechNova India — leading the analytics squad.'
  );
  const [justAppliedId, setJustAppliedId] = useState(null);
  const [simpleMode, setSimpleMode] = useState(Boolean(member?.lowBandwidthPreferred));

  const memberInvites = invitations.filter((i) => i.memberId === member.id && i.status === 'Sent');
  const memberApps = applications.filter((a) => a.memberId === member.id);
  const memberCerts = certificates.filter((c) => c.memberId === member.id);
  const memberMentorships = mentorships.filter(
    (m) => m.menteeId === member.id || m.mentorId === member.id
  );
  const recommendations = getRecommendedOpportunities(member, programmes);

  const handleApply = (programmeId) => {
    applyToProgramme(programmeId, member.id);
    setJustAppliedId(programmeId);
    setTimeout(() => setJustAppliedId(null), 2500);
  };

  return (
    <div className="wc-container py-10 space-y-10">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 p-8 rounded-3xl bg-white dark:bg-[#251920] border border-[#55263D]/15 shadow-sm">
        <div className="flex items-center gap-5">
          {!simpleMode && (
            <img
              src={member.avatar}
              alt={member.name}
              className="w-20 h-20 rounded-full object-cover border-2 border-[#C69B68]"
            />
          )}
          <div>
            <span className="px-3 py-1 rounded-full bg-[#F3DDE2] dark:bg-[#33202B] text-[#55263D] dark:text-[#D9A6B5] text-xs font-semibold uppercase tracking-wider">
              {member.careerStage}
            </span>
            <h1 className="font-page-member text-3xl sm:text-4xl font-bold mt-2 text-[#202B3C] dark:text-white">
              Welcome back, <TextDecode text={member.name} />
            </h1>
            <p className="text-sm text-[#5C4B53] dark:text-[#D9A6B5] flex items-center gap-2 mt-1">
              <MapPin className="w-4 h-4 text-[#A64F6B]" /> {member.location} · {member.education}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <div className="px-5 py-3 rounded-2xl bg-[#FAF5EF] dark:bg-[#1A1116] border border-[#55263D]/10 text-center">
            <div className="text-2xl font-bold text-[#55263D] dark:text-[#C69B68]">
              <NumberOdometer value={member.profileCompletion} />%
            </div>
            <p className="text-[11px] uppercase tracking-wider text-[#5C4B53]">Profile</p>
          </div>
          <div className="px-5 py-3 rounded-2xl bg-[#FAF5EF] dark:bg-[#1A1116] border border-[#55263D]/10 text-center">
            <div className="text-2xl font-bold text-[#55263D] dark:text-[#C69B68]">
              <NumberOdometer value={member.communities.length} />
            </div>
            <p className="text-[11px] uppercase tracking-wider text-[#5C4B53]">Communities</p>
          </div>
          <button
            onClick={() => setSimpleMode(!simpleMode)}
            className="px-4 py-2.5 rounded-xl border border-[#55263D]/20 text-xs font-semibold hover:bg-[#F3DDE2] transition-colors"
            title="Low-bandwidth & accessible mode"
          >
            {simpleMode ? 'Standard View' : 'Low-Bandwidth Mode'}
          </button>
        </div>
      </div>

      {/* Invitations Banner (Priya Step 4-6) - Light Rose Editorial */}
      {memberInvites.length > 0 && (
        <div className="p-7 rounded-3xl bg-[#FDF3F6] dark:bg-[#33202B] border border-[#F0E2E7] dark:border-[#D9A6B5]/25 space-y-4 shadow-sm">
          <div className="flex items-center gap-2 text-[#8E536C] dark:text-[#E5BD83] text-sm font-semibold uppercase tracking-widest">
            <Sparkles className="w-4 h-4" /> Personalised Programme Invitation
          </div>
          {memberInvites.map((inv) => {
            const prog = programmes.find((p) => p.id === inv.programmeId);
            if (!prog) return null;
            return (
              <div
                key={inv.id}
                className="flex flex-col md:flex-row md:items-center justify-between gap-4 pt-2"
              >
                <div>
                  <h3 className="font-editorial text-3xl font-bold text-[#55263D] dark:text-white">
                    {prog.name}
                  </h3>
                  <p className="text-[15px] text-[#51434B] dark:text-[#E8D7DD] mt-1">
                    Your existing profile ({member.phone}) is recognised. No duplicate forms—only confirm to apply.
                  </p>
                </div>
                <button
                  onClick={() => handleApply(prog.id)}
                  className="px-7 py-3.5 rounded-full bg-[#55263D] text-white font-semibold text-[15px] hover:bg-[#8E536C] transition-colors shrink-0 shadow-sm"
                >
                  Confirm & Apply with Existing Identity
                </button>
              </div>
            );
          })}
        </div>
      )}

      {justAppliedId && (
        <div className="p-5 rounded-2xl bg-[#F3DDE2] dark:bg-[#33202B] flex items-center gap-4">
          <CheckmarkDraw size={40} />
          <div>
            <p className="font-semibold text-sm">Application Submitted!</p>
            <p className="text-xs text-[#5C4B53] dark:text-[#D9A6B5]">
              Your existing WOMEN CAREER identity was reused seamlessly.
            </p>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left 7 cols: Active Programmes + Rule-Based Recommendations */}
        <div className="lg:col-span-7 space-y-8">
          {/* Active Programmes & 3-Month Check-In */}
          <section className="p-7 rounded-3xl bg-white dark:bg-[#251920] border border-[#55263D]/15 space-y-5">
            <h2 className="font-editorial text-2xl font-bold">My Active Programmes</h2>
            {memberApps.length === 0 ? (
              <p className="text-sm text-[#5C4B53] dark:text-[#D9A6B5]">
                No active programme applications yet. Explore rule-based recommendations below.
              </p>
            ) : (
              <div className="space-y-4">
                {memberApps.map((app) => {
                  const prog = programmes.find((p) => p.id === app.programmeId);
                  return (
                    <div
                      key={app.id}
                      className="p-5 rounded-2xl bg-[#FAF5EF] dark:bg-[#1A1116] border border-[#55263D]/10 space-y-3"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                          <h3 className="font-editorial text-xl font-bold">{prog?.name}</h3>
                          <p className="text-xs text-[#5C4B53] dark:text-[#D9A6B5]">
                            Partner: {prog?.partnerName} · Applied {app.appliedAt}
                          </p>
                        </div>
                        <span className="px-3 py-1 rounded-full bg-[#55263D] text-white text-xs font-semibold">
                          Stage: {app.stage}
                        </span>
                      </div>
                      <div className="flex items-center gap-6 text-xs text-[#5C4B53] dark:text-[#D9A6B5]">
                        <span>Attendance: <strong>{app.attendance}%</strong></span>
                        <span>Certificate: <strong>{app.certificateIssued ? 'Issued' : 'Pending'}</strong></span>
                        {app.hired && (
                          <span className="text-emerald-700 dark:text-emerald-400 font-semibold">
                            Placed: {app.placementDetails?.roleTitle}
                          </span>
                        )}
                      </div>

                      {/* Step 13-14: 3-Month Employment Check-in */}
                      {app.hired && !app.outcomeCheckIn && (
                        <div className="pt-3 border-t border-[#55263D]/10 space-y-2">
                          <p className="text-xs font-semibold text-[#A64F6B]">
                            3-Month Employment Check-In Due
                          </p>
                          <div className="flex flex-col sm:flex-row gap-2">
                            <input
                              type="text"
                              value={checkInText}
                              onChange={(e) => setCheckInText(e.target.value)}
                              className="flex-1 px-3 py-2 rounded-xl border border-[#55263D]/20 bg-white dark:bg-[#251920] text-xs"
                            />
                            <button
                              onClick={() => submitOutcomeCheckIn(app.id, checkInText)}
                              className="px-4 py-2 rounded-xl bg-[#55263D] text-white text-xs font-semibold"
                            >
                              Submit Check-In
                            </button>
                          </div>
                        </div>
                      )}
                      {app.outcomeCheckIn && (
                        <p className="text-xs text-[#55263D] dark:text-[#C69B68] font-medium">
                          3-Month Outcome: {app.outcomeCheckIn.status} ({app.outcomeVerified ? 'Verified by Partner/Manager' : 'Awaiting Verification'})
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </section>

          {/* Rule-Based Opportunity Recommendations */}
          <section className="p-7 rounded-3xl bg-white dark:bg-[#251920] border border-[#55263D]/15 space-y-5">
            <div>
              <h2 className="font-editorial text-2xl font-bold">Recommended Opportunities</h2>
              <p className="text-xs text-[#5C4B53] dark:text-[#D9A6B5] mt-1">
                Transparent, rule-based matching using your skills, career stage, and break history (No AI).
              </p>
            </div>
            <div className="space-y-4">
              {recommendations.map(({ programme, reasons, matchingSkills }) => {
                const alreadyApplied = memberApps.some((a) => a.programmeId === programme.id);
                return (
                  <div
                    key={programme.id}
                    className="p-5 rounded-2xl bg-[#FAF5EF] dark:bg-[#1A1116] border border-[#55263D]/10 space-y-3"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <span className="text-xs font-semibold text-[#A64F6B]">
                          {programme.partnerName} · Deadline {programme.deadline}
                        </span>
                        <h3 className="font-editorial text-xl font-bold mt-0.5">{programme.name}</h3>
                      </div>
                      <button
                        disabled={alreadyApplied}
                        onClick={() => handleApply(programme.id)}
                        className={`px-4 py-2 rounded-full text-xs font-semibold shrink-0 ${
                          alreadyApplied
                            ? 'bg-[#D9A6B5]/40 text-[#5C4B53] cursor-not-allowed'
                            : 'bg-[#55263D] text-white hover:bg-[#A64F6B]'
                        }`}
                      >
                        {alreadyApplied ? 'Applied' : 'Apply Now'}
                      </button>
                    </div>
                    <div className="p-3 rounded-xl bg-white dark:bg-[#251920] border border-[#55263D]/10 text-xs space-y-1">
                      <p className="font-semibold flex items-center gap-1.5 text-[#55263D] dark:text-[#C69B68]">
                        <HelpCircle className="w-3.5 h-3.5" /> Why am I seeing this?
                      </p>
                      <ul className="list-disc list-inside text-[#5C4B53] dark:text-[#D9A6B5]">
                        {reasons.map((r, i) => (
                          <li key={i}>{r}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        </div>

        {/* Right 5 cols: Timeline, Certificates, Consent */}
        <div className="lg:col-span-5 space-y-8">
          {/* Lifelong Journey Timeline */}
          <section className="p-7 rounded-3xl bg-white dark:bg-[#1D2533] border border-[#DCE5F0] space-y-5 shadow-sm">
            <h2 className="font-page-timeline text-2xl font-bold text-[#263449] dark:text-white">
              Lifelong Career Timeline
            </h2>
            <div className="space-y-4 border-l-2 border-[#C69B68]/50 pl-5">
              {member.timeline.map((item) => (
                <div key={item.id} className="relative">
                  <span className="absolute -left-[27px] top-1 w-3 h-3 rounded-full bg-[#55263D] border-2 border-[#C69B68]" />
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-[#A64F6B]">
                    {item.date} · {item.category}
                  </span>
                  <h4 className="font-editorial text-lg font-bold">{item.title}</h4>
                  <p className="text-xs text-[#5C4B53] dark:text-[#D9A6B5] mt-0.5">{item.description}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Certificates */}
          <section className="p-7 rounded-3xl bg-white dark:bg-[#251920] border border-[#55263D]/15 space-y-4">
            <h2 className="font-editorial text-2xl font-bold flex items-center gap-2">
              <Award className="w-5 h-5 text-[#C69B68]" /> Certificates & Documents
            </h2>
            {memberCerts.length === 0 ? (
              <p className="text-xs text-[#5C4B53] dark:text-[#D9A6B5]">
                Completed programme certificates will appear here.
              </p>
            ) : (
              memberCerts.map((cert) => (
                <div
                  key={cert.id}
                  className="p-4 rounded-2xl bg-[#FAF5EF] dark:bg-[#1A1116] border border-[#C69B68]/30 flex items-center justify-between gap-3"
                >
                  <div>
                    <p className="font-semibold text-sm">{cert.programmeName}</p>
                    <p className="text-xs text-[#5C4B53]">Issued {cert.issuedAt}</p>
                  </div>
                  <button
                    onClick={() => downloadCertificate(cert, member.name)}
                    className="px-3.5 py-2 rounded-xl bg-[#55263D] text-white text-xs font-semibold inline-flex items-center gap-1.5"
                  >
                    <Download className="w-3.5 h-3.5" /> Download
                  </button>
                </div>
              ))
            )}
          </section>

          {/* Consent Preferences */}
          <section className="p-7 rounded-3xl bg-white dark:bg-[#251920] border border-[#55263D]/15 space-y-3">
            <h2 className="font-editorial text-xl font-bold flex items-center gap-2">
              <Shield className="w-4 h-4 text-[#A64F6B]" /> Privacy & Consent
            </h2>
            <label className="flex items-center justify-between text-xs py-1.5">
              <span>Receive Programme Invitations</span>
              <input
                type="checkbox"
                checked={member.consent.programmeInvites}
                onChange={(e) =>
                  updateMemberProfile(member.id, {
                    consent: { ...member.consent, programmeInvites: e.target.checked },
                  })
                }
                className="accent-[#55263D]"
              />
            </label>
            <label className="flex items-center justify-between text-xs py-1.5">
              <span>Share Shortlisted Profile with Partners</span>
              <input
                type="checkbox"
                checked={member.consent.partnerSharing}
                onChange={(e) =>
                  updateMemberProfile(member.id, {
                    consent: { ...member.consent, partnerSharing: e.target.checked },
                  })
                }
                className="accent-[#55263D]"
              />
            </label>
          </section>
        </div>
      </div>
    </div>
  );
}
