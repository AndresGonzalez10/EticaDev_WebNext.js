'use client';

import * as React from 'react';
import { useParams } from 'next/navigation';
import { AssessmentRunner } from '@/features/assessments/AssessmentRunner';

export default function DesafioNivelPage() {
  const params = useParams();
  const nivelId = (params?.nivelId as string) || '';

  return <AssessmentRunner mode="challenge" resourceId={nivelId} />;
}
