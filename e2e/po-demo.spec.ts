import { test, expect } from '@playwright/test'
import { PresentationPage } from './pages/PresentationPage'

test.describe('PO Demo (Slide 6)', () => {
  test.beforeEach(async ({ page }) => {
    const pres = new PresentationPage(page)
    await pres.goto()
    await pres.goToPoDemo()
  })

  test('PO demo slide is visible with heading', async ({ page }) => {
    await expect(page.getByText('PO Transformation').first()).toBeVisible()
  })

  test('prioritize button is visible and enabled', async ({ page }) => {
    const pres = new PresentationPage(page)
    await expect(pres.poPrioritizeBtn).toBeVisible()
    await expect(pres.poPrioritizeBtn).toBeEnabled()
  })

  test('backlog items are shown before prioritization', async ({ page }) => {
    // Should show at least several backlog items
    await expect(page.getByText('Single Sign-On (SSO) Integration')).toBeVisible()
    await expect(page.getByText('GDPR Data Deletion Workflow')).toBeVisible()
  })

  test('prioritize button triggers AI and shows MoSCoW lanes', async ({ page }) => {
    const pres = new PresentationPage(page)
    await pres.poPrioritizeBtn.click()

    // Button disables while streaming
    await expect(pres.poPrioritizeBtn).toBeDisabled()

    // Wait for completion
    await pres.waitForStreamingComplete('po-prioritize-btn', 90000)

    // Must Have lane should appear
    await expect(page.getByTestId('moscow-lane-must')).toBeVisible({ timeout: 10000 })
  })

  test('all four MoSCoW lanes appear after prioritization', async ({ page }) => {
    const pres = new PresentationPage(page)
    await pres.poPrioritizeBtn.click()
    await pres.waitForStreamingComplete('po-prioritize-btn', 90000)

    await expect(page.getByTestId('moscow-lane-must')).toBeVisible({ timeout: 10000 })
    await expect(page.getByTestId('moscow-lane-should')).toBeVisible({ timeout: 5000 })
    await expect(page.getByTestId('moscow-lane-could')).toBeVisible({ timeout: 5000 })
    await expect(page.getByTestId('moscow-lane-wont')).toBeVisible({ timeout: 5000 })
  })

  test('sprint goal appears in sprint plan panel', async ({ page }) => {
    const pres = new PresentationPage(page)
    await pres.poPrioritizeBtn.click()
    await pres.waitForStreamingComplete('po-prioritize-btn', 90000)

    await expect(page.getByText('Sprint Goal')).toBeVisible({ timeout: 10000 })
  })

  test('capacity bar appears in sprint plan', async ({ page }) => {
    const pres = new PresentationPage(page)
    await pres.poPrioritizeBtn.click()
    await pres.waitForStreamingComplete('po-prioritize-btn', 90000)

    await expect(page.getByText('Capacity Usage')).toBeVisible({ timeout: 10000 })
  })
})
