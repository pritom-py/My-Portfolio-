import {expect,test} from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'
test('navigation and optional routes',async ({page})=>{
  await page.goto('/',{waitUntil:'domcontentloaded'})
  await expect(page.getByRole('heading',{level:1})).toContainText('Intelligent Solutions')
  await page.getByRole('link',{name:'See Projects'}).click()
  await expect(page.getByRole('heading',{level:1})).toHaveText('Projects.')
  for(const path of ['/about','/skills','/experience','/lab','/blog','/contact']) {
    const response=await page.goto(path,{waitUntil:'domcontentloaded'})
    expect(response?.status()).toBe(200)
    await expect(page.getByRole('heading',{level:1})).toBeVisible()
  }
  for(const path of ['/missing','/projects/missing','/blog/missing']) {
    const response=await page.goto(path,{waitUntil:'domcontentloaded'})
    expect(response?.status()).toBe(404)
    await expect(page.getByRole('heading',{level:1})).toHaveText('Page not found.')
  }
})
test('mobile menu and responsive widths',async ({page,browserName},info)=>{
  for(const width of [320,375,390,430,768,1024,1280,1440,1672,1920]) {
    await page.setViewportSize({width,height:900})
    await page.goto('/',{waitUntil:'domcontentloaded'})
    expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width)
    if(browserName==='chromium' && [390,768,1440].includes(width)) await page.screenshot({path:info.outputPath('home-'+width+'.png'),fullPage:true})
  }
  await page.setViewportSize({width:390,height:844})
  const menu=page.getByRole('button',{name:'Open menu'})
  await menu.click()
  await expect(page.getByRole('navigation',{name:'Mobile primary'}).getByRole('link',{name:'Home'})).toBeFocused()
  await page.keyboard.press('Escape')
  await expect(menu).toBeFocused()
  await expect(menu).toHaveAttribute('aria-expanded','false')
})
test('reduced-motion wave fallback and homepage accessibility',async ({page})=>{
  await page.goto('/',{waitUntil:'domcontentloaded'})
  await expect(page.locator('[data-wave=fallback]')).toBeVisible()
  const result=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa']).analyze()
  expect(result.violations).toEqual([])
})
test('project filters, case study, contact links and resume',async ({page,request})=>{
  await page.goto('/projects')
  await expect(page.getByRole('heading',{name:'QueryMind',level:2})).toBeVisible()
  await page.getByLabel('Category').selectOption('AI & ML')
  await expect(page).toHaveURL(/category=AI/)
  await expect(page.getByRole('heading',{name:'Rent-a-Car Management Platform'})).toHaveCount(0)
  await page.getByRole('searchbox',{name:'Search projects'}).fill('QueryMind')
  await expect(page.getByRole('status')).toHaveText('1 project')
  await page.reload()
  await expect(page.getByRole('searchbox',{name:'Search projects'})).toHaveValue('QueryMind')
  await page.getByRole('link',{name:'View case study'}).click()
  await expect(page.getByRole('heading',{level:1})).toHaveText('QueryMind')
  await expect(page.getByRole('link',{name:'Source code'})).toHaveAttribute('href','https://github.com/pritom-py/QueryMind')
  await page.goto('/contact')
  await expect(page.getByRole('link',{name:'pritom.sarker.dip@gmail.com'})).toHaveAttribute('href','mailto:pritom.sarker.dip@gmail.com')
  const resume=await request.get('/pritom-sarker-resume.pdf')
  expect(resume.status()).toBe(200)
  expect(resume.headers()['content-type']).toContain('application/pdf')
  await page.goto('/about')
  const download=page.waitForEvent('download')
  await page.getByRole('link',{name:'Download Resume'}).click()
  expect((await download).suggestedFilename()).toBe('pritom-sarker-resume.pdf')
})
