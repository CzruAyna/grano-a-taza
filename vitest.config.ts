import { defineConfig as definirConfiguracion } from 'vitest/config';

export default definirConfiguracion({
  test: {
    environment: 'jsdom',
    include: ['src/**/*.prueba.{ts,tsx}'],
    setupFiles: ['./pruebas/preparacion.ts'],
    clearMocks: true,
  },
});
