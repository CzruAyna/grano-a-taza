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

probar(
  'filtra el catálogo y recalcula la receta al cambiar la dosis',
  async ({ page: pagina }) => {
    await pagina.goto('/');
    await pagina
      .getByRole('combobox', { name: 'Proceso', exact: true })
      .selectOption('Natural');
    await esperar(pagina.getByRole('heading', { name: 'Yirgacheffe' })).toBeVisible();
    await esperar(pagina.getByRole('heading', { name: 'Caranavi' })).toHaveCount(0);
    await pagina
      .getByRole('combobox', { name: 'Método', exact: true })
      .selectOption('Espresso');
    await pagina.getByLabel('Café en gramos').fill('18');
    await esperar(pagina.locator('output')).toHaveText('36 g de bebida en taza');
    await pagina.getByLabel('Café en gramos').fill('');
    await esperar(pagina.locator('output')).toContainText('Introduce entre 1 y 200');
  },
);
