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
