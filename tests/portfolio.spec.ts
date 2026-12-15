import {expect,test} from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'
import {createHash} from 'node:crypto'

test('home navigation, internal pages and custom 404s',async ({page})=>{
  await page.goto('/')
  await expect(page.getByRole('heading',{level:1})).toContainText('Pritom Sarker')
  await page.getByRole('link',{name:'View My Work'}).click()
  await expect(page).toHaveURL(/#featured-projects$/)
  await page.getByRole('link',{name:'View All Projects'}).click()
  await expect(page.getByRole('heading',{level:1})).toHaveText('Building Solutions That Make a Difference')
  const navigation=page.getByRole('navigation',{name:'Primary',exact:true})
  for(const label of ['About','Skills','Projects','Experience','Contact','Home']) {
    await navigation.getByRole('link',{name:label,exact:true}).click()
    await expect(navigation.getByRole('link',{name:label,exact:true})).toHaveAttribute('aria-current','page')
    await expect(page.getByRole('heading',{level:1})).toBeVisible()
  }
  for(const path of ['/projects/tasin-enterprise','/lab','/blog']) {
    expect((await page.goto(path))?.status()).toBe(200)
    await expect(page.locator('.page-heading h1')).toBeVisible()
  }
  for(const path of ['/missing','/projects/missing','/blog/missing']) {
    expect((await page.goto(path))?.status()).toBe(404)
    await expect(page.getByRole('heading',{level:1})).toHaveText('Page not found.')
  }
})

test('mobile menu, responsive widths and screenshots',async ({page,browserName},info)=>{
  test.setTimeout(120000)
  for(const width of [320,375,390,430,768,1024,1280,1440,1920]) {
    await page.setViewportSize({width,height:900})
    await page.goto('/',{waitUntil:'domcontentloaded'})
    expect(await page.evaluate(()=>document.documentElement.scrollWidth),String(width)).toBeLessThanOrEqual(width)
    if(browserName==='chromium' && (width===390 || width===1440)){
      await page.evaluate(()=>document.fonts.ready)
      await page.screenshot({path:info.outputPath('home-'+width+'.png'),fullPage:true})
    }
  }
  const pages=[['about','/about'],['skills','/skills'],['projects','/projects'],['case-study','/projects/tasin-enterprise'],['experience','/experience'],['contact','/contact']]
  for(const width of [390,1440]) {
    await page.setViewportSize({width,height:900})
    for(const [name,url] of pages) {
      await page.goto(url,{waitUntil:'domcontentloaded'})
      expect(await page.evaluate(()=>document.documentElement.scrollWidth),name+' '+width).toBeLessThanOrEqual(width)
      if(browserName==='chromium' && (width===1440 || name==='contact' || name==='projects')) {
        await page.evaluate(()=>document.fonts.ready)
        await page.screenshot({path:info.outputPath(name+'-'+width+'.png'),fullPage:true})
      }
    }
  }
  await page.setViewportSize({width:390,height:844})
  await page.goto('/')
  const menu=page.getByRole('button',{name:'Open menu'})
  await menu.click()
  await expect(page.getByRole('navigation',{name:'Mobile primary'}).getByRole('link',{name:'Home'})).toBeFocused()
  if(browserName==='chromium') await page.screenshot({path:info.outputPath('mobile-navigation.png')})
  await page.keyboard.press('Escape')
  await expect(menu).toBeFocused()
  await expect(menu).toHaveAttribute('aria-expanded','false')
})

test('supplied portraits, reduced motion and accessibility',async ({page})=>{
  await page.goto('/')
  await expect(page.getByRole('img',{name:'Pritom Sarker in a navy hoodie'})).toBeVisible()
  await expect(page.locator('.developer-code')).toHaveCSS('animation-name','none')
  await expect(page.locator('.portrait-orbit')).toBeVisible()
  const result=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa']).analyze()
  expect(result.violations).toEqual([])
  await page.goto('/about')
  await expect(page.getByRole('img',{name:'Pritom Sarker',exact:true})).toBeVisible()
})

test('project filters, case studies, social links and original CV',async ({page,request})=>{
  await page.goto('/projects')
  await expect(page.getByRole('heading',{name:'QueryMind',level:2})).toBeVisible()
  await page.getByRole('button',{name:'AI & ML',exact:true}).click()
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
  await expect(page.getByRole('link',{name:'pritomsarker406@gmail.com',exact:true}).first()).toHaveAttribute('href','mailto:pritomsarker406@gmail.com')
  await expect(page.getByRole('link',{name:'WhatsApp — Click to Chat',exact:false})).toHaveAttribute('href',/^https:\/\/wa.me\/8801575738980\?text=/)
  await expect(page.getByRole('link',{name:'LinkedIn',exact:true}).first()).toHaveAttribute('href',/linkedin.com\/in\/pritom-sarker-/)
  const resume=await request.get('/pritom-sarker-resume.pdf')
  expect(resume.status()).toBe(200)
  expect(resume.headers()['content-type']).toContain('application/pdf')
  expect(createHash('sha256').update(await resume.body()).digest('hex')).toBe('eaef8bc657e7f3abe2a09e7ee396a371217e8e0b8e79b4572e5a57c5b7d31969')
  await page.goto('/about')
  const download=page.waitForEvent('download')
  await page.getByRole('link',{name:'Download CV'}).click()
  expect((await download).suggestedFilename()).toBe('pritom-sarker-resume.pdf')
  const viewResume=page.getByRole('link',{name:'View Resume',exact:true})
  await expect(viewResume).toHaveAttribute('href','/pritom-sarker-resume.pdf')
  await expect(viewResume).not.toHaveAttribute('download',/.*/)
})

test('TASIN walkthrough and verified current role',async ({page})=>{
  await page.route('https://drive.google.com/**/preview', route=>route.fulfill({contentType:'text/html',body:'<title>Test preview</title>'}))
  await page.goto('/')
  await expect(page.getByRole('heading',{name:'TASIN Enterprise',exact:true})).toBeVisible()
  await page.getByText('Watch the TASIN Enterprise walkthrough',{exact:true}).click()
  await expect(page.getByRole('link',{name:'Open video in Google Drive'})).toHaveAttribute('href',/1zAqlSKq9xeJUk4Wv1p83QTN6mFKD36uI/)
  await page.getByRole('button',{name:'Play TASIN Enterprise overview'}).click()
  await expect(page.locator('iframe[title="TASIN Enterprise project overview"]')).toHaveAttribute('src',/\/preview$/)
  await page.locator('#featured-projects article').filter({has:page.getByRole('heading',{name:'TASIN Enterprise',exact:true})}).getByRole('link',{name:'View case study'}).click()
  await expect(page.getByRole('heading',{level:1})).toHaveText('TASIN Enterprise')
  await expect(page.getByRole('link',{name:'Backend source'})).toHaveAttribute('href',/Rent-A-Car-server$/)
  await expect(page.getByRole('link',{name:'Frontend source'})).toHaveAttribute('href',/Rent-A-Car-client$/)
  await page.goto('/experience')
  await expect(page.getByText('April 2026 – Present',{exact:true})).toBeVisible()
  await expect(page.getByRole('heading',{name:'Training & Certifications',exact:true})).toBeVisible()
})

test('contact validation and available submission flow',async ({page})=>{
  await page.goto('/contact')
  const form=page.locator('.contact-form')
  const button=form.getByRole('button')
  const serverEnabled=(await button.textContent())?.includes('Send Message')
  await button.click()
  expect(await form.evaluate(node=>(node as HTMLFormElement).checkValidity())).toBe(false)
  await form.getByLabel('Your Name').fill('Test Visitor')
  await form.getByLabel('Your Email').fill('visitor@example.com')
  await form.getByLabel('Subject').selectOption('Project Inquiry')
  await form.getByLabel('Your Message').fill('I would like to discuss a Python project.')
  if(serverEnabled) {
    await page.route('**/api/contact', route=>route.fulfill({status:200,json:{ok:true}}))
    await button.click()
    await expect(form.getByRole('status')).toHaveText('Your inquiry was accepted for delivery.')
  } else {
    await button.click()
    await expect(form.getByRole('link',{name:'Open email draft'})).toHaveAttribute('href',/^mailto:pritomsarker406@gmail.com\?subject=Project%20Inquiry/)
  }
})
