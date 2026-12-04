import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { EnergyMeter } from '@/components/education/EnergyMeter';

describe('EnergyMeter', () => {
  it('muestra la relación correcta de energía actual y máxima', () => {
    render(<EnergyMeter currentEnergy={3} maxEnergy={4} />);
    expect(screen.getByText('3/4')).toBeInTheDocument();
  });

  it('muestra el estado de sin energía cuando currentEnergy es 0', () => {
    render(<EnergyMeter currentEnergy={0} maxEnergy={4} />);
    expect(screen.getByText('0/4')).toBeInTheDocument();
  });
});
