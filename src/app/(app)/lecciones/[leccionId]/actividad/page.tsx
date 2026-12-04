'use client';

import * as React from 'react';
import { useParams } from 'next/navigation';
import { AssessmentRunner } from '@/features/assessments/AssessmentRunner';

export default function ActividadQuizPage() {
  const params = useParams();
  const leccionId = (params?.leccionId as string) || '';

  return <AssessmentRunner mode="lesson" resourceId={leccionId} />;
}
