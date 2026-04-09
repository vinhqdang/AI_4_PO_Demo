import type { Page, Locator } from '@playwright/test'

/**
 * Page Object Model for the AI for BA/PO presentation.
 */
export class PresentationPage {
  readonly page: Page

  // Navigation
  readonly prevBtn: Locator
  readonly nextBtn: Locator
  readonly slideCounter: Locator
  readonly slideContent: Locator
  readonly apiKeyBtn: Locator

  // API key modal
  readonly apiKeyInput: Locator
  readonly apiKeySave: Locator
  readonly apiKeyCancel: Locator

  // BA demo
  readonly baInput: Locator
  readonly baAnalyzeBtn: Locator

  // PO demo
  readonly poPrioritizeBtn: Locator

  constructor(page: Page) {
    this.page = page

    this.prevBtn = page.getByTestId('prev-slide')
    this.nextBtn = page.getByTestId('next-slide')
    this.slideCounter = page.getByTestId('slide-counter')
    this.slideContent = page.getByTestId('slide-content')
    this.apiKeyBtn = page.getByTestId('api-key-btn')

    this.apiKeyInput = page.getByTestId('api-key-input')
    this.apiKeySave = page.getByTestId('api-key-save')
    this.apiKeyCancel = page.getByTestId('api-key-cancel')

    this.baInput = page.getByTestId('ba-input')
    this.baAnalyzeBtn = page.getByTestId('ba-analyze-btn')

    this.poPrioritizeBtn = page.getByTestId('po-prioritize-btn')
  }

  async goto() {
    await this.page.goto('/')
    // Ensure page body has focus so keyboard events are captured
    await this.page.locator('body').click({ position: { x: 400, y: 300 } })
    await this.page.waitForTimeout(200)
  }

  /** Returns the current slide number shown in the counter (1-based). */
  async currentSlideNumber(): Promise<number> {
    const text = await this.slideCounter.textContent()
    const match = text?.match(/(\d+)/)
    return match ? parseInt(match[1]) : 0
  }

  /** Clicks next N times with a short wait between. */
  async advanceSlides(count: number) {
    for (let i = 0; i < count; i++) {
      await this.nextBtn.click()
      await this.page.waitForTimeout(400)
    }
  }

  /** Presses arrow key to navigate. */
  async pressArrow(direction: 'right' | 'left') {
    await this.page.keyboard.press(direction === 'right' ? 'ArrowRight' : 'ArrowLeft')
    await this.page.waitForTimeout(400)
  }

  /** Presses a digit key (1-9) for direct slide jump. */
  async pressDigit(digit: number) {
    await this.page.keyboard.press(String(digit))
    await this.page.waitForTimeout(400)
  }

  /** Clicks a sidebar nav item by slide title text. */
  async clickSidebarSlide(titleText: string) {
    await this.page.getByRole('button', { name: titleText }).click()
    await this.page.waitForTimeout(400)
  }

  /** Navigates directly to the BA demo slide (slide 5 = index 4, key "5"). */
  async goToBaDemo() {
    await this.advanceSlides(4)
  }

  /** Navigates directly to the PO demo slide (slide 6 = index 5, key "6"). */
  async goToPoDemo() {
    await this.advanceSlides(5)
  }

  /** Waits for streaming to complete (analyze button re-enables). */
  async waitForStreamingComplete(btnTestId: string, timeout = 60000) {
    await this.page.getByTestId(btnTestId).waitFor({ state: 'visible' })
    await this.page.waitForFunction(
      (tid) => {
        const btn = document.querySelector(`[data-testid="${tid}"]`) as HTMLButtonElement | null
        return btn && !btn.disabled
      },
      btnTestId,
      { timeout },
    )
  }
}
