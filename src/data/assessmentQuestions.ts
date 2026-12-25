import type { AssessmentQuestion, AssessmentType } from '@/types';

export const APTITUDE_QUESTIONS: AssessmentQuestion[] = [
  // Logical Reasoning (3)
  {
    id: 'apt-logic-1',
    assessmentType: 'aptitude',
    category: 'Logical Reasoning',
    prompt: 'A sequence of workshop tasks follows this pattern: 3, 6, 12, 24, __. What comes next?',
    options: [
      { id: 'a', label: '36', score: 25 },
      { id: 'b', label: '48', score: 100 },
      { id: 'c', label: '30', score: 25 },
      { id: 'd', label: '42', score: 50 },
    ],
  },
  {
    id: 'apt-logic-2',
    assessmentType: 'aptitude',
    category: 'Logical Reasoning',
    prompt: 'All certified solar technicians complete safety training. Riya completed safety training. Which statement is definitely true?',
    options: [
      { id: 'a', label: 'Riya is definitely a certified solar technician.', score: 25 },
      { id: 'b', label: 'Riya might be a certified solar technician, or trained in another field.', score: 100 },
      { id: 'c', label: 'Riya works at a solar plant.', score: 25 },
      { id: 'd', label: 'Safety training is only for solar technicians.', score: 25 },
    ],
  },
  {
    id: 'apt-logic-3',
    assessmentType: 'aptitude',
    category: 'Logical Reasoning',
    prompt: 'If Machine A inspects items faster than Machine B, and Machine C is slower than Machine B, which machine is fastest?',
    options: [
      { id: 'a', label: 'Machine A', score: 100 },
      { id: 'b', label: 'Machine B', score: 50 },
      { id: 'c', label: 'Machine C', score: 25 },
      { id: 'd', label: 'Cannot be determined', score: 25 },
    ],
  },

  // Mathematics (3)
  {
    id: 'apt-math-1',
    assessmentType: 'aptitude',
    category: 'Mathematics',
    prompt: 'A skill course normally costs ₹2,000, and a student scholarship covers 25% of it. How much remains to be paid?',
    options: [
      { id: 'a', label: '₹1,750', score: 25 },
      { id: 'b', label: '₹1,500', score: 100 },
      { id: 'c', label: '₹1,250', score: 25 },
      { id: 'd', label: '₹500', score: 25 },
    ],
  },
  {
    id: 'apt-math-2',
    assessmentType: 'aptitude',
    category: 'Mathematics',
    prompt: 'A 3D printer completes 4 prototype brackets in 20 minutes. At the same rate, how many brackets can it print in 1 hour?',
    options: [
      { id: 'a', label: '8 brackets', score: 25 },
      { id: 'b', label: '10 brackets', score: 50 },
      { id: 'c', label: '12 brackets', score: 100 },
      { id: 'd', label: '16 brackets', score: 25 },
    ],
  },
  {
    id: 'apt-math-3',
    assessmentType: 'aptitude',
    category: 'Mathematics',
    prompt: 'How comfortable do you feel applying ratios, percentages, graphs, and basic algebra to real-world tasks?',
    options: [
      { id: 'a', label: 'Very comfortable — I enjoy working with numbers.', score: 100 },
      { id: 'b', label: 'Moderately comfortable — I manage well with practice.', score: 75 },
      { id: 'c', label: 'A little unsure — I prefer visual or practical examples.', score: 50 },
      { id: 'd', label: 'Prefer minimal math where possible.', score: 25 },
    ],
  },

  // Problem-Solving (3)
  {
    id: 'apt-prob-1',
    assessmentType: 'aptitude',
    category: 'Problem-Solving',
    prompt: 'A lab computer suddenly stops connecting to the internet before a team presentation. What is the best first step?',
    options: [
      { id: 'a', label: 'Restart the entire project on paper immediately.', score: 40 },
      { id: 'b', label: 'Check simple causes first (cable/Wi-Fi toggle/other devices) to isolate the issue.', score: 100 },
      { id: 'c', label: 'Reinstall the operating system right away.', score: 25 },
      { id: 'd', label: 'Wait without checking anything.', score: 15 },
    ],
  },
  {
    id: 'apt-prob-2',
    assessmentType: 'aptitude',
    category: 'Problem-Solving',
    prompt: 'You have 1 week to build a small prototype with limited budget. How do you plan it?',
    options: [
      { id: 'a', label: 'Start building random features until time runs out.', score: 30 },
      { id: 'b', label: 'Break the task into small steps, build the core working version first, then test.', score: 100 },
      { id: 'c', label: 'Spend the whole week researching without building.', score: 45 },
      { id: 'd', label: 'Copy a complex project without testing how it works.', score: 25 },
    ],
  },
  {
    id: 'apt-prob-3',
    assessmentType: 'aptitude',
    category: 'Problem-Solving',
    prompt: 'When you face an unfamiliar problem in class or a workshop, what usually happens?',
    options: [
      { id: 'a', label: 'I enjoy experimenting step-by-step until I figure it out.', score: 100 },
      { id: 'b', label: 'I look up examples and adapt them to my task.', score: 80 },
      { id: 'c', label: 'I ask a mentor or teammate to guide the first step.', score: 60 },
      { id: 'd', label: 'I prefer clearly written step-by-step instructions.', score: 40 },
    ],
  },

  // Communication (3)
  {
    id: 'apt-comm-1',
    assessmentType: 'aptitude',
    category: 'Communication',
    prompt: 'You need to explain a technical repair or software feature to a parent who has no technical background. How do you explain it?',
    options: [
      { id: 'a', label: 'Use exact technical jargon so it sounds professional.', score: 30 },
      { id: 'b', label: 'Use an everyday example and simple words, checking if they have questions.', score: 100 },
      { id: 'c', label: 'Send them a long technical manual link.', score: 35 },
      { id: 'd', label: 'Just do it silently without explaining.', score: 25 },
    ],
  },
  {
    id: 'apt-comm-2',
    assessmentType: 'aptitude',
    category: 'Communication',
    prompt: 'Two teammates disagree on how to divide project work. What approach helps most?',
    options: [
      { id: 'a', label: 'Listen to both views and match tasks to each person’s strengths.', score: 100 },
      { id: 'b', label: 'Let the loudest person decide everything.', score: 25 },
      { id: 'c', label: 'Do all the work alone to avoid discussion.', score: 40 },
      { id: 'd', label: 'Postpone the project until someone quits.', score: 15 },
    ],
  },
  {
    id: 'apt-comm-3',
    assessmentType: 'aptitude',
    category: 'Communication',
    prompt: 'How comfortable are you writing clear notes, presenting ideas, or speaking with customers/teammates?',
    options: [
      { id: 'a', label: 'Very comfortable presenting and collaborating.', score: 100 },
      { id: 'b', label: 'Comfortable in small groups or written messages.', score: 75 },
      { id: 'c', label: 'Still building confidence, improving with practice.', score: 55 },
      { id: 'd', label: 'Prefer independent technical work with fewer meetings.', score: 35 },
    ],
  },
];

