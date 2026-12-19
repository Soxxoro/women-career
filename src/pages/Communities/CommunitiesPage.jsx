import React from 'react';
import { Users, Calendar, MessageSquare } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { useAuth } from '../../context/AuthContext';
import { NumberOdometer, DragLiftCard, WordReveal, StaggeredGridReveal, StaggerItem } from '../../animations';

export function CommunitiesPage() {
  const { communities, users, toggleCommunityMembership } = useApp();
  const { currentAccount } = useAuth();
  const activeMember = users.find((u) => u.id === currentAccount?.userId) || users[0];

  return (
    <div className="wc-container py-10 space-y-10">
      <div className="max-w-3xl space-y-2">
        <p className="text-xs uppercase tracking-[0.2em] text-[#A98BC5] font-semibold">
          30+ Professional Communities
        </p>
        <h1 className="font-page-communities text-4xl sm:text-5xl font-bold text-[#45394F]">
          <WordReveal text="Discover Your Circles" />
        </h1>
        <p className="text-sm sm:text-base text-[#77717D]">
          Belong to multiple communities simultaneously—your single WOMEN CAREER identity connects you across every stage.
        </p>
      </div>

      <StaggeredGridReveal className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {communities.map((comm) => {
          const isMember = activeMember?.communities?.includes(comm.name);
          return (
            <StaggerItem key={comm.id}>
              <DragLiftCard
                className="h-full p-6 rounded-3xl bg-[#FFFEFC]/90 backdrop-blur-sm border border-[#DCCDEB] hover:border-[#A98BC5] flex flex-col justify-between gap-5 shadow-sm"
              >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-[#A64F6B]">
                    {comm.category}
                  </span>
                  <span className="text-xs font-semibold text-[#55263D] dark:text-[#C69B68] flex items-center gap-1">
                    <Users className="w-3.5 h-3.5" />
                    <NumberOdometer value={comm.membersCount.toLocaleString()} />
                  </span>
                </div>
                <h3 className="font-editorial text-2xl font-bold text-slate-900">{comm.name}</h3>
                <p className="text-sm text-slate-700 leading-relaxed">
                  {comm.description}
                </p>
                <div className="pt-2 text-sm text-slate-800 font-medium flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-purple-700 shrink-0" />
                  <span>{comm.upcomingEvent}</span>
                </div>
                {comm.discussions.length > 0 && (
                  <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-xs space-y-1">
                    <p className="font-semibold flex items-center gap-1.5 text-slate-900">
                      <MessageSquare className="w-3.5 h-3.5 text-purple-700" /> Latest Discussion
                    </p>
                    <p className="text-slate-700">
                      {comm.discussions[0].title} ({comm.discussions[0].replies} replies)
                    </p>
                  </div>
                )}
              </div>

              <button
                onClick={() => toggleCommunityMembership(activeMember.id, comm.name)}
                className={`w-full py-2.5 rounded-full text-xs font-semibold transition-colors ${
                  isMember
                    ? 'bg-purple-50 text-purple-900 border border-purple-200 hover:bg-purple-100'
                    : 'bg-purple-700 text-white hover:bg-purple-800'
                }`}
              >
                {isMember ? 'Joined ✓ (Leave)' : 'Join Community'}
              </button>
              </DragLiftCard>
            </StaggerItem>
          );
        })}
      </StaggeredGridReveal>
    </div>
  );
}
