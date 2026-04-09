import { test, expect } from '@playwright/test'
import { PresentationPage } from './pages/PresentationPage'

test.describe('API Key Modal', () => {
  test('modal opens when key icon is clicked', async ({ page }) => {
    const pres = new PresentationPage(page)
    await pres.goto()
    await pres.apiKeyBtn.click()
    await expect(page.getByText('Claude API Key')).toBeVisible()
    await expect(pres.apiKeyInput).toBeVisible()
  })

  test('modal closes on Cancel', async ({ page }) => {
    const pres = new PresentationPage(page)
    await pres.goto()
    await pres.apiKeyBtn.click()
    await expect(pres.apiKeyInput).toBeVisible()
    await pres.apiKeyCancel.click()
    await expect(pres.apiKeyInput).not.toBeVisible()
  })

  test('modal closes on backdrop click', async ({ page }) => {
    const pres = new PresentationPage(page)
    await pres.goto()
    await pres.apiKeyBtn.click()
    await expect(pres.apiKeyInput).toBeVisible()
    // Click the backdrop (outside the modal card)
    await page.mouse.click(50, 50)
    await expect(pres.apiKeyInput).not.toBeVisible()
  })

  test('save button is disabled with empty input', async ({ page }) => {
    const pres = new PresentationPage(page)
    await pres.goto()
    await pres.apiKeyBtn.click()
    await expect(pres.apiKeySave).toBeDisabled()
  })

  test('save button is disabled for invalid key format', async ({ page }) => {
    const pres = new PresentationPage(page)
    await pres.goto()
    await pres.apiKeyBtn.click()
    await pres.apiKeyInput.fill('not-a-valid-key')
    await expect(pres.apiKeySave).toBeDisabled()
    await expect(page.getByText('Key should start with sk-ant-')).toBeVisible()
  })

  test('save button enables for valid key format', async ({ page }) => {
    const pres = new PresentationPage(page)
    await pres.goto()
    await pres.apiKeyBtn.click()
    await pres.apiKeyInput.fill('sk-ant-api03-test123')
    await expect(pres.apiKeySave).toBeEnabled()
  })

  test('modal shows demo-only security warning', async ({ page }) => {
    const pres = new PresentationPage(page)
    await pres.goto()
    await pres.apiKeyBtn.click()
    await expect(page.getByText('Demo use only')).toBeVisible()
  })

  test('keyboard does not navigate while modal is open', async ({ page }) => {
    const pres = new PresentationPage(page)
    await pres.goto()
    const initialSlide = await pres.currentSlideNumber()
    await pres.apiKeyBtn.click()
    await expect(pres.apiKeyInput).toBeVisible()
    // Arrow key should NOT change slide while modal is open
    await page.keyboard.press('ArrowRight')
    await page.waitForTimeout(300)
    expect(await pres.currentSlideNumber()).toBe(initialSlide)
  })
})
