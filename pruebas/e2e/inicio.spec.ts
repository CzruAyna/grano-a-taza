import { expect, test } from '@playwright/test';

test('entra, visita los tres lugares y vuelve sin scroll', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await expect(page.getByRole('heading', { name: 'Grano a Taza' })).toBeVisible();
  await page.getByRole('button', { name: 'Abrir la puerta de Donde Sanchito' }).focus();
  await page.keyboard.press('Enter');
  await expect(page.getByRole('heading', { name: 'Pasa, estás en casa.' })).toBeFocused();

  const plano = page.getByRole('navigation', { name: 'Plano de la cafetería' });
  for (const lugar of ['Compartir', 'La cafetería', 'Conocer']) {
    await plano.getByRole('button', { name: lugar }).click();
    await expect(page.getByRole('heading', { name: lugar })).toBeFocused();
    expect(
      await page.evaluate(() => document.documentElement.scrollHeight <= innerHeight),
    ).toBe(true);
    await page.keyboard.press('Escape');
    await expect(
      page.getByRole('heading', { name: 'Pasa, estás en casa.' }),
    ).toBeFocused();
  }
});

test('recuerda el tema y muestra el estado del acceso', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'dark' });
  await page.goto('/');
  await page.locator('summary').click();
  await page.getByRole('button', { name: 'Cambiar tema Leche o Espresso' }).click();
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-tema', 'leche');
  await page.getByRole('button', { name: 'Abrir la puerta de Donde Sanchito' }).click();
  await page
    .getByRole('navigation', { name: 'Plano de la cafetería' })
    .getByRole('button', { name: 'Compartir' })
    .click();
  await page.getByRole('button', { name: 'Tengo café' }).click();
  await expect(page.getByRole('status')).toHaveText(
    'Tengo café: el acceso llegará pronto.',
  );
});

test('permite pausar las tintas y respeta el movimiento reducido', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto('/');
  const pausa = page.getByRole('button', { name: 'Pausar colores' });
  const tinta = page.locator('.tinta-rosa').first();
  await page.locator('summary').click();
  await pausa.click();
  await expect(pausa).toHaveAttribute('aria-pressed', 'true');
  await expect(tinta).toHaveCSS('animation-play-state', 'paused');
  await page.getByRole('button', { name: 'Abrir la puerta de Donde Sanchito' }).click();
  await expect(page.getByRole('heading', { name: 'Pasa, estás en casa.' })).toBeFocused();
  await expect(tinta).toHaveCSS('animation-play-state', 'paused');
  await page.locator('summary').click();
  await pausa.click();
  await expect(tinta).toHaveCSS('animation-play-state', 'running');
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect(tinta).toHaveCSS('animation-name', 'none');
  await expect(pausa).toBeHidden();
});

test('la fotografía llena la pantalla y solo la puerta abre la entrada', async ({
  page,
}) => {
  await page.goto('/');
  const foto = await page.locator('.fachada').boundingBox();
  const pantalla = page.viewportSize()!;
  expect(foto!.width).toBeGreaterThanOrEqual(pantalla.width - 1);
  expect(foto!.height).toBeGreaterThanOrEqual(pantalla.height - 1);
  const puerta = page.getByRole('button', { name: 'Abrir la puerta de Donde Sanchito' });
  await page.mouse.click(12, pantalla.height / 2);
  await expect(puerta).toBeVisible();
  const punto = { x: foto!.x + foto!.width * 0.47, y: foto!.y + foto!.height * 0.53 };
  if (test.info().project.use.hasTouch) await page.touchscreen.tap(punto.x, punto.y);
  else await page.mouse.click(punto.x, punto.y);
  await expect(page.locator('.fachada')).toHaveAttribute('data-abriendo', 'true');
  await expect(page.getByRole('heading', { name: 'Pasa, estás en casa.' })).toBeFocused();
});