export const INTEREST_QUESTIONS: AssessmentQuestion[] = [
  // Technical Interests (3)
  {
    id: 'int-tech-1',
    assessmentType: 'interest',
    category: 'Technical Interests',
    prompt: 'Which activity sounds most exciting to try on a weekend?',
    options: [
      { id: 'a', label: 'Building a small app, website, or AI tool.', score: 100 },
      { id: 'b', label: 'Assembling electronics, solar panels, or mechanical kits.', score: 90 },
      { id: 'c', label: 'Editing videos, posters, or digital product designs.', score: 65 },
      { id: 'd', label: 'Organizing an event, community drive, or business idea.', score: 45 },
    ],
  },
  {
    id: 'int-tech-2',
    assessmentType: 'interest',
    category: 'Technical Interests',
    prompt: 'How interested are you in understanding how modern tools (machines, networks, apps, automation) work inside?',
    options: [
      { id: 'a', label: 'Very curious — I love taking things apart or inspecting systems.', score: 100 },
      { id: 'b', label: 'Interested in using technology smartly to solve problems.', score: 75 },
      { id: 'c', label: 'Mildly curious — I care more about people or creative outcomes.', score: 45 },
      { id: 'd', label: 'Not particularly interested in technical internals.', score: 25 },
    ],
  },
  {
    id: 'int-tech-3',
    assessmentType: 'interest',
    category: 'Technical Interests',
    prompt: 'Which hands-on workshop would you pick first?',
    options: [
      { id: 'a', label: 'Coding, Data & AI Fundamentals Lab', score: 100 },
      { id: 'b', label: 'EV Maintenance, Robotics & Electrical Systems', score: 95 },
      { id: 'c', label: 'Healthcare Diagnostics / Lab Assistant Skills', score: 70 },
      { id: 'd', label: 'Digital Marketing, Branding & Communication', score: 50 },
    ],
  },

  // Creativity (2)
  {
    id: 'int-create-1',
    assessmentType: 'interest',
    category: 'Creativity',
    prompt: 'When working on a project, how important is visual design, storytelling, or inventing fresh ideas to you?',
    options: [
      { id: 'a', label: 'Essential — I love designing original things.', score: 100 },
      { id: 'b', label: 'Very enjoyable alongside logical structure.', score: 80 },
      { id: 'c', label: 'Nice to have, though I prefer accuracy and rules.', score: 50 },
      { id: 'd', label: 'I prefer following proven procedures.', score: 30 },
    ],
  },
  {
    id: 'int-create-2',
    assessmentType: 'interest',
    category: 'Creativity',
    prompt: 'Which creative output feels most rewarding?',
    options: [
      { id: 'a', label: 'Designing clean user interfaces, graphics, or videos.', score: 100 },
      { id: 'b', label: 'Prototyping a useful physical gadget or model.', score: 85 },
      { id: 'c', label: 'Finding a clever shortcut to fix a tough problem.', score: 75 },
      { id: 'd', label: 'Drafting a well-organized plan or checklist.', score: 45 },
    ],
  },

  // Academic Preferences (2)
  {
    id: 'int-acad-1',
    assessmentType: 'interest',
    category: 'Academic Preferences',
    prompt: 'How do you learn new skills best?',
    options: [
      { id: 'a', label: 'Hands-on workshops, labs, and building real projects.', score: 95 },
      { id: 'b', label: 'A balanced mix of theory classes and practical labs.', score: 85 },
      { id: 'c', label: 'Deep theoretical study, textbooks, and research.', score: 70 },
      { id: 'd', label: 'On-the-job apprenticeships and guided mentoring.', score: 90 },
    ],
  },
  {
    id: 'int-acad-2',
    assessmentType: 'interest',
    category: 'Academic Preferences',
    prompt: 'Which learning duration feels most realistic for you right now?',
    options: [
      { id: 'a', label: 'Short-term skill certifications (3–12 months) to start quickly.', score: 70 },
      { id: 'b', label: 'ITI / Apprenticeship route (1–2 years) with practical training.', score: 80 },
      { id: 'c', label: 'Polytechnic Diploma (3 years) with lateral-entry options.', score: 85 },
      { id: 'd', label: 'Degree pathway (3–4 years) like B.Tech / B.Sc / B.Voc.', score: 95 },
    ],
  },

  // Work Preferences (3)
  {
    id: 'int-work-1',
    assessmentType: 'interest',
    category: 'Work Preferences',
    prompt: 'What kind of daily work environment appeals to you most?',
    options: [
      { id: 'a', label: 'Computer-based workspace (software, analytics, remote/office).', score: 85 },
      { id: 'b', label: 'Field, lab, workshop, or industrial setting with physical tools.', score: 90 },
      { id: 'c', label: 'People-facing environment (clinic, studio, classroom, client support).', score: 80 },
      { id: 'd', label: 'Flexible hybrid mix of digital tools and real-world tasks.', score: 95 },
    ],
  },
  {
    id: 'int-work-2',
    assessmentType: 'interest',
    category: 'Work Preferences',
    prompt: 'How do you prefer to collaborate?',
    options: [
      { id: 'a', label: 'Working closely in a small project team.', score: 90 },
      { id: 'b', label: 'Mostly independent tasks with regular check-ins.', score: 75 },
      { id: 'c', label: 'Guiding, helping, or teaching others directly.', score: 85 },
      { id: 'd', label: 'Leading plans and coordinating between groups.', score: 95 },
    ],
  },
  {
    id: 'int-work-3',
    assessmentType: 'interest',
    category: 'Work Preferences',
    prompt: 'When considering education costs and earning timeline with your family, what matters most?',
    options: [
      { id: 'a', label: 'Keeping costs low and exploring earn-while-you-learn apprenticeships.', score: 95 },
      { id: 'b', label: 'Affordable government institutions (ITI / Polytechnic / State College).', score: 90 },
      { id: 'c', label: 'Balanced budget with scholarships or hybrid certifications.', score: 80 },
      { id: 'd', label: 'Willing to invest in longer degree study if the fit is strong.', score: 75 },
    ],
  },

  // Career Aspirations (2)
  {
    id: 'int-asp-1',
    assessmentType: 'interest',
    category: 'Career Aspirations',
    prompt: 'Which kind of impact would make you proudest 5 years from now?',
    options: [
      { id: 'a', label: 'Building software, AI, or digital tools that help people daily.', score: 95 },
      { id: 'b', label: 'Designing, repairing, or maintaining vital physical/energy systems.', score: 90 },
      { id: 'c', label: 'Supporting health, education, or community wellbeing.', score: 85 },
      { id: 'd', label: 'Running my own skilled service, studio, or small enterprise.', score: 95 },
    ],
  },
  {
    id: 'int-asp-2',
    assessmentType: 'interest',
    category: 'Career Aspirations',
    prompt: 'How clear are you about your career direction today?',
    options: [
      { id: 'a', label: 'Very clear — I want a focused skill roadmap.', score: 95 },
      { id: 'b', label: 'Somewhat clear — comparing 2–3 paths with my family.', score: 80 },
      { id: 'c', label: 'Exploring broadly — open to degree and vocational options.', score: 65 },
      { id: 'd', label: 'Just starting out — need simple beginner-friendly guidance.', score: 50 },
    ],
  },
];

