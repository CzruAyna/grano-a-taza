import { test as probar, expect as esperar } from '@playwright/test';

probar(
  'la portada es legible, accesible por teclado y no desborda',
  async ({ page: pagina }) => {
    const errores: string[] = [];
    pagina.on('pageerror', (error) => errores.push(error.message));
    const respuesta = await pagina.goto('/');

    esperar(respuesta?.status()).toBe(200);
    await esperar(pagina).toHaveTitle('Grano a Taza | Café y comunidad');
    await esperar(pagina.locator('html')).toHaveAttribute('lang', 'es');
    await esperar(
      pagina.getByRole('heading', { level: 1, name: 'Un buen café merece compartirse.' }),
    ).toBeVisible();
    await esperar(
      pagina.getByRole('link', { name: 'Conoce el proyecto' }),
    ).toHaveAttribute('href', 'https://github.com/CzruAyna/grano-a-taza');
    const sinDesbordamiento = await pagina.evaluate(
      () => document.documentElement.scrollWidth <= window.innerWidth,
    );
    esperar(sinDesbordamiento).toBe(true);

    await pagina.keyboard.press('Tab');
    await esperar(
      pagina.getByRole('link', { name: 'Saltar al contenido' }),
    ).toBeFocused();
    await pagina.keyboard.press('Enter');
    await esperar(pagina.getByRole('main')).toBeFocused();
    esperar(errores).toEqual([]);
  },
);

probar(
  'conserva el contenido al solicitar movimiento reducido',
  async ({ page: pagina }) => {
    await pagina.emulateMedia({ reducedMotion: 'reduce' });
    await pagina.goto('/');
    await esperar(
      pagina.getByRole('heading', { name: 'Estamos preparando la casa' }),
    ).toBeVisible();
  },
);
