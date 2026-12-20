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
  await page.getByRole('link',{name:'Guide'}).first().click();
  await expect(page.getByRole('heading',{name:'Animate Pip'})).toBeVisible();
  await page.goto(home);
  await page.getByRole('link',{name:'Launch editor'}).click();
  await expect(page.locator('.paper>canvas').first()).toBeVisible();
  await page.goto(home);
  await page.getByRole('link',{name:'Feedback'}).first().click();
  await expect(page).toHaveURL(/pixcanto\/feedback\.html$/);
  expect(errors).toEqual([]);
});

test('PixCanto support, privacy and contact form with simulated delivery',async ({page})=>{
  const errors = [];
  page.on('pageerror',err=>errors.push(err.message));
  const requests = [];
  await page.context().route('https://api.web3forms.com/**', async route => {
    requests.push(route.request().postDataJSON());
    await route.fulfill({json:{success:requests.length>1}});
  });
  await page.goto('/pixcanto/');
  const nav = page.getByRole('navigation',{name:'Main'});
  await nav.getByText('Support').click();
  await expect(page.locator('main a').first()).toHaveAttribute('href','https://ko-fi.com/goutamlab');
  await expect(page.locator('main a').first()).toContainText('Buy us a coffee');
  await page.getByText('How do I move to another computer?').click();
  await expect(page.getByText(/Transfer the .pls/)).toBeVisible();
  await page.getByRole('link',{name:'Ask a question'}).click();
  await expect(page.locator('[name=topic]')).toHaveValue('Get help');
  await page.getByRole('link',{name:'Privacy notice'}).click();
  await page.getByRole('link',{name:'privacy request form'}).click();
  await expect(page.locator('[name=topic]')).toHaveValue('Privacy request');
  await page.locator('[name=topic]').selectOption('Report a bug');
  const submit=page.getByRole('button',{name:'Send feedback'});
  await submit.click();
  expect(requests.length).toBe(0);
  await page.getByLabel('Email for a reply').fill('qa@example.invalid');
  await page.locator('textarea').fill('Test only');
  await submit.click();
  await expect(page.getByRole('status')).toContainText('confirm delivery');
  await expect(page.locator('textarea')).toHaveValue('Test only');
  await submit.click();
  await expect(page.getByRole('status')).toContainText('Message sent');
  expect(requests.length).toBe(2);
  expect(requests[1].subject).toBe('PixCanto beta feedback · Report a bug');
  expect(requests[1].email).toBe('qa@example.invalid');
  await expect(page.locator('textarea')).toHaveValue('');
  await page.getByRole('link',{name:'Credits'}).click();
  await expect(page.locator('footer')).not.toContainText('Fonts');
  await expect(page.getByText('Read font licenses')).toHaveAttribute('href','fonts.txt');
  await nav.getByText('Guide').click();
  await page.getByRole('button',{name:'Walk frame 3'}).click();
  await expect(page.locator('[aria-pressed=true]')).toHaveAttribute('aria-label','Walk frame 3');
  await page.locator('header .brand').click();
  await expect(page).toHaveURL(/pixcanto\/$/);
  expect(errors).toEqual([]);
});

test('Roadmap from support distinguishes prototypes, expands plans and opens feature feedback', async ({page}) => {
  await page.goto('/pixcanto/support.html');
  await page.getByRole('link', {name:'Roadmap'}).click();
  await expect(page).toHaveURL(/pixcanto\/#roadmap$/);
  const section = page.locator('#roadmap');
  await expect(section.locator('summary')).toHaveCount(7);
  await expect(section.getByText('Prototype', {exact:true})).toHaveCount(2);
  await expect(section.getByText('Planned', {exact:true})).toHaveCount(5);
  for (const width of [320,390,881,1024,1240]) {
    await page.setViewportSize({width, height:900});
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  }
  await section.getByText('Procedural levels').click();
  await expect(section.getByText(/Grow a forest/)).toBeVisible();
  await section.getByText('Engine plugins').click();
  await expect(section.getByText(/Free plugins for Unreal/)).toBeVisible();
  await section.getByRole('link', {name:/Suggest a feature/}).click();
  await expect(page.locator('select[name="topic"]')).toHaveValue('Suggest a feature');
});
