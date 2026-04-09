import { test, expect } from '@playwright/test'
import { PresentationPage } from './pages/PresentationPage'

test.describe('Slide Navigation', () => {
  test('loads on slide 1', async ({ page }) => {
    const pres = new PresentationPage(page)
    await pres.goto()
    await expect(pres.slideContent).toBeVisible()
    expect(await pres.currentSlideNumber()).toBe(1)
  })

  test('prev button is disabled on the first slide', async ({ page }) => {
    const pres = new PresentationPage(page)
    await pres.goto()
    await expect(pres.prevBtn).toBeDisabled()
  })

  test('next button advances to slide 2', async ({ page }) => {
    const pres = new PresentationPage(page)
    await pres.goto()
    await pres.nextBtn.click()
    await page.waitForTimeout(500)
    expect(await pres.currentSlideNumber()).toBe(2)
  })

  test('prev button goes back after advancing', async ({ page }) => {
    const pres = new PresentationPage(page)
    await pres.goto()
    await pres.nextBtn.click()
    await page.waitForTimeout(400)
    await pres.prevBtn.click()
    await page.waitForTimeout(400)
    expect(await pres.currentSlideNumber()).toBe(1)
  })

  test('ArrowRight key advances slide', async ({ page }) => {
    const pres = new PresentationPage(page)
    await pres.goto()
    await pres.pressArrow('right')
    expect(await pres.currentSlideNumber()).toBe(2)
  })

  test('ArrowLeft key goes back', async ({ page }) => {
    const pres = new PresentationPage(page)
    await pres.goto()
    await pres.advanceSlides(3)
    await pres.pressArrow('left')
    expect(await pres.currentSlideNumber()).toBe(3)
  })

  test('digit key "5" jumps to slide 5', async ({ page }) => {
    const pres = new PresentationPage(page)
    await pres.goto()
    await pres.pressDigit(5)
    expect(await pres.currentSlideNumber()).toBe(5)
  })

  test('digit key "1" returns to slide 1', async ({ page }) => {
    const pres = new PresentationPage(page)
    await pres.goto()
    await pres.advanceSlides(4)
    await pres.pressDigit(1)
    expect(await pres.currentSlideNumber()).toBe(1)
  })

  test('can walk all 10 slides forward', async ({ page }) => {
    const pres = new PresentationPage(page)
    await pres.goto()
    await pres.advanceSlides(9)
    expect(await pres.currentSlideNumber()).toBe(10)
    await expect(pres.nextBtn).toBeDisabled()
  })

  test('next button is disabled on the last slide', async ({ page }) => {
    const pres = new PresentationPage(page)
    await pres.goto()
    await pres.advanceSlides(9)
    await expect(pres.nextBtn).toBeDisabled()
  })

  test('sidebar is visible with slide titles', async ({ page }) => {
    const pres = new PresentationPage(page)
    await pres.goto()
    await expect(page.locator('nav')).toBeVisible()
    // SmartOSC brand visible in sidebar
    await expect(page.getByText('SmartOSC', { exact: true }).first()).toBeVisible()
  })

  test('progress counter updates correctly', async ({ page }) => {
    const pres = new PresentationPage(page)
    await pres.goto()
    const text = await pres.slideCounter.textContent()
    expect(text).toContain('01')
    expect(text).toContain('10')
  })
})
