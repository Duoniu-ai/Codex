#!/usr/bin/env node

import { createRequire } from 'node:module'
import { mkdir, writeFile } from 'node:fs/promises'
import path from 'node:path'
import process from 'node:process'

const taskRoot = path.resolve(
  process.cwd(),
  'output/playwright/cleanip-v2-wbs-pg-103-ua-parser-20261206',
)
const referenceUrl = 'http://127.0.0.1:8941/ua-parser.html'
const viewports = [
  { width: 1440, height: 1000 },
  { width: 1280, height: 1000 },
  { width: 1024, height: 900 },
  { width: 768, height: 1024 },
  { width: 390, height: 844 },
  { width: 320, height: 800 },
]

const { chromium } = createRequire('/home/ubuntu/tiannet-web/package.json')('playwright')
const browser = await chromium.launch({
  headless: true,
  args: ['--no-sandbox', '--disable-dev-shm-usage', '--disable-gpu'],
})
const records = []

await mkdir(path.join(taskRoot, 'reference'), { recursive: true })
for (const viewport of viewports) {
  const context = await browser.newContext({
    viewport,
    locale: 'zh-CN',
    colorScheme: 'light',
    reducedMotion: 'reduce',
  })
  const page = await context.newPage()
  const consoleErrors = []
  const pageErrors = []
  page.on('console', (message) => {
    if (message.type() === 'error') consoleErrors.push(message.text())
  })
  page.on('pageerror', (error) => pageErrors.push(error.message))
  const response = await page.goto(referenceUrl, {
    waitUntil: 'domcontentloaded',
    timeout: 60000,
  })
  await page.locator('h1').waitFor({ state: 'visible', timeout: 30000 })
  await page.evaluate(() => document.fonts.ready)
  const screenshot = path.join(taskRoot, 'reference', `reference-${viewport.width}.png`)
  await page.screenshot({ path: screenshot, fullPage: true, animations: 'disabled' })
  const state = await page.evaluate(() => ({
    h1: document.querySelector('h1')?.textContent?.trim() ?? '',
    h1Count: document.querySelectorAll('h1').length,
    inputLabel:
      document.querySelector('label[for="browser-identifier"]')?.textContent?.trim() ?? '',
    buttons: [...document.querySelectorAll('.page-card button')].map(
      (button) => button.textContent?.trim() ?? '',
    ),
    explanation:
      document.querySelector('.page-card p')?.textContent?.trim() ?? '',
    summaryCardCount: document.querySelectorAll('.page-card .grid > .card').length,
    warningText:
      [...document.querySelectorAll('.page-card .card')]
        .find((card) => card.textContent?.includes('怎样理解系统版本'))
        ?.textContent?.replace(/\s+/g, ' ').trim() ?? '',
    rawJsonTitle: document.querySelector('summary')?.textContent?.trim() ?? '',
    rowLabels: [...document.querySelectorAll('tbody tr')].map(
      (row) => row.children[0]?.textContent?.trim() ?? '',
    ),
    dimensions: {
      bodyScrollWidth: document.body.scrollWidth,
      documentScrollWidth: document.documentElement.scrollWidth,
      clientWidth: document.documentElement.clientWidth,
      scrollHeight: document.documentElement.scrollHeight,
    },
  }))
  records.push({
    viewport,
    status: response?.status() ?? 0,
    screenshot: path.relative(taskRoot, screenshot),
    consoleErrors,
    pageErrors,
    state,
  })
  await context.close()
}

await browser.close()
await writeFile(
  path.join(taskRoot, 'metrics/reference.json'),
  JSON.stringify({ referenceUrl, records }, null, 2),
)
await writeFile(
  path.join(taskRoot, 'logs/reference-capture.log'),
  [
    'reference_url\tstatus\th1_count\tbody_scroll_width\tdocument_scroll_width\tclient_width\tscroll_height\tconsole_errors\tpage_errors',
    ...records.map((record) =>
      [
        referenceUrl,
        record.status,
        record.state.h1Count,
        record.state.dimensions.bodyScrollWidth,
        record.state.dimensions.documentScrollWidth,
        record.state.dimensions.clientWidth,
        record.state.dimensions.scrollHeight,
        record.consoleErrors.length,
        record.pageErrors.length,
      ].join('\t'),
    ),
  ].join('\n') + '\n',
)

const passed = records.every(
  (record) =>
    record.status === 200
    && record.state.h1Count === 1
    && record.state.dimensions.bodyScrollWidth === record.state.dimensions.clientWidth
    && record.state.dimensions.documentScrollWidth === record.state.dimensions.clientWidth
    && record.consoleErrors.length === 0
    && record.pageErrors.length === 0,
)

console.log(JSON.stringify({
  referenceUrl,
  screenshots: records.length,
  result: passed ? 'PASS' : 'FAIL',
}, null, 2))
process.exit(passed ? 0 : 1)
