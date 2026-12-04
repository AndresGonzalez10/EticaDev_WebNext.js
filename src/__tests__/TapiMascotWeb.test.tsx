import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { TapiMascotWeb } from '@/components/mascot/TapiMascotWeb';

describe('TapiMascotWeb', () => {
  it('renderiza el asset correspondiente al mood feliz', () => {
    render(<TapiMascotWeb mood="feliz" />);
    const img = screen.getByRole('img');
    expect(img).toHaveAttribute('src', expect.stringContaining('tapi_feliz.png'));
  });

  it('renderiza el asset correspondiente al mood sin_conexion', () => {
    render(<TapiMascotWeb mood="sin_conexion" />);
    const img = screen.getByRole('img');
    expect(img).toHaveAttribute('src', expect.stringContaining('tapi_sin_conexion.png'));
  });
});
