import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  Edit3,
  Info,
  Loader2,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  ASSESSMENT_DISCLAIMER,
  buildAssessmentSummary,
  calculateDomainScores,
  getQuestionsByType,
  type StoredAnswer,
} from '@/data/assessmentQuestions';
import type { AssessmentType } from '@/types';
import { useCareerData } from '@/contexts/CareerDataContext';
import { useAuth } from '@/contexts/AuthContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Alert } from '@/components/ui/alert';
import { cn } from '@/lib/utils';

interface AssessmentRunnerProps {
  type: AssessmentType;
  title: string;
  subtitle: string;
  nextLink: string;
  nextLabel: string;
}

export function AssessmentRunner({ type, title, subtitle, nextLink, nextLabel }: AssessmentRunnerProps) {
  const questions = getQuestionsByType(type);
  const { user } = useAuth();
  const { loadDraftAnswers, saveDraftAnswers, submitAssessment, aptitudeAssessment, interestAssessment } =
    useCareerData();
  const navigate = useNavigate();

  const existingRecord = type === 'aptitude' ? aptitudeAssessment : interestAssessment;

  const [answers, setAnswers] = useState<Record<string, StoredAnswer>>({});
  const [currentIndex, setCurrentIndex] = useState(0);
  const [mode, setMode] = useState<'quiz' | 'review' | 'summary'>('quiz');
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error' | 'info'; text: string } | null>(null);

  useEffect(() => {
    const draft = loadDraftAnswers(type);
    setAnswers(draft);
    if (existingRecord?.status === 'completed' && Object.keys(draft).length === questions.length) {
      setMode('summary');
    } else if (Object.keys(draft).length === questions.length) {
      setMode('review');
    } else {
      setMode('quiz');
      const firstUnanswered = questions.findIndex((q) => !draft[q.id]);
      setCurrentIndex(firstUnanswered === -1 ? 0 : firstUnanswered);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [type]);

  const currentQuestion = questions[currentIndex];
  const answeredCount = questions.filter((q) => Boolean(answers[q.id])).length;
  const progressPercent = Math.round((answeredCount / questions.length) * 100);
  const currentAnswer = currentQuestion ? answers[currentQuestion.id] : undefined;

  const handleSelectOption = (optionId: string, optionLabel: string, score: number) => {
    if (!currentQuestion) return;
    const next: Record<string, StoredAnswer> = {
      ...answers,
      [currentQuestion.id]: {
        questionId: currentQuestion.id,
        category: currentQuestion.category,
        questionText: currentQuestion.prompt,
        optionId,
        optionLabel,
        score,
      },
    };
    setAnswers(next);
    saveDraftAnswers(type, next);
    setFeedback(null);
  };

  const handleSubmit = async () => {
    if (answeredCount < questions.length) {
      setFeedback({ type: 'error', text: 'Please answer all questions before submitting.' });
      return;
    }
    setSubmitting(true);
    setFeedback(null);
    const res = await submitAssessment(type, answers);
    setSubmitting(false);

    if (res.error) {
      setFeedback({ type: 'error', text: res.error });
      return;
    }
    setFeedback(
      res.savedToCloud
        ? { type: 'success', text: 'Assessment saved securely to your Supabase account!' }
        : {
            type: 'info',
            text: 'Summary generated locally on this device. Sign in with Supabase configured to sync it to the cloud and run live Gemini AI analysis.',
          }
    );
    setMode('summary');
  };

  const handleRetake = () => {
    setAnswers({});
    saveDraftAnswers(type, {});
    setCurrentIndex(0);
    setMode('quiz');
    setFeedback(null);
  };

  const scores =
    mode === 'summary' && existingRecord?.domain_scores && Object.keys(existingRecord.domain_scores).length > 0
      ? existingRecord.domain_scores
      : calculateDomainScores(answers);

  const chartData = Object.entries(scores).map(([domain, score]) => ({
    domain: domain.length > 16 ? `${domain.slice(0, 14)}…` : domain,
    fullDomain: domain,
    score,
  }));

  const summaryText = buildAssessmentSummary(type, scores);

  return (
    <div className="space-y-5">
      {/* Honest non-clinical disclaimer */}
      <Alert variant="info">
        <span className="text-xs sm:text-sm">
          <strong className="font-semibold">Honest note:</strong> {ASSESSMENT_DISCLAIMER}
        </span>
      </Alert>

      {feedback && <Alert variant={feedback.type}>{feedback.text}</Alert>}

      {/* QUIZ MODE (One question at a time) */}
      {mode === 'quiz' && currentQuestion && (
        <Card className="overflow-hidden">
          <div className="border-b border-slate-100 bg-slate-50/70 px-6 py-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Badge variant="purple">{currentQuestion.category}</Badge>
                <span className="text-xs font-semibold text-slate-600">
                  Question {currentIndex + 1} of {questions.length}
                </span>
              </div>
              <span className="text-xs text-slate-500">
                {answeredCount}/{questions.length} answered (auto-saved)
              </span>
            </div>
            <Progress value={progressPercent} />
          </div>

          <CardContent className="p-6 sm:p-8 space-y-6">
            <div>
              <h2 className="font-display text-xl sm:text-2xl font-bold text-navy-900 leading-snug">
                {currentQuestion.prompt}
              </h2>
            </div>

            <div className="space-y-3">
              {currentQuestion.options.map((opt) => {
                const selected = currentAnswer?.optionId === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => handleSelectOption(opt.id, opt.label, opt.score)}
                    className={cn(
                      'flex w-full items-center gap-3.5 rounded-2xl border p-4 text-left text-sm transition-all',
                      selected
                        ? 'border-brand-purple bg-indigo-50/80 text-navy-900 ring-2 ring-brand-purple/20 shadow-sm'
                        : 'border-slate-200 bg-white text-slate-700 hover:border-navy-300 hover:bg-slate-50'
                    )}
                  >
                    <span
                      className={cn(
                        'flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-xs font-bold uppercase border',
                        selected
                          ? 'bg-brand-purple border-brand-purple text-white'
                          : 'border-slate-300 bg-slate-50 text-slate-600'
                      )}
                    >
                      {opt.id}
                    </span>
                    <span className="flex-1 font-medium leading-relaxed">{opt.label}</span>
                    {selected && <CheckCircle2 className="h-5 w-5 shrink-0 text-brand-purple" />}
                  </button>
                );
              })}
            </div>

            {/* Navigation Footer */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-100">
              <Button
                type="button"
                variant="outline"
                disabled={currentIndex === 0}
                onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))}
              >
                <ArrowLeft className="h-4 w-4" />
                Previous
              </Button>

              <div className="flex items-center gap-2">
                {answeredCount === questions.length && (
                  <Button type="button" variant="secondary" onClick={() => setMode('review')}>
                    <ClipboardCheck className="h-4 w-4" />
                    Review Answers
                  </Button>
                )}
                {currentIndex < questions.length - 1 ? (
                  <Button
                    type="button"
                    variant="brand"
                    disabled={!currentAnswer}
                    onClick={() => setCurrentIndex((i) => Math.min(questions.length - 1, i + 1))}
                  >
                    Next Question
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                ) : (
                  <Button
                    type="button"
                    variant="brand"
                    disabled={answeredCount < questions.length}
                    onClick={() => setMode('review')}
                  >
                    Review & Submit
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                )}
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* REVIEW MODE */}
      {mode === 'review' && (
        <Card>
          <CardHeader className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div>
              <CardTitle>Review Your Answers — {title}</CardTitle>
              <CardDescription>{subtitle} Click Edit on any item to update your choice before submitting.</CardDescription>
            </div>
            <Badge variant={answeredCount === questions.length ? 'teal' : 'amber'}>
              {answeredCount}/{questions.length} Completed
            </Badge>
          </CardHeader>
          <CardContent className="space-y-3">
            {questions.map((q, idx) => {
              const ans = answers[q.id];
              return (
                <div
                  key={q.id}
                  className="flex flex-col gap-2 rounded-xl border border-slate-200 p-4 sm:flex-row sm:items-start sm:justify-between"
                >
                  <div className="space-y-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-slate-400">Q{idx + 1}</span>
                      <Badge variant="navy">{q.category}</Badge>
                    </div>
                    <p className="text-sm font-semibold text-navy-900">{q.prompt}</p>
                    <p className="text-xs text-brand-purple font-medium">
                      {ans ? `Selected: ${ans.optionLabel}` : 'Not answered yet'}
                    </p>
                  </div>
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => {
                      setCurrentIndex(idx);
                      setMode('quiz');
                    }}
                  >
                    <Edit3 className="h-3.5 w-3.5" />
                    Edit
                  </Button>
                </div>
              );
            })}

            <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-100">
              <Button type="button" variant="outline" onClick={() => setMode('quiz')}>
                <ArrowLeft className="h-4 w-4" />
                Back to Questions
              </Button>
              <Button type="button" variant="brand" size="lg" disabled={submitting} onClick={handleSubmit}>
                {submitting ? <Loader2 className="h-4 w-4 animate-spin" /> : <CheckCircle2 className="h-4 w-4" />}
                Submit & View Summary
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* SUMMARY MODE */}
      {mode === 'summary' && (
        <div className="grid gap-6 lg:grid-cols-12">
          <Card className="lg:col-span-7">
            <CardHeader>
              <div className="flex items-center justify-between gap-2">
                <Badge variant="teal">Summary Ready</Badge>
                {!user && <Badge variant="amber">Saved Locally</Badge>}
              </div>
              <CardTitle className="mt-2">{title} — Signal Summary</CardTitle>
              <CardDescription>{summaryText}</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={chartData} margin={{ top: 10, right: 12, left: -18, bottom: 20 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                    <XAxis dataKey="domain" tick={{ fontSize: 11, fill: '#475569' }} />
                    <YAxis domain={[0, 100]} tick={{ fontSize: 11, fill: '#64748b' }} />
                    <Tooltip
                      formatter={(value: number) => [`${value}/100`, 'Balanced Score']}
                      labelFormatter={(_label, payload) => payload?.[0]?.payload?.fullDomain ?? ''}
                      contentStyle={{ borderRadius: '12px', border: '1px solid #e2e8f0', fontSize: '12px' }}
                    />
                    <Bar dataKey="score" radius={[8, 8, 0, 0]} fill="#818cf8" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          <Card className="lg:col-span-5 flex flex-col">
            <CardHeader>
              <CardTitle>Category Breakdown</CardTitle>
              <CardDescription>Balanced average scores out of 100.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4 flex-1">
              {Object.entries(scores).map(([domain, score]) => (
                <div key={domain} className="space-y-1.5">
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-medium text-navy-900">{domain}</span>
                    <span className="font-bold text-brand-purple">{score}/100</span>
                  </div>
                  <Progress value={score} className="h-2" />
                </div>
              ))}

              <div className="rounded-xl bg-slate-50 border border-slate-200/70 p-3.5 text-xs text-slate-600 flex gap-2">
                <Info className="h-4 w-4 shrink-0 text-brand-blue mt-0.5" />
                <span>
                  {user
                    ? 'These scores are now stored securely in PostgreSQL and ready for real Gemini AI career analysis.'
                    : 'Sign in with Supabase configured to save these scores permanently and run Gemini AI recommendations.'}
                </span>
              </div>
            </CardContent>
            <div className="p-6 pt-0 space-y-2.5">
              <Button variant="brand" className="w-full" onClick={() => navigate(nextLink)}>
                <Sparkles className="h-4 w-4" />
                {nextLabel}
                <ArrowRight className="h-4 w-4" />
              </Button>
              <div className="flex gap-2">
                <Button variant="outline" size="sm" className="flex-1" onClick={() => setMode('review')}>
                  <ClipboardCheck className="h-3.5 w-3.5" /> Review Answers
                </Button>
                <Button variant="ghost" size="sm" className="flex-1" onClick={handleRetake}>
                  <RotateCcw className="h-3.5 w-3.5" /> Retake
                </Button>
              </div>
              {type === 'interest' && (
                <Link to="/recommendations" className="block text-center text-xs font-semibold text-brand-purple hover:underline pt-1">
                  Go to Career Recommendations →
                </Link>
              )}
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}
