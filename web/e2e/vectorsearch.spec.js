import { expect, test } from '@playwright/test'

test('the lab searches a vector and benchmarks all three indexes', async ({ page }) => {
  const pageErrors = []
  page.on('pageerror', (error) => pageErrors.push(error.message))

  await page.goto('/')
  await expect(page.getByRole('heading', { name: /nearest is a direction/i })).toBeVisible()

  await page.getByRole('button', { name: /search this vector/i }).click()
  await expect(page.locator('.neighbor-row')).toHaveCount(5)

  await page.getByRole('button', { name: /run benchmark/i }).click()
  await expect(page.locator('.benchmark-row')).toHaveCount(3)
  await expect(page.getByText(/Recall@5/)).toBeVisible()

  expect(pageErrors).toEqual([])
})

test('ask returns an extractive answer with citations', async ({ page }) => {
  await page.goto('/ask')
  await page.getByRole('button', { name: 'What is HNSW and why is it approximate?' }).click()

  await expect(page.getByRole('heading', { name: /from the retrieved passages/i })).toBeVisible()
  await expect(page.locator('.source-row').first()).toBeVisible()
  await expect(page.getByText(/256D · hash-256/)).toBeVisible()
})

test('a passage can be added to the library and deleted', async ({ page }) => {
  const title = `E2E passage ${Date.now()}`
  page.on('dialog', (dialog) => void dialog.accept())

  await page.goto('/library')
  await expect(page.getByRole('heading', { name: /passages in the index/i })).toBeVisible()

  await page.getByPlaceholder('A short, specific title').fill(title)
  await page.getByPlaceholder('Vector search').fill('Testing')
  await page.getByPlaceholder('hnsw, recall, graphs').fill('e2e, index')
  await page
    .getByPlaceholder(/At least 20 characters/i)
    .fill('A deterministic passage added by the browser test to prove the index rebuild path.')
  await page.getByRole('button', { name: /add and index/i }).click()

  await expect(page.getByRole('heading', { name: title })).toBeVisible()
  await page.getByRole('button', { name: `Delete ${title}` }).click()
  await expect(page.getByRole('heading', { name: title })).toHaveCount(0)
})
