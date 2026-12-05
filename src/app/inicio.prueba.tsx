import { fireEvent, render, screen } from '@testing-library/react';
import { expect, it, vi } from 'vitest';
import PaginaInicio from './page';

it('abre la entrada y vuelve a la puerta', () => {
  render(<PaginaInicio />);

  vi.stubGlobal('matchMedia', () => ({ matches: true }));
  try {
    fireEvent.click(
      screen.getByRole('button', { name: 'Abrir la puerta de Donde Sanchito' }),
    );
  } finally {
    vi.unstubAllGlobals();
  }
  expect(screen.getByRole('heading', { name: 'Pasa, estás en casa.' })).toHaveFocus();
  expect(screen.getByRole('navigation', { name: 'Plano de la cafetería' })).toBeVisible();

  fireEvent.keyDown(screen.getByRole('heading'), { key: 'Escape' });
  expect(
    screen.getByRole('button', { name: 'Abrir la puerta de Donde Sanchito' }),
  ).toBeVisible();
});
