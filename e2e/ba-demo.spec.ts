import { test, expect } from '@playwright/test'
import { PresentationPage } from './pages/PresentationPage'

test.describe('BA Demo (Slide 5)', () => {
  test.beforeEach(async ({ page }) => {
    const pres = new PresentationPage(page)
    await pres.goto()
    await pres.goToBaDemo()
  })

  test('BA demo slide is visible with heading', async ({ page }) => {
    await expect(page.getByText('BA Transformation').first()).toBeVisible()
  })

  test('textarea is present and accepts input', async ({ page }) => {
    const pres = new PresentationPage(page)
    await pres.baInput.fill('Users want a faster checkout experience')
    await expect(pres.baInput).toHaveValue('Users want a faster checkout experience')
  })

  test('analyze button is disabled when input is empty', async ({ page }) => {
    const pres = new PresentationPage(page)
    await expect(pres.baAnalyzeBtn).toBeDisabled()
  })

  test('analyze button enables after typing input', async ({ page }) => {
    const pres = new PresentationPage(page)
    await pres.baInput.fill('Need compliance reporting for the finance team')
    await expect(pres.baAnalyzeBtn).toBeEnabled()
  })

  test('sample prompt chips are visible', async ({ page }) => {
    // At least one sample prompt chip should exist
    const chips = page.locator('button').filter({ hasText: /Faster Checkout|Compliance|Mobile|Dashboard/ })
    await expect(chips.first()).toBeVisible()
  })

  test('clicking a sample prompt fills the textarea', async ({ page }) => {
    const pres = new PresentationPage(page)
    const chip = page.locator('button').filter({ hasText: 'Faster Checkout' }).first()
    await chip.click()
    const value = await pres.baInput.inputValue()
    expect(value.length).toBeGreaterThan(10)
  })

  test('analyze with AI runs and produces output (mock mode)', async ({ page }) => {
    test.setTimeout(120000)
    const pres = new PresentationPage(page)
    const chip = page.locator('button').filter({ hasText: 'Faster Checkout' }).first()
    await chip.click()
    await expect(pres.baAnalyzeBtn).toBeEnabled()
    await pres.baAnalyzeBtn.click()

    // Button disables while streaming
    await expect(pres.baAnalyzeBtn).toBeDisabled()

    // Wait for analysis to complete (mock streaming ~25s)
    await pres.waitForStreamingComplete('ba-analyze-btn', 90000)

    // Output section should now have structured content
    await expect(page.getByText('Ambiguities Detected').first()).toBeVisible({ timeout: 10000 })
  })

  test('output contains clarifying questions after analysis', async ({ page }) => {
    test.setTimeout(120000)
    const pres = new PresentationPage(page)
    const chip = page.locator('button').filter({ hasText: 'Faster Checkout' }).first()
    await chip.click()
    await pres.baAnalyzeBtn.click()
    await pres.waitForStreamingComplete('ba-analyze-btn', 90000)
    await expect(page.getByText('Clarifying Questions').first()).toBeVisible({ timeout: 10000 })
  })

  test('output contains user stories after analysis', async ({ page }) => {
    test.setTimeout(120000)
    const pres = new PresentationPage(page)
    const chip = page.locator('button').filter({ hasText: 'Faster Checkout' }).first()
    await chip.click()
    await pres.baAnalyzeBtn.click()
    await pres.waitForStreamingComplete('ba-analyze-btn', 90000)
    await expect(page.getByText('User Stories Generated').first()).toBeVisible({ timeout: 10000 })
  })
})
