import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { AssessmentResultView } from '@/features/assessments/AssessmentResultView';

describe('AssessmentResultView', () => {
  it('muestra XP ganado cuando aprueba la evaluación', () => {
    render(
      <AssessmentResultView
        isPassed={true}
        score={5}
        totalQuestions={5}
        earnedXp={100}
        consumedEnergy={0}
      />
    );
    expect(screen.getByText('¡Actividad completada!')).toBeInTheDocument();
    expect(screen.getByText('+100 XP')).toBeInTheDocument();
  });

  it('muestra pérdida de energía y botón reintentar cuando reprueba', () => {
    const onRetry = vi.fn();
    render(
      <AssessmentResultView
        isPassed={false}
        score={2}
        totalQuestions={5}
        earnedXp={0}
        consumedEnergy={1}
        onRetry={onRetry}
      />
    );
    expect(screen.getByText('¡Casi lo logras!')).toBeInTheDocument();
    expect(screen.getByText('-1 energía')).toBeInTheDocument();

    const retryBtn = screen.getByRole('button', { name: /Volver a intentar/i });
    fireEvent.click(retryBtn);
    expect(onRetry).toHaveBeenCalledTimes(1);
  });
});
