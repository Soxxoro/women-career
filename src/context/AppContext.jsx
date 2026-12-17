import React, { createContext, useContext, useState, useEffect } from 'react';
import { MOCK_USERS } from '../data/mockUsers';
import { MOCK_PROGRAMMES } from '../data/mockProgrammes';
import { MOCK_COMMUNITIES } from '../data/mockCommunities';
import { MOCK_MENTORS, MOCK_MENTORSHIP_CONNECTIONS } from '../data/mockMentors';
import {
  MOCK_APPLICATIONS,
  MOCK_INVITATIONS,
  MOCK_CERTIFICATES,
  MOCK_NOTIFICATIONS,
  MOCK_REVIEW_QUEUE,
} from '../data/mockApplications';

const STORAGE_KEY = 'wc_app_state_v1';

const getInitialState = () => {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved) {
    try {
      return JSON.parse(saved);
    } catch {
      // fallback to seed
    }
  }
  return {
    users: MOCK_USERS,
    programmes: MOCK_PROGRAMMES,
    communities: MOCK_COMMUNITIES,
    mentors: MOCK_MENTORS,
    mentorships: MOCK_MENTORSHIP_CONNECTIONS,
    applications: MOCK_APPLICATIONS,
    invitations: MOCK_INVITATIONS,
    certificates: MOCK_CERTIFICATES,
    notifications: MOCK_NOTIFICATIONS,
    reviewQueue: MOCK_REVIEW_QUEUE,
  };
};

const AppContext = createContext();

