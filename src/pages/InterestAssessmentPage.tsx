import { AppLayout } from '@/components/layout/AppLayout';
import { PageHeader } from '@/components/common/PageHeader';
import { Badge } from '@/components/ui/badge';
import { AssessmentRunner } from '@/components/assessment/AssessmentRunner';

export function InterestAssessmentPage() {
  return (
    <AppLayout>
      <PageHeader
        badge={<Badge variant="purple">Step 2 of 2 • Interests</Badge>}
        title="Interest & Preference Assessment"
        description="Reflect on your technical curiosity, creativity, academic style, work environment preferences, and career aspirations."
      />
      <AssessmentRunner
        type="interest"
        title="Interest & Preference Check"
        subtitle="12 questions across technical, creative, academic & family-aligned areas."
        nextLink="/recommendations"
        nextLabel="Proceed to AI Recommendations"
      />
    </AppLayout>
  );
}
