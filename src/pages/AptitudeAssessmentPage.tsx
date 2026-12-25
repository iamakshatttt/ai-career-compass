import { AppLayout } from '@/components/layout/AppLayout';
import { PageHeader } from '@/components/common/PageHeader';
import { Badge } from '@/components/ui/badge';
import { AssessmentRunner } from '@/components/assessment/AssessmentRunner';

export function AptitudeAssessmentPage() {
  return (
    <AppLayout>
      <PageHeader
        badge={<Badge variant="blue">Step 1 of 2 • Self-Check</Badge>}
        title="Aptitude Assessment"
        description="Explore your comfort with logical reasoning, everyday math, problem-solving, and communication — one question at a time."
      />
      <AssessmentRunner
        type="aptitude"
        title="Aptitude Self-Check"
        subtitle="12 balanced questions across 4 foundational areas."
        nextLink="/assessment/interest"
        nextLabel="Continue to Interest Check"
      />
    </AppLayout>
  );
}