export function AppProvider({ children }) {
  const [state, setState] = useState(getInitialState);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  const addNotification = (notif) => {
    setState((prev) => ({
      ...prev,
      notifications: [
        {
          id: `notif-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          createdAt: new Date().toISOString().slice(0, 10),
          ...notif,
        },
        ...prev.notifications,
      ],
    }));
  };

  const dismissNotification = (id) => {
    setState((prev) => ({
      ...prev,
      notifications: prev.notifications.filter((n) => n.id !== id),
    }));
  };

  const updateMemberProfile = (memberId, updates) => {
    setState((prev) => ({
      ...prev,
      users: prev.users.map((u) => (u.id === memberId ? { ...u, ...updates } : u)),
    }));
    addNotification({
      type: 'Profile',
      title: 'Profile Updated',
      message: 'Your lifelong career identity has been saved.',
      targetRole: 'member',
    });
  };

  const createProgramme = (programme) => {
    const newProg = {
      ...programme,
      id: `prog-${Date.now()}`,
      stages: ['Applied', 'Screening', 'Interview', 'Sessions', 'Completed', 'Placed'],
      status: 'Active',
    };
    setState((prev) => ({
      ...prev,
      programmes: [newProg, ...prev.programmes],
    }));
    addNotification({
      type: 'Programme',
      title: `Created: ${newProg.name}`,
      message: 'Programme is now open for member targeting and invitations.',
      targetRole: 'manager',
    });
    return newProg;
  };

  const sendInvitation = (programmeId, memberId) => {
    const exists = state.invitations.some(
      (i) => i.programmeId === programmeId && i.memberId === memberId
    );
    if (exists) return;

    const prog = state.programmes.find((p) => p.id === programmeId);
    const member = state.users.find((u) => u.id === memberId);

    setState((prev) => ({
      ...prev,
      invitations: [
        {
          id: `inv-${Date.now()}`,
          programmeId,
          memberId,
          status: 'Sent',
          sentAt: new Date().toISOString().slice(0, 10),
        },
        ...prev.invitations,
      ],
    }));
    addNotification({
      type: 'Invitation',
      title: `Invitation Sent to ${member?.name || 'Member'}`,
      message: `Invited to ${prog?.name || 'Programme'}.`,
      targetRole: 'all',
    });
  };

  const applyToProgramme = (programmeId, memberId) => {
    const exists = state.applications.some(
      (a) => a.programmeId === programmeId && a.memberId === memberId
    );
    if (exists) return;

    const prog = state.programmes.find((p) => p.id === programmeId);
    setState((prev) => ({
      ...prev,
      invitations: prev.invitations.map((inv) =>
        inv.programmeId === programmeId && inv.memberId === memberId
          ? { ...inv, status: 'Accepted' }
          : inv
      ),
      applications: [
        {
          id: `app-${Date.now()}`,
          programmeId,
          memberId,
          stage: 'Applied',
          attendance: 0,
          invited: true,
          appliedAt: new Date().toISOString().slice(0, 10),
          certificateIssued: false,
          hired: false,
          placementDetails: null,
          outcomeCheckIn: null,
          outcomeVerified: false,
        },
        ...prev.applications,
      ],
    }));
    addNotification({
      type: 'Application',
      title: `Application Submitted`,
      message: `Applied to ${prog?.name || 'Programme'} using your existing WOMEN CAREER identity.`,
      targetRole: 'all',
    });
  };

  const updateApplicationStage = (applicationId, newStage) => {
    setState((prev) => ({
      ...prev,
      applications: prev.applications.map((a) =>
        a.id === applicationId ? { ...a, stage: newStage } : a
      ),
    }));
    addNotification({
      type: 'Stage Update',
      title: `Application moved to ${newStage}`,
      message: 'Shared across Member, Manager, and Partner portals.',
      targetRole: 'all',
    });
  };

  const updateAttendance = (applicationId, attendance) => {
    setState((prev) => ({
      ...prev,
      applications: prev.applications.map((a) =>
        a.id === applicationId ? { ...a, attendance: Number(attendance) } : a
      ),
    }));
  };

  const issueCertificate = (applicationId) => {
    const app = state.applications.find((a) => a.id === applicationId);
    if (!app) return;
    const prog = state.programmes.find((p) => p.id === app.programmeId);
    const member = state.users.find((u) => u.id === app.memberId);

    const newCert = {
      id: `cert-${Date.now()}`,
      memberId: app.memberId,
      programmeId: app.programmeId,
      programmeName: prog?.name || 'Returnship Programme',
      issuedAt: new Date().toISOString().slice(0, 10),
      issuer: `WOMEN CAREER & ${prog?.partnerName || 'Partner'}`,
    };

    setState((prev) => ({
      ...prev,
      applications: prev.applications.map((a) =>
        a.id === applicationId ? { ...a, stage: 'Completed', certificateIssued: true } : a
      ),
      certificates: [newCert, ...prev.certificates],
      users: prev.users.map((u) =>
        u.id === app.memberId
          ? {
              ...u,
              timeline: [
                ...u.timeline,
                {
                  id: `tl-${Date.now()}`,
                  date: new Date().toISOString().slice(0, 4),
                  title: `Completed ${prog?.name}`,
                  category: 'Returnship',
                  description: 'Graduated with verified certificate of completion.',
                  status: 'Completed',
                },
              ],
            }
          : u
      ),
    }));

    addNotification({
      type: 'Certificate',
      title: `Certificate Issued to ${member?.name}`,
      message: `${prog?.name} completion recorded on her lifelong timeline.`,
      targetRole: 'all',
    });
  };

  const markCandidateHired = (applicationId, roleTitle, companyName) => {
    setState((prev) => ({
      ...prev,
      applications: prev.applications.map((a) =>
        a.id === applicationId
          ? {
              ...a,
              stage: 'Placed',
              hired: true,
              placementDetails: {
                roleTitle,
                companyName,
                hiredAt: new Date().toISOString().slice(0, 10),
              },
            }
          : a
      ),
    }));
    addNotification({
      type: 'Hiring',
      title: `Candidate Placed at ${companyName}`,
      message: `Hired as ${roleTitle}. 3-month employment check-in scheduled.`,
      targetRole: 'all',
    });
  };

  const submitOutcomeCheckIn = (applicationId, responseText) => {
    setState((prev) => ({
      ...prev,
      applications: prev.applications.map((a) =>
        a.id === applicationId
          ? {
              ...a,
              outcomeCheckIn: {
                status: 'Reported',
                response: responseText,
                submittedAt: new Date().toISOString().slice(0, 10),
              },
            }
          : a
      ),
    }));
    addNotification({
      type: 'Outcome',
      title: '3-Month Check-In Recorded',
      message: 'Member reported outcome is ready for partner/manager verification.',
      targetRole: 'all',
    });
  };

  const verifyOutcome = (applicationId) => {
    setState((prev) => ({
      ...prev,
      applications: prev.applications.map((a) =>
        a.id === applicationId ? { ...a, outcomeVerified: true } : a
      ),
    }));
    addNotification({
      type: 'Verified',
      title: 'Employment Outcome Verified',
      message: '3-month retention milestone verified.',
      targetRole: 'all',
    });
  };

  const toggleCommunityMembership = (memberId, communityName) => {
    setState((prev) => ({
      ...prev,
      users: prev.users.map((u) => {
        if (u.id !== memberId) return u;
        const exists = u.communities.includes(communityName);
        return {
          ...u,
          communities: exists
            ? u.communities.filter((c) => c !== communityName)
            : [...u.communities, communityName],
        };
      }),
    }));
  };

  const requestMentorship = (mentorId, memberId, focus) => {
    const mentor = state.mentors.find((m) => m.id === mentorId);
    const member = state.users.find((u) => u.id === memberId);
    if (!mentor || !member) return;

    setState((prev) => ({
      ...prev,
      mentorships: [
        {
          id: `mc-${Date.now()}`,
          mentorId,
          mentorName: mentor.name,
          menteeId: memberId,
          menteeName: member.name,
          status: 'Active',
          startedAt: new Date().toISOString().slice(0, 10),
          focus: focus || mentor.expertise[0],
          history: [`Connected on ${new Date().toISOString().slice(0, 10)}`],
        },
        ...prev.mentorships,
      ],
    }));
    addNotification({
      type: 'Mentorship',
      title: `Connected with ${mentor.name}`,
      message: `Mentorship focus: ${focus || mentor.expertise[0]}`,
      targetRole: 'member',
    });
  };

  const resolveReviewItem = (reviewId, action) => {
    setState((prev) => ({
      ...prev,
      reviewQueue: prev.reviewQueue.filter((r) => r.id !== reviewId),
    }));
    addNotification({
      type: 'Identity Review',
      title: `Review ${action}`,
      message: 'Manual identity review queue updated.',
      targetRole: 'manager',
    });
  };

  const resetDemoData = () => {
    localStorage.removeItem(STORAGE_KEY);
    setState(getInitialState());
  };

  return (
    <AppContext.Provider
      value={{
        ...state,
        addNotification,
        dismissNotification,
        updateMemberProfile,
        createProgramme,
        sendInvitation,
        applyToProgramme,
        updateApplicationStage,
        updateAttendance,
        issueCertificate,
        markCandidateHired,
        submitOutcomeCheckIn,
        verifyOutcome,
        toggleCommunityMembership,
        requestMentorship,
        resolveReviewItem,
        resetDemoData,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => useContext(AppContext);
