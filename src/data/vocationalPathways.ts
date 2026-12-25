import type { OfficialPathwayReference } from '@/types';

// Static, verifiable reference information about India's real vocational & academic pathways.
// Clearly separated from Gemini AI outputs. No fabricated scheme names or guaranteed salary claims.
export const OFFICIAL_PATHWAYS: OfficialPathwayReference[] = [
  {
    id: 'pathway-btech',
    title: 'Traditional Degree (B.Tech / B.E. / B.Sc / B.Voc)',
    pathwayType: 'Traditional Degree',
    governingBody: 'AICTE / UGC (Ministry of Education)',
    officialPortalLabel: 'AICTE & SWAYAM',
    officialPortalUrl: 'https://www.aicte-india.org/',
    entryRequirement: 'Class 12 (stream-dependent) or lateral entry after Polytechnic Diploma',
    typicalDuration: '3–4 years',
    handsOnRatio: 40,
    costGuidance:
      'Government colleges and central/state universities typically charge substantially lower tuition than private institutions. Scholarships may be available on the National Scholarship Portal — verify official fee structures.',
    mobilityPath:
      'Opens pathways to industry roles, M.Tech/MBA/postgraduate study, research, and competitive exams. Under NCrF, credits earned in recognized programs can support lifelong learning.',
    bestFor:
      'Students who enjoy structured theory combined with labs, deeper mathematical/conceptual study, and have the timeline for a 3–4 year program.',
    keySkills: ['Foundational Theory', 'Analytical Thinking', 'Project Engineering', 'Technical Communication'],
    strengths: [
      'Widely recognized credential for engineering, research, and corporate recruitment',
      'Strong exposure to theoretical foundations and peer ecosystems',
      'Supports direct eligibility for postgraduate degrees and public-sector exams',
    ],
    considerations: [
      'Longer duration before entering full-time work compared to ITI/short-term skilling',
      'Private institution fees can be significant; self-built practical skills are still essential',
    ],
    familyDiscussionQuestions: [
      'Are we comparing government/state colleges alongside private options for affordability?',
      'Will the student also build practical projects and internships during the degree?',
      'If Class 12 scores or budget are tight, could a Diploma + lateral entry route be smarter?',
    ],
  },
  {
    id: 'pathway-diploma',
    title: 'Polytechnic Diploma (Engineering & Applied Tech)',
    pathwayType: 'Polytechnic Diploma',
    governingBody: 'AICTE / State Boards of Technical Education',
    officialPortalLabel: 'AICTE Portal',
    officialPortalUrl: 'https://www.aicte-india.org/',
    entryRequirement: 'Class 10 (typical 3-year) or Class 12 / ITI (lateral entry options vary by state)',
    typicalDuration: '2–3 years',
    handsOnRatio: 70,
    costGuidance:
      'Government polytechnics generally offer low-fee technical education compared to private 4-year degrees. Verify state-specific admission portals and reservation/scholarship rules.',
    mobilityPath:
      'Diploma holders can enter technician/junior engineer roles OR pursue lateral entry into 2nd year of B.Tech/B.E. under applicable AICTE and state rules — showing strong vertical mobility.',
    bestFor:
      'Students who prefer practical labs, workshops, and applied engineering right after Class 10 or Class 12 without closing the door to a future degree.',
    keySkills: ['Applied Engineering Labs', 'CAD / Equipment Operation', 'Troubleshooting', 'Safety Standards'],
    strengths: [
      'Stronger practical lab focus than purely theoretical tracks',
      'Faster route into technical jobs or apprenticeship training',
      'Retains clear lateral-entry path to a B.Tech/B.E. degree later',
    ],
    considerations: [
      'Some employers still ask for a degree for senior management or R&D roles',
      'Quality of lab infrastructure varies across institutions — inspect workshops when choosing',
    ],
    familyDiscussionQuestions: [
      'Does a practical 3-year Diploma followed by work or lateral-entry B.Tech reduce financial pressure?',
      'Is the chosen branch supported by good labs and local industry internships?',
    ],
  },
  {
    id: 'pathway-iti',
    title: 'ITI (Craftsmen Training Scheme — CTS)',
    pathwayType: 'ITI (CTS)',
    governingBody: 'DGT (Directorate General of Training) / NCVET',
    officialPortalLabel: 'DGT & NCVET',
    officialPortalUrl: 'https://dgt.gov.in/',
    entryRequirement: 'Typically Class 8 or Class 10 depending on trade',
    typicalDuration: '1–2 years',
    handsOnRatio: 85,
    costGuidance:
      'Government ITIs are among the most affordable structured technical education routes in India. Confirm trade-specific fees with your state DGT/NCVT MIS portal.',
    mobilityPath:
      'Graduates earn a National Trade Certificate (NTC) and can progress into NAPS apprenticeships (NAC), Polytechnic Diploma lateral entry (state rules apply), or self-employment/MSME trades.',
    bestFor:
      'Hands-on learners eager to master practical trades (electrical, electronics, fitter, COPA, solar, mechanic, etc.) quickly and affordably.',
    keySkills: ['Core Trade Practice', 'Tool & Machine Safety', 'Diagnostics & Maintenance', 'Workshop Discipline'],
    strengths: [
      'High hands-on workshop exposure and low tuition at government ITIs',
      'Recognized national certification aligned with NSQF',
      'Strong foundation for entrepreneurship, service centers, and manufacturing jobs',
    ],
    considerations: [
      'Social stigma in some families — though skilled trades are essential across modern industries',
      'Continuous upskilling (e.g., EV, automation, digital tools) boosts long-term career flexibility',
    ],
    familyDiscussionQuestions: [
      'Which trade matches real regional demand (solar, electrical, EV, IT support, automation)?',
      'How can we combine ITI with an apprenticeship or future Diploma for long-term growth?',
    ],
  },
  {
    id: 'pathway-naps',
    title: 'Apprenticeship Training (NAPS — Earn While You Learn)',
    pathwayType: 'Apprenticeship (NAPS)',
    governingBody: 'MSDE / NSDC (Apprenticeship India)',
    officialPortalLabel: 'Apprenticeship India',
    officialPortalUrl: 'https://www.apprenticeshipindia.gov.in/',
    entryRequirement: 'Varies by trade/sector (school pass-outs, ITI, Diploma, or Graduates)',
    typicalDuration: '6 months – 3 years (program-dependent)',
    handsOnRatio: 90,
    costGuidance:
      'Apprenticeship programs are structured around on-the-job training where eligible apprentices receive a stipend under official rules rather than paying college tuition.',
    mobilityPath:
      'Builds verified workplace experience and recognized competency credentials aligned with NSQF/NCrF, supporting full-time roles or further vocational qualifications.',
    bestFor:
      'Students who learn best directly in real workplaces and families prioritizing early practical experience and financial relief.',
    keySkills: ['On-the-Job Execution', 'Workplace Safety', 'Team Coordination', 'Industry Standards'],
    strengths: [
      'Direct exposure to real machines, processes, and mentors',
      'Reduces financial burden through stipend-supported practical learning',
      'Helps build a genuine work portfolio early in one’s career',
    ],
    considerations: [
      'Training quality depends heavily on the host establishment — verify registration on the official portal',
      'Should be paired with ongoing conceptual learning to avoid skill plateaus',
    ],
    familyDiscussionQuestions: [
      'Is the employer officially registered on Apprenticeship India with a clear training syllabus?',
      'Will the apprentice receive recognized certification and mentorship?',
    ],
  },
  {
    id: 'pathway-sidh',
    title: 'NSQF Skill Certifications & Digital Micro-Credentials',
    pathwayType: 'Skill Certification',
    governingBody: 'MSDE / NCVET / Skill India Digital Hub (SIDH)',
    officialPortalLabel: 'Skill India Digital Hub',
    officialPortalUrl: 'https://www.skillindiadigital.gov.in/',
    entryRequirement: 'Open to diverse learners (course-specific prerequisites)',
    typicalDuration: 'Few weeks to 12 months',
    handsOnRatio: 75,
    costGuidance:
      'Many foundational modules on Skill India Digital Hub, SWAYAM, and NPTEL are free to learn; assessment/certification fees vary by program. Always check official portals.',
    mobilityPath:
      'Supports modular, flexible upskilling alongside school, ITI, Diploma, or B.Tech. NSQF-aligned credentials integrate with India’s National Credit Framework (NCrF) ecosystem.',
    bestFor:
      'Any student wanting to add job-relevant digital, AI, green-energy, communication, or trade-specific skills alongside their primary qualification.',
    keySkills: ['Digital Literacy', 'Targeted Tool Proficiency', 'Applied Micro-Projects', 'Continuous Learning'],
    strengths: [
      'Flexible, low-cost way to test interests before committing years',
      'Great bridge to upgrade traditional degrees or ITI/Diploma skills',
      'Digital portability through official platforms and DigiLocker integration',
    ],
    considerations: [
      'Short certificates complement — rather than automatically replace — deeper foundational education',
      'Choose verified NCVET/SIDH/SWAYAM/NPTEL courses over unverified paid ads',
    ],
    familyDiscussionQuestions: [
      'Does this certification align with NCVET/NSQF or a recognized university platform?',
      'Will the student complete a real project demonstrating the skill learned?',
    ],
  },
];

