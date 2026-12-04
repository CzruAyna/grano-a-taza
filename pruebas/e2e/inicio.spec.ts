import { expect, test } from '@playwright/test';

test('entra, visita los tres lugares y vuelve sin scroll', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await expect(page.getByRole('heading', { name: 'Grano a Taza' })).toBeVisible();
  await page.getByRole('button', { name: 'Empuja.' }).focus();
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
  await page.getByRole('button', { name: 'Cambiar tema Leche o Espresso' }).click();
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-tema', 'leche');
  await page.getByRole('button', { name: 'Empuja.' }).click();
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
  await pausa.click();
  await expect(pausa).toHaveAttribute('aria-pressed', 'true');
  await expect(tinta).toHaveCSS('animation-play-state', 'paused');
  await page.getByRole('button', { name: 'Empuja.' }).click();
  await expect(page.getByRole('heading', { name: 'Pasa, estás en casa.' })).toBeFocused();
  await expect(tinta).toHaveCSS('animation-play-state', 'paused');
  await pausa.click();
  await expect(tinta).toHaveCSS('animation-play-state', 'running');
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect(tinta).toHaveCSS('animation-name', 'none');
  await expect(pausa).toBeHidden();
});
