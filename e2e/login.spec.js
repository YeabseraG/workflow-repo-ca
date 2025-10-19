import { test, expect } from '@playwright/test'
import 'dotenv/config'

test.describe('Login', () => {
  test('Login button exists on home page', async ({ page }) => {
    await page.goto('http://localhost:5173')
    const loginButton = page.locator('text=Login')
    await expect(loginButton).toBeVisible()
  })
})
