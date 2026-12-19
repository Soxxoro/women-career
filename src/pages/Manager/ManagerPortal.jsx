import React, { useState } from 'react';
import { Plus, Send, Award, CheckCircle, ShieldAlert } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { maskEmail, maskPhone } from '../../utils/helpers';
import { PROGRAMME_STAGES } from '../../data/mockProgrammes';
import { NumberOdometer, SwipeActionRow, DeleteCollapse, StaggerContainer, StaggerItem, AnimatedCard } from '../../animations';

export function ManagerPortal() {
  const {
    users,
    programmes,
    applications,
    invitations,
    reviewQueue,
    createProgramme,
    sendInvitation,
    updateApplicationStage,
    updateAttendance,
    issueCertificate,
    verifyOutcome,
    resolveReviewItem,
  } = useApp();

  const [selectedProgId, setSelectedProgId] = useState(programmes[0]?.id || '');
  const [stageFilter, setStageFilter] = useState('All');
  const [showCreate, setShowCreate] = useState(false);
  const [newProg, setNewProg] = useState({
    name: 'Product Returnship Cohort II',
    partnerId: 'partner-1',
    partnerName: 'TechNova India',
    targetCareerStage: 'Career Returner',
    requiredSkills: 'Product Management, Product Analytics',
    careerBreakDuration: '1–5 years',
    seats: 20,
    deadline: '2026-11-30',
    description: 'Structured 12-week returnship for returning women product leaders.',
  });

  const shortlistedCount = applications.filter((a) =>
    ['Screening', 'Interview', 'Sessions'].includes(a.stage)
  ).length;
  const completedCount = applications.filter((a) => a.stage === 'Completed').length;
  const placedCount = applications.filter((a) => a.stage === 'Placed').length;

  const filteredMembers = users.filter((u) =>
    stageFilter === 'All' ? true : u.careerStage === stageFilter
  );

  const handleCreate = (e) => {
    e.preventDefault();
    const created = createProgramme({
      ...newProg,
      requiredSkills: newProg.requiredSkills.split(',').map((s) => s.trim()),
      startDate: '2026-12-01',
      endDate: '2027-02-28',
    });
    setSelectedProgId(created.id);
    setShowCreate(false);
  };

  return (
    <div className="wc-container py-10 space-y-10">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-[#B98B78] font-semibold">
            Programme Manager Portal
          </p>
          <h1 className="font-page-manager text-4xl font-bold mt-1 text-[#302A2B]">
            National Operations & Returnships
          </h1>
        </div>
        <button
          onClick={() => setShowCreate(!showCreate)}
          className="px-5 py-3 rounded-full bg-[#302A2B] text-white text-sm font-semibold inline-flex items-center gap-2 hover:bg-[#B98B78] transition-colors self-start"
        >
          <Plus className="w-4 h-4" /> Create Returnship Programme
        </button>
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {[
          { label: 'Total Members', val: users.length },
          { label: 'Active Programmes', val: programmes.length },
          { label: 'Applications', val: applications.length },
          { label: 'Shortlisted', val: shortlistedCount },
          { label: 'Completed', val: completedCount },
          { label: 'Placed', val: placedCount },
        ].map((m) => (
          <div
            key={m.label}
            className="p-5 wc-card"
          >
            <div className="text-3xl font-bold text-[#30283A]">
              <NumberOdometer value={m.val} />
            </div>
            <p className="text-xs uppercase tracking-wider text-[#62596B] mt-1 font-semibold">
              {m.label}
            </p>
          </div>
        ))}
      </div>

      {/* Create Programme Form */}
      {showCreate && (
        <form
          onSubmit={handleCreate}
          className="p-7 wc-card grid grid-cols-1 md:grid-cols-2 gap-4"
        >
          <input
            required
            value={newProg.name}
            onChange={(e) => setNewProg({ ...newProg, name: e.target.value })}
            placeholder="Programme Name"
            className="px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-slate-900 text-sm font-medium placeholder:text-slate-400"
          />
          <select
            value={newProg.targetCareerStage}
            onChange={(e) => setNewProg({ ...newProg, targetCareerStage: e.target.value })}
            className="px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-slate-900 text-sm font-medium"
          >
            <option>Career Returner</option>
            <option>Student</option>
            <option>Early Career</option>
            <option>Entrepreneur</option>
          </select>
          <input
            value={newProg.requiredSkills}
            onChange={(e) => setNewProg({ ...newProg, requiredSkills: e.target.value })}
            placeholder="Required Skills (comma separated)"
            className="px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-slate-900 text-sm font-medium placeholder:text-slate-400"
          />
          <input
            type="number"
            value={newProg.seats}
            onChange={(e) => setNewProg({ ...newProg, seats: Number(e.target.value) })}
            placeholder="Seats"
            className="px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-slate-900 text-sm font-medium placeholder:text-slate-400"
          />
          <div className="md:col-span-2 flex justify-end gap-3">
            <button
              type="button"
              onClick={() => setShowCreate(false)}
              className="px-5 py-2 rounded-full bg-white border border-slate-300 text-slate-800 text-sm font-semibold hover:bg-slate-100 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-2 rounded-full bg-purple-700 text-white text-sm font-semibold hover:bg-purple-800 transition-colors"
            >
              Save Programme
            </button>
          </div>
        </form>
      )}

      {/* Member Targeting & Invitations */}
      <section className="p-7 wc-card space-y-5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h2 className="font-page-manager text-2xl font-bold text-slate-900">
              Member Targeting & Consent Check
            </h2>
            <p className="text-xs text-slate-600 mt-0.5">
              Phone & email are masked for privacy. Only consented members can be invited.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <select
              value={selectedProgId}
              onChange={(e) => setSelectedProgId(e.target.value)}
              className="px-3 py-2 rounded-xl border border-slate-200 bg-white text-slate-900 text-xs font-medium"
            >
              {programmes.map((p) => (
                <option key={p.id} value={p.id}>
                  Invite to: {p.name}
                </option>
              ))}
            </select>
            <select
              value={stageFilter}
              onChange={(e) => setStageFilter(e.target.value)}
              className="px-3 py-2 rounded-xl border border-slate-200 bg-white text-slate-900 text-xs font-medium"
            >
              <option value="All">All Career Stages</option>
              <option value="Career Returner">Career Returner</option>
              <option value="Student">Student</option>
              <option value="Early Career">Early Career</option>
              <option value="Entrepreneur">Entrepreneur</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-xs uppercase tracking-wider text-slate-600">
                <th className="py-3 pr-4">Member</th>
                <th className="py-3 pr-4">Stage & Break</th>
                <th className="py-3 pr-4">Masked Contact</th>
                <th className="py-3 pr-4">Consent</th>
                <th className="py-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {filteredMembers.map((m) => {
                const invited = invitations.some(
                  (i) => i.programmeId === selectedProgId && i.memberId === m.id
                );
                return (
                  <tr key={m.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="py-3.5 pr-4 font-semibold text-slate-900">{m.name}</td>
                    <td className="py-3.5 pr-4 text-xs text-slate-700">
                      {m.careerStage}
                      {m.careerBreak?.hasBreak ? ` (${m.careerBreak.durationYears}y break)` : ''}
                    </td>
                    <td className="py-3.5 pr-4 text-xs font-mono text-slate-700">
                      {maskPhone(m.phone)} · {maskEmail(m.email)}
                    </td>
                    <td className="py-3.5 pr-4 text-xs">
                      {m.consent.programmeInvites ? (
                        <span className="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 font-semibold">
                          Consented
                        </span>
                      ) : (
                        <span className="px-2.5 py-1 rounded-full bg-rose-50 text-rose-700 border border-rose-200 font-semibold">
                          Opted Out
                        </span>
                      )}
                    </td>
                    <td className="py-3.5 text-right">
                      <button
                        disabled={!m.consent.programmeInvites || invited}
                        onClick={() => sendInvitation(selectedProgId, m.id)}
                        className={`px-3.5 py-1.5 rounded-full text-xs font-semibold inline-flex items-center gap-1.5 transition-colors ${
                          invited
                            ? 'bg-purple-50 text-purple-800 border border-purple-200'
                            : !m.consent.programmeInvites
                            ? 'bg-slate-100 text-slate-400 cursor-not-allowed'
                            : 'bg-purple-700 text-white hover:bg-purple-800'
                        }`}
                      >
                        <Send className="w-3 h-3" />
                        {invited ? 'Invited' : 'Send Invite'}
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      {/* Application Management */}
      <section className="p-7 wc-card space-y-5">
        <h2 className="font-page-manager text-2xl font-bold text-slate-900">
          Application Pipeline, Attendance & Certificates
        </h2>
        <div className="space-y-3">
          {applications.map((app) => {
            const member = users.find((u) => u.id === app.memberId);
            const prog = programmes.find((p) => p.id === app.programmeId);
            return (
              <SwipeActionRow
                key={app.id}
                actions={[
                  {
                    label: 'Shortlist',
                    variant: 'primary',
                    onClick: () => updateApplicationStage(app.id, 'Screening'),
                  },
                  {
                    label: 'Complete',
                    onClick: () => issueCertificate(app.id),
                  },
                ]}
              >
                <div className="p-5 rounded-2xl bg-slate-50/70 border border-slate-200 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                  <div>
                    <p className="text-xs font-semibold text-purple-700">{prog?.name}</p>
                    <h4 className="font-page-manager text-xl font-bold text-slate-900">{member?.name}</h4>
                    <p className="text-xs text-slate-600">
                      {maskEmail(member?.email)} · Applied {app.appliedAt}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <select
                      value={app.stage}
                      onChange={(e) => updateApplicationStage(app.id, e.target.value)}
                      className="px-3 py-1.5 rounded-xl border border-slate-200 bg-white text-slate-900 text-xs font-semibold"
                    >
                      {PROGRAMME_STAGES.map((st) => (
                        <option key={st} value={st}>
                          {st}
                        </option>
                      ))}
                    </select>

                    <div className="flex items-center gap-1.5 text-xs text-slate-700 font-medium">
                      <span>Attendance %:</span>
                      <input
                        type="number"
                        min="0"
                        max="100"
                        value={app.attendance}
                        onChange={(e) => updateAttendance(app.id, e.target.value)}
                        className="w-16 px-2 py-1 rounded-lg border border-slate-200 bg-white text-slate-900 text-xs"
                      />
                    </div>

                    <button
                      disabled={app.certificateIssued}
                      onClick={() => issueCertificate(app.id)}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-semibold inline-flex items-center gap-1.5 transition-colors ${
                        app.certificateIssued
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                          : 'bg-purple-700 text-white hover:bg-purple-800'
                      }`}
                    >
                      <Award className="w-3.5 h-3.5" />
                      {app.certificateIssued ? 'Certified' : 'Issue Certificate'}
                    </button>

                    {app.outcomeCheckIn && !app.outcomeVerified && (
                      <button
                        onClick={() => verifyOutcome(app.id)}
                        className="px-3.5 py-1.5 rounded-full bg-purple-700 text-white text-xs font-semibold inline-flex items-center gap-1 hover:bg-purple-800"
                      >
                        <CheckCircle className="w-3.5 h-3.5" /> Verify 3-Mo Outcome
                      </button>
                    )}
                  </div>
                </div>
              </SwipeActionRow>
            );
          })}
        </div>
      </section>

      {/* Manual Identity Review Queue */}
      {reviewQueue.length > 0 && (
        <section className="p-7 wc-card space-y-4">
          <h2 className="font-page-manager text-2xl font-bold flex items-center gap-2 text-slate-900">
            <ShieldAlert className="w-5 h-5 text-purple-700" /> Manual Identity Review Queue
          </h2>
          {reviewQueue.map((item) => (
            <DeleteCollapse key={item.id}>
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="text-xs space-y-1">
                  <p className="font-bold text-sm text-slate-900">{item.incomingName}</p>
                  <p className="text-slate-700">{item.reason}</p>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => resolveReviewItem(item.id, 'Merged')}
                    className="px-3.5 py-1.5 rounded-full bg-purple-700 text-white text-xs font-semibold hover:bg-purple-800"
                  >
                    Approve Merge
                  </button>
                  <button
                    onClick={() => resolveReviewItem(item.id, 'Dismissed')}
                    className="px-3.5 py-1.5 rounded-full bg-white border border-slate-300 text-slate-800 text-xs font-semibold hover:bg-slate-100"
                  >
                    Keep Separate
                  </button>
                </div>
              </div>
            </DeleteCollapse>
          ))}
        </section>
      )}
    </div>
  );
}
