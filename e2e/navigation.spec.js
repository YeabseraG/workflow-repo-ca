import { test, expect } from '@playwright/test'

test.describe('Navigation', () => {
  test('Venue container is visible on home page', async ({ page }) => {
    await page.goto('http://localhost:5173')
    const venueContainer = page.locator('#venue-container')
    await expect(venueContainer).toBeVisible()
    await expect(venueContainer).toHaveText(/Loading.../i)
  })
})
