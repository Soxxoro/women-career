export function maskPhone(phone = '') {
  if (!phone || phone.length < 6) return '***';
  return `${phone.slice(0, 4)} ••••• ${phone.slice(-3)}`;
}

export function maskEmail(email = '') {
  const [local, domain] = email.split('@');
  if (!domain) return '***';
  const visible = local.slice(0, 2);
  return `${visible}***@${domain}`;
}

/**
 * Deterministic, explainable rule-based opportunity recommendation engine.
 * Zero AI: every match is explained by explicit skill overlap, career stage, and break rules.
 */
export function getRecommendedOpportunities(member, programmes) {
  if (!member) return [];
  return programmes
    .map((prog) => {
      const matchingSkills = prog.requiredSkills.filter((skill) =>
        member.skills.some((ms) => ms.toLowerCase() === skill.toLowerCase())
      );
      const stageMatch =
        prog.targetCareerStage.toLowerCase() === member.careerStage.toLowerCase();
      const breakMatch =
        prog.targetCareerStage === 'Career Returner' ? member.careerBreak?.hasBreak : true;

      const score = matchingSkills.length * 30 + (stageMatch ? 40 : 0) + (breakMatch ? 20 : 0);

      const reasons = [];
      if (stageMatch) {
        reasons.push(`Career stage matches "${prog.targetCareerStage}"`);
      }
      if (matchingSkills.length > 0) {
        reasons.push(`Matching skills: ${matchingSkills.join(', ')}`);
      }
      if (prog.targetCareerStage === 'Career Returner' && member.careerBreak?.hasBreak) {
        reasons.push(`Eligible for ${prog.careerBreakDuration} career break returnship`);
      }

      return {
        programme: prog,
        matchingSkills,
        stageMatch,
        score,
        reasons,
      };
    })
    .filter((item) => item.score >= 30)
    .sort((a, b) => b.score - a.score);
}

/**
 * Duplicate detection using phone and email.
 * Exact match -> returns { status: 'exact', member }
 * Partial match (phone OR email) -> returns { status: 'unclear', member, reason }
 * No match -> returns { status: 'new' }
 */
export function detectDuplicateMember(phone, email, users) {
  const normPhone = (phone || '').replace(/\s+/g, '').trim();
  const normEmail = (email || '').toLowerCase().trim();

  const phoneMatch = users.find((u) => u.phone.replace(/\s+/g, '') === normPhone && normPhone);
  const emailMatch = users.find((u) => u.email.toLowerCase() === normEmail && normEmail);

  if (phoneMatch && emailMatch && phoneMatch.id === emailMatch.id) {
    return { status: 'exact', member: phoneMatch };
  }
  if (phoneMatch || emailMatch) {
    const matched = phoneMatch || emailMatch;
    return {
      status: 'unclear',
      member: matched,
      reason: phoneMatch
        ? 'Phone number matches existing profile, but email differs.'
        : 'Email matches existing profile, but phone number differs.',
    };
  }
  return { status: 'new' };
}

export function downloadCertificate(cert, memberName) {
  const svgContent = `<svg xmlns="http://www.w3.org/2000/svg" width="900" height="620" viewBox="0 0 900 620">
  <rect width="900" height="620" fill="#FAF5EF"/>
  <rect x="24" y="24" width="852" height="572" fill="none" stroke="#55263D" stroke-width="3"/>
  <rect x="34" y="34" width="832" height="552" fill="none" stroke="#C69B68" stroke-width="1.5"/>
  <text x="450" y="95" text-anchor="middle" font-family="Georgia, serif" font-size="20" fill="#A64F6B" letter-spacing="4">WOMEN CAREER</text>
  <text x="450" y="150" text-anchor="middle" font-family="Georgia, serif" font-size="42" fill="#55263D" font-weight="bold">Certificate of Completion</text>
  <text x="450" y="210" text-anchor="middle" font-family="sans-serif" font-size="16" fill="#5C4B53">This certifies that</text>
  <text x="450" y="270" text-anchor="middle" font-family="Georgia, serif" font-size="38" fill="#30252B" font-style="italic">${memberName}</text>
  <text x="450" y="325" text-anchor="middle" font-family="sans-serif" font-size="16" fill="#5C4B53">has successfully completed the programme</text>
  <text x="450" y="375" text-anchor="middle" font-family="Georgia, serif" font-size="26" fill="#55263D" font-weight="bold">${cert.programmeName}</text>
  <text x="450" y="435" text-anchor="middle" font-family="sans-serif" font-size="14" fill="#5C4B53">Issued by ${cert.issuer} on ${cert.issuedAt}</text>
  <text x="450" y="520" text-anchor="middle" font-family="Georgia, serif" font-size="13" fill="#C69B68">One Identity. Every Opportunity. A Lifetime of Growth.</text>
</svg>`;
  const blob = new Blob([svgContent], { type: 'image/svg+xml;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `WOMEN-CAREER-Certificate-${memberName.replace(/\s+/g, '-')}.svg`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
