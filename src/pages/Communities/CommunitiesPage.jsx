import React from 'react';
import { Users, Calendar, MessageSquare } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { useAuth } from '../../context/AuthContext';
import { NumberOdometer, DragLiftCard } from '../../animations';

export function CommunitiesPage() {
  const { communities, users, toggleCommunityMembership } = useApp();
  const { currentAccount } = useAuth();
  const activeMember = users.find((u) => u.id === currentAccount?.userId) || users[0];

  return (
    <div className="wc-container py-10 space-y-10">
      <div className="max-w-3xl space-y-2">
        <p className="text-xs uppercase tracking-[0.2em] text-[#A64F6B] font-semibold">
          30+ Professional Communities
        </p>
        <h1 className="font-page-communities text-4xl sm:text-5xl font-bold text-[#202B3C] dark:text-white">
          Discover Your Circles
        </h1>
        <p className="text-sm sm:text-base text-[#5C4B53] dark:text-[#D9A6B5]">
          Belong to multiple communities simultaneously—your single WOMEN CAREER identity connects you across every stage.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {communities.map((comm) => {
          const isMember = activeMember?.communities?.includes(comm.name);
          return (
            <DragLiftCard
              key={comm.id}
              className="p-6 rounded-3xl bg-white dark:bg-[#251920] border border-[#55263D]/15 flex flex-col justify-between gap-5"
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
                <h3 className="font-editorial text-2xl font-bold">{comm.name}</h3>
                <p className="text-xs text-[#5C4B53] dark:text-[#D9A6B5] leading-relaxed">
                  {comm.description}
                </p>
                <div className="pt-2 text-xs text-[#30252B] dark:text-[#FAF5EF] flex items-center gap-2">
                  <Calendar className="w-3.5 h-3.5 text-[#C69B68]" />
                  <span>{comm.upcomingEvent}</span>
                </div>
                {comm.discussions.length > 0 && (
                  <div className="p-3 rounded-xl bg-[#FAF5EF] dark:bg-[#1A1116] text-xs space-y-1">
                    <p className="font-semibold flex items-center gap-1.5 text-[#55263D] dark:text-[#C69B68]">
                      <MessageSquare className="w-3 h-3" /> Latest Discussion
                    </p>
                    <p className="text-[#5C4B53] dark:text-[#D9A6B5]">
                      {comm.discussions[0].title} ({comm.discussions[0].replies} replies)
                    </p>
                  </div>
                )}
              </div>

              <button
                onClick={() => toggleCommunityMembership(activeMember.id, comm.name)}
                className={`w-full py-2.5 rounded-full text-xs font-semibold transition-colors ${
                  isMember
                    ? 'bg-[#F3DDE2] text-[#55263D] hover:bg-[#D9A6B5]'
                    : 'bg-[#55263D] text-white hover:bg-[#A64F6B]'
                }`}
              >
                {isMember ? 'Joined ✓ (Leave)' : 'Join Community'}
              </button>
            </DragLiftCard>
          );
        })}
      </div>
    </div>
  );
}