export function getQuestionsByType(type: AssessmentType): AssessmentQuestion[] {
  return type === 'aptitude' ? APTITUDE_QUESTIONS : INTEREST_QUESTIONS;
}

export interface StoredAnswer {
  questionId: string;
  category: string;
  questionText: string;
  optionId: string;
  optionLabel: string;
  score: number;
}

export function calculateDomainScores(answers: Record<string, StoredAnswer>): Record<string, number> {
  const buckets: Record<string, number[]> = {};
  Object.values(answers).forEach((ans) => {
    if (!buckets[ans.category]) buckets[ans.category] = [];
    buckets[ans.category].push(ans.score);
  });

  const scores: Record<string, number> = {};
  Object.entries(buckets).forEach(([category, values]) => {
    const avg = values.reduce((sum, v) => sum + v, 0) / values.length;
    scores[category] = Math.round(avg);
  });
  return scores;
}

export function buildAssessmentSummary(type: AssessmentType, scores: Record<string, number>): string {
  const entries = Object.entries(scores).sort((a, b) => b[1] - a[1]);
  if (entries.length === 0) return 'No responses recorded yet.';
  const top = entries[0];
  const second = entries[1];
  const label = type === 'aptitude' ? 'aptitude self-check' : 'interest & preference reflection';
  const base = second
    ? `Your ${label} shows strongest signals in ${top[0]} (${top[1]}/100) and ${second[0]} (${second[1]}/100).`
    : `Your ${label} shows your strongest signal in ${top[0]} (${top[1]}/100).`;
  return `${base} Note: This is an exploratory self-reflection tool designed to spark discussion and AI guidance — not a scientifically validated psychological test.`;
}

export const ASSESSMENT_DISCLAIMER =
  'This assessment is a self-reflection and career exploration tool, not a scientifically validated psychological or clinical aptitude test. Use your results alongside academic experience, mentoring, and family discussions.';
