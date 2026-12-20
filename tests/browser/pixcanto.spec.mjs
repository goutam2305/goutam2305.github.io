import { test, expect } from '@playwright/test';

test('PixCanto gallery, responsive walk, hands-on examples and feedback', async ({ page }) => {
  test.setTimeout(90000);
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('console', msg => { if (msg.type() === 'error') errors.push(msg.text()); });
  await page.goto('/');
  await page.getByRole('link', {name:'PixCanto', exact:true}).click();
  await expect(page).toHaveTitle(/PixCanto/);
  await page.getByRole('button', {name:'Pause walk'}).click();
  await page.getByRole('button', {name:'Walk frame 4'}).click();
  await expect(page.locator('[aria-pressed="true"]')).toHaveAttribute('aria-label','Walk frame 4');
  await page.getByRole('button', {name:'Play walk'}).click();
  await expect(page.locator('[aria-pressed="true"]')).not.toHaveAttribute('aria-label','Walk frame 4');
  await page.emulateMedia({ reducedMotion:'reduce',colorScheme:'dark' });
  await expect(page.getByRole('button', {name:'Play walk'})).toBeVisible();
  for (const width of [320,390,768,850,1024,1440]) {
    await page.setViewportSize({ width, height:870 });
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth && [...document.querySelectorAll('h1 span,.links')].every(e=>e.scrollWidth <= e.clientWidth))).toBe(true);
  }
  const home = page.url();
  for (const [name, target] of [['Puppet pins','Puppet handles'],['Lattice','Lattice handles'],['Layer FX','Layer effects']]) {
    await page.goto(home);
    const card = page.locator('details').filter({hasText:name});
    if (!await card.locator('a').isVisible()) await card.locator('summary').click();
    await expect(page.locator('.sample img')).toHaveAttribute('src', name === 'Layer FX' ? 'effects.png' : name.split(' ')[0].toLowerCase()+'.png');
    await card.locator('a').click();
    await expect(page.getByRole(name === 'Layer FX' ? 'dialog' : 'button',{name:target,exact:true})).toBeVisible();
  }
  await page.goto(home);
  await page.getByRole('link',{name:'Try an example'}).click();
  await expect(page.locator('.paper>canvas').first()).toBeVisible();
  await page.goto(home);
  await page.getByRole('link',{name:'Guide'}).click();
  await expect(page.getByRole('heading',{name:'Animate Pip'})).toBeVisible();
  await page.goto(home);
  await page.getByRole('link',{name:'Launch editor'}).click();
  await expect(page.locator('.paper>canvas').first()).toBeVisible();
  await page.goto(home);
  await page.getByRole('link',{name:'Feedback'}).first().click();
  await expect(page.getByLabel('Topic')).toHaveValue('PixCanto beta feedback');
  let subject;
  await page.context().route('https://api.web3forms.com/**', async route => {
    subject = route.request().postDataJSON().subject;
    await route.fulfill({json:{success:true}});
  });
  await page.getByLabel('Your name').fill('Local test');
  await page.getByLabel('Your email').fill('qa@example.invalid');
  await page.locator('textarea').fill('Test only');
  await page.getByRole('button',{name:'Send message'}).click();
  await expect(page.getByRole('status')).toContainText('Message sent');
  expect(subject).toContain('PixCanto beta feedback');
  expect(errors).toEqual([]);
});
