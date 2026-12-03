import { defineConfig as definirConfiguracion } from '@playwright/test';

const enIntegracion = Boolean(process.env.CI);

export default definirConfiguracion({
  testDir: './pruebas/e2e',
  fullyParallel: true,
  forbidOnly: enIntegracion,
  retries: enIntegracion ? 1 : 0,
  workers: enIntegracion ? 2 : undefined,
  reporter: [['list'], ['html', { open: 'never' }]],
  use: {
    baseURL: 'http://127.0.0.1:3100',
    browserName: 'chromium',
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
  },
  projects: [
    { name: 'pc', use: { viewport: { width: 1440, height: 1000 } } },
    { name: 'tablet', use: { viewport: { width: 768, height: 1024 }, hasTouch: true } },
    {
      name: 'telefono',
      use: { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true },
    },
  ],
  webServer: {
    command: 'pnpm start --hostname 127.0.0.1 --port 3100',
    url: 'http://127.0.0.1:3100',
    reuseExistingServer: !enIntegracion,
    timeout: 60_000,
  },
});