export const OFFICIAL_RESOURCES = [
  {
    name: 'NCVET',
    full: 'National Council for Vocational Education and Training',
    url: 'https://ncvet.gov.in/',
    note: 'Apex regulator for vocational education standards, awarding bodies, and NSQF quality.',
  },
  {
    name: 'DGT',
    full: 'Directorate General of Training',
    url: 'https://dgt.gov.in/',
    note: 'Oversees ITIs, Craftsmen Training Scheme (CTS), and long-term vocational training.',
  },
  {
    name: 'Skill India Digital Hub',
    full: 'India’s DPI for Skilling & Employment',
    url: 'https://www.skillindiadigital.gov.in/',
    note: 'Verified courses, learner profiles, schemes, and digital skill credentials.',
  },
  {
    name: 'Apprenticeship India',
    full: 'National Apprenticeship Promotion Scheme (NAPS)',
    url: 'https://www.apprenticeshipindia.gov.in/',
    note: 'Official portal for earn-while-you-learn on-the-job apprenticeship training.',
  },
  {
    name: 'SWAYAM / NPTEL',
    full: 'Free Online Academic & Technical Learning',
    url: 'https://swayam.gov.in/',
    note: 'Government-backed courses from Indian universities & IITs for foundational mastery.',
  },
];

export const PATHWAY_COMPARISON_METRICS = [
  { metric: 'Hands-On Focus', BTech: 40, Diploma: 70, ITI: 85, NAPS: 90, SIDH: 75 },
  { metric: 'Theory Depth', BTech: 90, Diploma: 65, ITI: 35, NAPS: 30, SIDH: 45 },
  { metric: 'Early Work Entry', BTech: 35, Diploma: 65, ITI: 90, NAPS: 95, SIDH: 80 },
  { metric: 'Affordability*', BTech: 55, Diploma: 75, ITI: 95, NAPS: 95, SIDH: 88 },
  { metric: 'Further Mobility', BTech: 95, Diploma: 85, ITI: 70, NAPS: 65, SIDH: 75 },
];
