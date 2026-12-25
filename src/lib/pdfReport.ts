import { jsPDF } from 'jspdf';
import type {
  AssessmentRecord,
  CareerOption,
  CareerReport,
  LearningRoadmap,
  Profile,
  RoadmapMilestone,
  SkillGapItem,
} from '@/types';
import { formatDate } from '@/lib/utils';

interface PdfPayload {
  profile: Profile | null;
  aptitudeAssessment: AssessmentRecord | null;
  interestAssessment: AssessmentRecord | null;
  report: CareerReport | null;
  careerOptions: CareerOption[];
  skillGaps: SkillGapItem[];
  roadmap: LearningRoadmap | null;
  milestones: RoadmapMilestone[];
}

export function downloadCareerReportPDF(payload: PdfPayload) {
  const doc = new jsPDF({ unit: 'pt', format: 'a4' });
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 44;
  const contentWidth = pageWidth - margin * 2;
  let y = 0;

  const ensureSpace = (needed: number) => {
    if (y + needed > pageHeight - 54) {
      doc.addPage();
      y = 48;
    }
  };

  const drawSectionHeading = (title: string) => {
    ensureSpace(40);
    doc.setFillColor(240, 244, 250);
    doc.roundedRect(margin, y, contentWidth, 24, 4, 4, 'F');
    doc.setFillColor(91, 76, 230);
    doc.rect(margin, y, 4, 24, 'F');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11);
    doc.setTextColor(15, 27, 56);
    doc.text(title, margin + 12, y + 16);
    y += 34;
  };

  const writeWrapped = (text: string, size = 9.5, color: [number, number, number] = [51, 65, 85], lineGap = 13.5) => {
    if (!text) return;
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(size);
    doc.setTextColor(...color);
    const lines = doc.splitTextToSize(text, contentWidth);
    for (const line of lines) {
      ensureSpace(lineGap + 4);
      doc.text(line, margin, y);
      y += lineGap;
    }
    y += 4;
  };

  // Navy Header Banner
  doc.setFillColor(15, 27, 56);
  doc.rect(0, 0, pageWidth, 108, 'F');
  doc.setFillColor(91, 76, 230);
  doc.rect(0, 104, pageWidth, 4, 'F');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(20);
  doc.setTextColor(255, 255, 255);
  doc.text('AI Career Compass', margin, 42);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.setTextColor(203, 213, 225);
  doc.text('Personalised Career Counselling & Family Decision-Support Report', margin, 62);
  doc.setFontSize(8.5);
  doc.setTextColor(148, 163, 184);
  doc.text(
    `Generated: ${formatDate(payload.report?.created_at ?? new Date().toISOString())}${payload.report?.model_used ? `  |  AI Model: ${payload.report.model_used}` : ''}`,
    margin,
    82
  );

  y = 128;

  // 1. Student Profile
  drawSectionHeading('1. Student Profile');
  const p = payload.profile;
  const profileLines = [
    `Name: ${p?.full_name || 'Student'}   |   Education: ${p?.education_level || '—'}   |   Stream: ${p?.stream || '—'}`,
    `Location: ${p?.state_region || 'India'} (${p?.city_type || '—'})   |   Budget Preference: ${p?.financial_tier || '—'}`,
    `Pathway Focus: ${p?.preferred_pathway_focus || '—'}`,
    `Existing Skills: ${(p?.existing_skills || []).join(', ') || 'None listed yet'}`,
    `Interests: ${(p?.interests || []).join(', ') || 'Exploring'}`,
    `Career Goals: ${p?.career_goals || 'Open to exploration'}`,
  ];
  profileLines.forEach((line) => writeWrapped(line, 9.5, [30, 41, 59], 13));
  y += 4;

  // 2. Assessment Summary
  drawSectionHeading('2. Assessment Summary (Exploratory Self-Check)');
  const renderScoreBlock = (label: string, record: AssessmentRecord | null) => {
    if (!record || !record.domain_scores || Object.keys(record.domain_scores).length === 0) {
      writeWrapped(`${label}: Not completed yet.`, 9, [100, 116, 139]);
      return;
    }
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.setTextColor(15, 27, 56);
    ensureSpace(18);
    doc.text(`${label} (Completed ${formatDate(record.completed_at ?? record.created_at)})`, margin, y);
    y += 14;
    Object.entries(record.domain_scores).forEach(([domain, score]) => {
      ensureSpace(16);
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(9);
      doc.setTextColor(51, 65, 85);
      doc.text(`${domain}`, margin + 8, y);
      doc.text(`${score}/100`, margin + 210, y);
      // mini bar
      doc.setFillColor(226, 232, 240);
      doc.roundedRect(margin + 255, y - 7, 200, 7, 3, 3, 'F');
      doc.setFillColor(91, 76, 230);
      doc.roundedRect(margin + 255, y - 7, Math.max(4, (Math.min(100, score) / 100) * 200), 7, 3, 3, 'F');
      y += 15;
    });
    y += 4;
  };
  renderScoreBlock('Aptitude Self-Check', payload.aptitudeAssessment);
  renderScoreBlock('Interest & Preference Reflection', payload.interestAssessment);
  writeWrapped(
    'Note: These assessments are exploratory self-reflection tools designed to support counselling and family discussion, not scientifically validated psychological tests.',
    8.2,
    [100, 116, 139],
    11.5
  );

  // 3. AI Executive Summary
  if (payload.report) {
    drawSectionHeading('3. AI Counselling Executive Summary');
    writeWrapped(payload.report.executive_summary, 9.5, [30, 41, 59], 13.5);
    if (payload.report.assessment_interpretation) {
      writeWrapped(payload.report.assessment_interpretation, 9, [71, 85, 105], 13);
    }
  }

  // 4. Career Recommendations
  drawSectionHeading('4. Recommended Career Pathways');
  if (payload.careerOptions.length === 0) {
    writeWrapped(
      'No AI-generated career recommendations are saved yet. Complete the assessments and click "Generate AI Career Report" to populate this section with real Gemini API analysis.',
      9.2,
      [100, 116, 139]
    );
  } else {
    payload.careerOptions.forEach((opt, idx) => {
      ensureSpace(95);
      doc.setDrawColor(226, 232, 240);
      doc.roundedRect(margin, y, contentWidth, 6, 2, 2, 'S');
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(10.5);
      doc.setTextColor(15, 27, 56);
      doc.text(`${idx + 1}. ${opt.title} (${opt.pathway_type})`, margin, y + 18);
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8.5);
      doc.setTextColor(91, 76, 230);
      doc.text(`${opt.fit_label}${opt.match_score ? `  •  Match Signal: ${opt.match_score}%` : ''}  •  Duration: ${opt.estimated_duration}`, margin, y + 30);
      y += 42;
      writeWrapped(opt.summary, 9, [51, 65, 85], 12.5);
      writeWrapped(`Why it matches you: ${opt.why_it_matches}`, 9, [30, 41, 59], 12.5);
      if (opt.required_skills.length > 0) {
        writeWrapped(`Key skills: ${opt.required_skills.join(', ')}`, 8.8, [71, 85, 105], 12);
      }
      if (opt.educational_qualifications.length > 0) {
        writeWrapped(`Qualifications: ${opt.educational_qualifications.join(' | ')}`, 8.8, [71, 85, 105], 12);
      }
      if (opt.vocational_options.length > 0) {
        writeWrapped(`Vocational options: ${opt.vocational_options.join(' | ')}`, 8.8, [13, 148, 136], 12);
      }
      writeWrapped(`Cost note: ${opt.estimated_cost_note}`, 8.3, [100, 116, 139], 11.5);
      y += 4;
    });
  }

  // 5. Skill Gap Analysis
  if (payload.skillGaps.length > 0) {
    drawSectionHeading('5. Skill Gap Analysis');
    payload.skillGaps.forEach((s) => {
      ensureSpace(28);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(9);
      doc.setTextColor(15, 27, 56);
      doc.text(`• ${s.skill_name} [${s.gap_status.toUpperCase()} | ${s.priority.toUpperCase()} PRIORITY]`, margin + 4, y);
      y += 12;
      writeWrapped(`  ${s.reason} Next step: ${s.suggested_action}`, 8.5, [71, 85, 105], 11.5);
    });
  }

  // 6. Learning Roadmap
  if (payload.roadmap && payload.milestones.length > 0) {
    drawSectionHeading(`6. Learning Roadmap: ${payload.roadmap.title}`);
    writeWrapped(
      `Target Career: ${payload.roadmap.target_career}   |   Estimated Timeline: ${payload.roadmap.estimated_total_timeline}`,
      9,
      [30, 41, 59]
    );
    payload.milestones.forEach((m) => {
      ensureSpace(40);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(9.2);
      doc.setTextColor(15, 27, 56);
      doc.text(
        `[${m.stage.toUpperCase()}] ${m.title} (${m.estimated_duration})${m.is_completed ? ' ✓ Completed' : ''}`,
        margin + 4,
        y
      );
      y += 12;
      writeWrapped(m.description, 8.6, [51, 65, 85], 11.5);
      if (m.suggested_projects.length > 0) {
        writeWrapped(`Suggested Projects: ${m.suggested_projects.join(', ')}`, 8.3, [91, 76, 230], 11);
      }
      if (m.learning_resources.length > 0) {
        writeWrapped(`Resources: ${m.learning_resources.join(', ')}`, 8.3, [13, 148, 136], 11);
      }
    });
  }

  // 7. Vocational Education Suggestions & Family Guidance
  if (payload.report?.vocational_suggestions?.length) {
    drawSectionHeading('7. Vocational & Skill-Based Education Suggestions');
    payload.report.vocational_suggestions.forEach((v) => {
      ensureSpace(32);
      writeWrapped(`${v.pathway_name} (${v.pathway_type} — ${v.body_or_framework})`, 9.2, [15, 27, 56], 12);
      writeWrapped(`${v.how_it_helps} Mobility: ${v.mobility_note}`, 8.5, [71, 85, 105], 11.5);
    });
  }

  if (payload.report?.family_decision_support?.key_discussion_points?.length) {
    drawSectionHeading('8. Family Decision-Support Checklist');
    writeWrapped(payload.report.family_decision_support.summary, 9, [51, 65, 85]);
    payload.report.family_decision_support.key_discussion_points.forEach((pt, idx) => {
      writeWrapped(`${idx + 1}. ${pt}`, 8.8, [30, 41, 59], 12);
    });
    writeWrapped(
      `Cost & Scholarship Reminder: ${payload.report.family_decision_support.cost_awareness_note}`,
      8.2,
      [100, 116, 139],
      11.5
    );
  }

  // Footer on every page
  const pageCount = doc.getNumberOfPages();
  for (let i = 1; i <= pageCount; i++) {
    doc.setPage(i);
    doc.setDrawColor(226, 232, 240);
    doc.line(margin, pageHeight - 36, pageWidth - margin, pageHeight - 36);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.5);
    doc.setTextColor(100, 116, 139);
    doc.text(
      'AI Career Compass • Guidance for exploration & family discussion — not guaranteed outcomes or final decisions.',
      margin,
      pageHeight - 22
    );
    doc.text(`Page ${i} of ${pageCount}`, pageWidth - margin - 48, pageHeight - 22);
  }

  const safeName = (payload.profile?.full_name || 'student').replace(/[^a-zA-Z0-9]+/g, '-').toLowerCase();
  doc.save(`ai-career-compass-report-${safeName}.pdf`);
}
