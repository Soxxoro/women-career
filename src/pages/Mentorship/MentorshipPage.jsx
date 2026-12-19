import React from 'react';
import { Sparkles, UserPlus, Clock } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { useAuth } from '../../context/AuthContext';
import { StaggerContainer, StaggerItem, AnimatedCard, WordReveal } from '../../animations';

export function MentorshipPage() {
  const { mentors, mentorships, users, requestMentorship } = useApp();
  const { currentAccount } = useAuth();
  const activeMember = users.find((u) => u.id === currentAccount?.userId) || users[0];

  return (
    <div className="wc-container py-10 space-y-12">
      <div className="max-w-3xl space-y-2">
        <p className="text-xs uppercase tracking-[0.2em] text-[#A98BC5] font-semibold">
          Mentorship & Give Back
        </p>
        <h1 className="font-page-mentorship text-4xl sm:text-5xl font-bold text-[#45394F]">
          <WordReveal text="Mentors Who Walk Beside You" />
        </h1>
        <p className="text-sm sm:text-base text-[#77717D]">
          A woman can be a mentee today and a mentor tomorrow—her lifelong identity carries both roles seamlessly.
        </p>
      </div>

      {/* Mentors Grid */}
      <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {mentors.map((m) => {
          const alreadyConnected = mentorships.some(
            (mc) => mc.mentorId === m.id && mc.menteeId === activeMember.id
          );
          return (
            <StaggerItem key={m.id}>
              <AnimatedCard className="h-full p-7 wc-card flex flex-col justify-between gap-5">
                <div className="space-y-4">
                  <div className="flex items-center gap-4">
                    <img
                      src={m.avatar}
                      alt={m.name}
                      className="w-16 h-16 rounded-full object-cover border-2 border-[#9677B4]"
                    />
                    <div>
                      <h3 className="font-page-mentorship text-2xl font-bold text-[#342B3D]">{m.name}</h3>
                      <p className="text-xs text-[#9677B4] font-semibold">{m.role}</p>
                    </div>
                  </div>
                  <p className="text-sm text-[#655B6E] leading-relaxed">{m.bio}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {m.expertise.map((exp) => (
                      <span
                        key={exp}
                        className="px-2.5 py-1 rounded-full bg-[#F7F4FB] border border-[#DFD3EC] text-[#51475B] text-[11px] font-medium"
                      >
                        {exp}
                      </span>
                    ))}
                  </div>
                </div>
                <button
                  disabled={alreadyConnected}
                  onClick={() => requestMentorship(m.id, activeMember.id, m.expertise[0])}
                  className={`w-full py-2.5 rounded-full text-xs font-semibold inline-flex items-center justify-center gap-2 transition-colors ${
                    alreadyConnected
                      ? 'bg-[#F0EAF8] text-[#51475B] border border-[#DFD3EC]'
                      : 'bg-[#9677B4] text-white hover:bg-[#7f609d]'
                  }`}
                >
                  <UserPlus className="w-3.5 h-3.5" />
                  {alreadyConnected ? 'Connected ✓' : 'Request Mentorship'}
                </button>
              </AnimatedCard>
            </StaggerItem>
          );
        })}
      </StaggerContainer>

      {/* Active Connections & History */}
      <section className="p-7 wc-card space-y-5">
        <h2 className="font-page-mentorship text-2xl font-bold flex items-center gap-2 text-[#342B3D]">
          <Sparkles className="w-5 h-5 text-[#9677B4]" /> Active Mentorship Connections
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {mentorships.map((mc) => (
            <div
              key={mc.id}
              className="p-5 rounded-2xl bg-[#FCFAFF] border border-[#DFD3EC] space-y-2"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-[#9677B4]">{mc.status}</span>
                <span className="text-xs text-[#82768B] flex items-center gap-1">
                  <Clock className="w-3 h-3" /> Started {mc.startedAt}
                </span>
              </div>
              <h4 className="font-page-mentorship text-xl font-bold text-[#342B3D]">
                {mc.mentorName} ↔ {mc.menteeName}
              </h4>
              <p className="text-xs font-medium text-[#51475B]">{mc.focus}</p>
              <ul className="text-[11px] text-[#655B6E] list-disc list-inside pt-1">
                {mc.history.map((h, i) => (
                  <li key={i}>{h}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
