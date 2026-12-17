export const MOCK_APPLICATIONS = [
  {
    id: 'app-ananya-1',
    programmeId: 'prog-skilling-ananya',
    memberId: 'member-ananya',
    stage: 'Sessions',
    attendance: 92,
    invited: true,
    appliedAt: '2026-10-05',
    certificateIssued: false,
    hired: false,
    placementDetails: null,
    outcomeCheckIn: null,
    outcomeVerified: false,
  },
  {
    id: 'app-meena-1',
    programmeId: 'prog-fintech-2',
    memberId: 'member-meena',
    stage: 'Screening',
    attendance: 0,
    invited: true,
    appliedAt: '2026-10-12',
    certificateIssued: false,
    hired: false,
    placementDetails: null,
    outcomeCheckIn: null,
    outcomeVerified: false,
  },
];

export const MOCK_INVITATIONS = [];

export const MOCK_CERTIFICATES = [
  {
    id: 'cert-rukmini-1',
    memberId: 'member-rukmini',
    programmeId: 'prog-skilling-ananya',
    programmeName: 'Digital Skilling Track',
    issuedAt: '2026-09-18',
    issuer: 'WOMEN CAREER & TechNova India',
  },
];

export const MOCK_NOTIFICATIONS = [
  {
    id: 'notif-1',
    type: 'Community',
    title: 'Welcome to WOMEN CAREER',
    message: 'Your lifelong career identity is active across 30+ communities.',
    targetRole: 'all',
    createdAt: '2026-10-15',
  },
  {
    id: 'notif-2',
    type: 'Programme',
    title: 'TechNova Product Returnship 2026 Open',
    message: '25 seats available for returning Product Managers.',
    targetRole: 'manager',
    createdAt: '2026-10-16',
  },
];

export const MOCK_REVIEW_QUEUE = [
  {
    id: 'rev-1',
    incomingName: 'Priya S.',
    incomingPhone: '+91 98450 11223',
    incomingEmail: 'p.sharma.blr@example.in',
    matchedMemberId: 'member-priya',
    reason: 'Phone number matches Priya Sharma (+91 98450 11223) but email differs. Held for manual review — no silent merge.',
    status: 'Pending Review',
  },
];
