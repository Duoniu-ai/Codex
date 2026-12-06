#!/usr/bin/env node

import { createRequire } from 'node:module'
import { mkdir, writeFile } from 'node:fs/promises'
import path from 'node:path'
import process from 'node:process'

const taskRoot = path.resolve(
  process.cwd(),
  'output/playwright/cleanip-v2-wbs-pg-103-ua-parser-20261206',
)
const baseUrl = 'http://127.0.0.1:3000'
const windowsUa =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 '
  + '(KHTML, like Gecko) Chrome/144.0.0.0 Safari/537.36'
const mobileUa =
  'Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 '
  + '(KHTML, like Gecko) Chrome/120.0.0.0 Mobile Safari/537.36'
const invalidUa = 'not-a-browser-identifier'
const viewports = [
  { width: 1440, height: 1000 },
  { width: 1280, height: 1000 },
  { width: 1024, height: 900 },
  { width: 768, height: 1024 },
  { width: 390, height: 844 },
  { width: 320, height: 800 },
]

const locales = {
  zh: {
    path: '/uaparser',
    lang: 'zh-CN',
    h1: 'User-Agent 解析',
    kicker: 'UA PARSER',
    hero:
      '粘贴任意 User-Agent 字符串,解析出浏览器、内核、操作系统、设备、CPU 架构。默认填入你当前浏览器的 UA。',
    inputLabel: '浏览器标识（User-Agent）',
    readCurrent: '读取当前浏览器标识',
    clear: '清空',
    guide: [
      '这里把输入的浏览器标识拆解成浏览器、系统和设备信息，适合排查网站兼容性。它只解释这段标识的声明，不会独立验证设备身份。',
      '通常无需处理。',
      '只有网站识别错误或功能异常时，再核对浏览器设置和相关扩展。版本被简化、字段缺失或型号未知，不等于设备故障或发生泄漏。',
    ],
    warningTitle: '怎样理解系统版本',
    jsonTitle: '原始解析数据（JSON，供排查）',
    rows: [
      '浏览器名称',
      '浏览器版本',
      '网页渲染引擎',
      '渲染引擎版本',
      '系统名称',
      '系统版本声明',
      '设备厂商',
      '设备型号',
      '设备类型',
      '处理器架构',
    ],
    deviceDesktop: '未识别设备类型',
    deviceMobile: '手机',
    deviceUnknown: '未识别设备类型',
    waiting: '等待输入',
  },
  en: {
    path: '/en/uaparser',
    lang: 'en',
    h1: 'User-Agent parser',
    kicker: 'UA PARSER',
    hero:
      'Paste any User-Agent string to inspect the browser, engine, operating system, device and CPU architecture. Your current browser UA is filled in by default.',
    inputLabel: 'Browser identifier (User-Agent)',
    readCurrent: 'Read current browser identifier',
    clear: 'Clear',
    guide: [
      'This panel breaks the browser identifier into browser, system and device details to investigate site compatibility. It only explains what the identifier claims and does not independently verify device identity.',
      'No action is usually needed.',
      'Recheck browser settings and related extensions only when a site misidentifies you or a feature fails. A simplified version, missing field or unknown model does not mean the device is faulty or leaking information.',
    ],
    warningTitle: 'How to interpret the system version',
    jsonTitle: 'Raw parse data (JSON, for troubleshooting)',
    rows: [
      'Browser name',
      'Browser version',
      'Rendering engine',
      'Rendering engine version',
      'System name',
      'System version declaration',
      'Device vendor',
      'Device model',
      'Device type',
      'CPU architecture',
    ],
    deviceDesktop: 'Unidentified device type',
    deviceMobile: 'Mobile',
    deviceUnknown: 'Unidentified device type',
    waiting: 'Waiting for input',
  },
}

const { chromium } = createRequire('/home/ubuntu/tiannet-web/package.json')('playwright')
const browser = await chromium.launch({
  headless: true,
  args: ['--no-sandbox', '--disable-dev-shm-usage', '--disable-gpu'],
})

const matrix = []
const functional = []
const consoleEntries = []
const pageErrors = []

function attachDiagnostics(page, label) {
  page.on('console', (message) => {
    consoleEntries.push({
      label,
      url: page.url(),
      type: message.type(),
      text: message.text(),
    })
  })
  page.on('pageerror', (error) => {
    pageErrors.push({
      label,
      url: page.url(),
      message: error.message,
      stack: error.stack ?? '',
    })
  })
}

async function makePage(localeKey, viewport) {
  const context = await browser.newContext({
    viewport,
    userAgent: windowsUa,
    locale: localeKey === 'en' ? 'en-US' : 'zh-CN',
    colorScheme: 'light',
    reducedMotion: 'reduce',
  })
  const page = await context.newPage()
  attachDiagnostics(page, `${localeKey}-${viewport.width}`)
  return { context, page }
}

async function waitForReady(page, locale) {
  await page.locator('#ua-raw-input').waitFor({ state: 'visible', timeout: 30000 })
  await page.waitForFunction(
    ({ expectedH1, expectedUa }) =>
      document.querySelector('h1')?.textContent?.trim() === expectedH1
      && document.querySelector('#ua-raw-input')?.value === expectedUa
      && Boolean(document.querySelector('[data-ua-guidance]')),
    { expectedH1: locale.h1, expectedUa: windowsUa },
    { timeout: 30000 },
  )
  await page.evaluate(() => document.fonts.ready)
}

async function readState(page, localeKey) {
  return page.evaluate((currentLocale) => {
    const input = document.querySelector('#ua-raw-input')
    const inputBlock = input?.closest('.mb-5')
    const result = document.querySelector('[data-ua-guidance]')?.parentElement
    const children = result ? [...result.children] : []
    const cards = [...document.querySelectorAll('.grid > .card')].filter((card) =>
      result?.contains(card),
    )
    const warning = children.find((child) => child.textContent?.includes(currentLocale.warningTitle))
    const table = result?.querySelector('table')
    const details = result?.querySelector('details')
    const guide = result?.querySelector('[data-ua-guidance]')
    const rows = [...(table?.querySelectorAll('tbody tr') ?? [])].map((row) => ({
      label: row.children[0]?.textContent?.trim() ?? '',
      value: row.children[1]?.textContent?.trim() ?? '',
    }))
    const textareaStyle = input ? getComputedStyle(input) : null
    const buttons = [...(inputBlock?.querySelectorAll('button') ?? [])].map((button) => ({
      text: button.textContent?.trim() ?? '',
      width: button.getBoundingClientRect().width,
      height: button.getBoundingClientRect().height,
    }))
    const moduleOrder = {
      guidance: guide ? 0 : -1,
      summaries: children.findIndex((child) => cards[0] && child.contains(cards[0])),
      warning: children.findIndex((child) => warning && child.contains(warning)),
      table: children.findIndex((child) => table && child.contains(table)),
      rawJson: children.findIndex((child) => details && child.contains(details)),
    }

    return {
      locale: currentLocale.key,
      url: location.href,
      pathname: location.pathname,
      lang: document.documentElement.lang,
      title: document.title,
      h1: document.querySelector('h1')?.textContent?.trim() ?? '',
      h1Count: document.querySelectorAll('h1').length,
      kicker:
        [...document.querySelectorAll('.detect-hero *')]
          .find((element) => element.textContent?.trim() === currentLocale.kicker)
          ?.textContent?.trim() ?? '',
      hero:
        document.querySelector('.detect-hero p')?.textContent?.trim()
        ?? document.querySelector('.detect-hero__desc')?.textContent?.trim()
        ?? '',
      input: {
        value: input?.value ?? '',
        id: input?.id ?? '',
        label:
          document.querySelector(`label[for="${input?.id ?? ''}"]`)?.textContent?.trim() ?? '',
        fontSize: textareaStyle?.fontSize ?? '',
      },
      buttons,
      guideText: guide?.textContent?.replace(/\s+/g, ' ').trim() ?? '',
      summaryCards: cards.map((card) => ({
        value: card.children[1]?.textContent?.trim() ?? '',
        accessibleLabel:
          card.querySelector('.sr-only')?.textContent?.trim() ?? '',
      })),
      warningText: warning?.textContent?.replace(/\s+/g, ' ').trim() ?? '',
      jsonTitle: details?.querySelector('summary')?.textContent?.trim() ?? '',
      rawJson: details?.querySelector('pre')?.textContent ?? '',
      rows,
      resultChildTags: children.map((child) => child.tagName.toLowerCase()),
      moduleOrder,
      dimensions: {
        bodyScrollWidth: document.body.scrollWidth,
        documentScrollWidth: document.documentElement.scrollWidth,
        clientWidth: document.documentElement.clientWidth,
        scrollHeight: document.documentElement.scrollHeight,
      },
    }
  }, { ...locales[localeKey], key: localeKey })
}

function hasNoHorizontalOverflow(state) {
  return state.dimensions.bodyScrollWidth === state.dimensions.clientWidth
    && state.dimensions.documentScrollWidth === state.dimensions.clientWidth
}

function checksFor(state, locale, viewport, diagnostics) {
  const labels = state.rows.map((row) => row.label)
  const warningExpected = true
  const moduleOrder =
    state.moduleOrder.guidance === 0
    && state.moduleOrder.summaries === 1
    && state.moduleOrder.warning === 2
    && state.moduleOrder.table === 3
    && state.moduleOrder.rawJson === 4
  return {
    httpStatus: diagnostics.status === 200,
    identity:
      state.pathname === locale.path
      && state.lang === locale.lang
      && state.h1 === locale.h1
      && state.h1Count === 1
      && state.kicker === locale.kicker,
    hero: state.hero === locale.hero,
    input:
      state.input.value === windowsUa
      && state.input.id === 'ua-raw-input'
      && state.input.label === locale.inputLabel,
    buttons:
      state.buttons[0]?.text === locale.readCurrent
      && state.buttons[1]?.text === locale.clear,
    guidance: locale.guide.every((text) => state.guideText.includes(text)),
    summaries:
      state.summaryCards.length === 4
      && state.summaryCards.every((card) => card.value.length > 0 && card.accessibleLabel.length > 0)
      && state.summaryCards[3]?.value === locale.deviceDesktop,
    warning:
      warningExpected
      && state.warningText.includes(locale.warningTitle)
      && Boolean(state.moduleOrder.warning >= 0),
    rows:
      labels.length === 10
      && JSON.stringify(labels) === JSON.stringify(locale.rows)
      && state.rows[0]?.value === 'Chrome'
      && state.rows[1]?.value === '144.0.0.0'
      && state.rows[2]?.value === 'Blink'
      && state.rows[5]?.value === '10.0'
      && state.rows[8]?.value === locale.deviceDesktop
      && state.rows[9]?.value === 'Win64',
    rawJsonTitle: state.jsonTitle === locale.jsonTitle,
    moduleOrder,
    inputFont:
      viewport.width > 640 || Number.parseFloat(state.input.fontSize) >= 16,
    noHorizontalOverflow: hasNoHorizontalOverflow(state),
    consoleErrors: diagnostics.console.filter((entry) => entry.type === 'error').length === 0,
    pageErrors: diagnostics.pageErrors.length === 0,
    screenshot: true,
  }
}

for (const [localeKey, locale] of Object.entries(locales)) {
  for (const viewport of viewports) {
    const { context, page } = await makePage(localeKey, viewport)
    const consoleStart = consoleEntries.length
    const pageErrorStart = pageErrors.length
    const response = await page.goto(`${baseUrl}${locale.path}`, {
      waitUntil: 'domcontentloaded',
      timeout: 60000,
    })
    await waitForReady(page, locale)
    const state = await readState(page, localeKey)
    const screenshot = path.join(
      taskRoot,
      'screenshots',
      localeKey,
      `${localeKey}-${viewport.width}.png`,
    )
    await page.screenshot({ path: screenshot, fullPage: true, animations: 'disabled' })
    const diagnostics = {
      status: response?.status() ?? 0,
      console: consoleEntries.slice(consoleStart),
      pageErrors: pageErrors.slice(pageErrorStart),
    }
    const checks = checksFor(state, locale, viewport, diagnostics)
    matrix.push({
      locale: localeKey,
      viewport,
      pass: Object.values(checks).every(Boolean),
      checks,
      diagnostics,
      screenshot: path.relative(taskRoot, screenshot),
      state,
    })
    await context.close()
  }
}

for (const [localeKey, locale] of Object.entries(locales)) {
  const { context, page } = await makePage(localeKey, { width: 1280, height: 1000 })
  const consoleStart = consoleEntries.length
  const pageErrorStart = pageErrors.length
  const result = {
    locale: localeKey,
    waiting: false,
    clear: false,
    restore: false,
    mobileParse: false,
    invalidInput: false,
    rawJsonExpand: false,
    consoleErrors: false,
    pageErrors: false,
    before: null,
    afterClear: null,
    mobile: null,
    invalid: null,
  }

  await page.goto(`${baseUrl}${locale.path}`, { waitUntil: 'domcontentloaded' })
  await waitForReady(page, locale)
  result.before = await readState(page, localeKey)

  await page.getByRole('button', { name: locale.clear, exact: true }).click()
  await page.waitForFunction(
    (waitingText) =>
      document.querySelector('#ua-raw-input')?.value === ''
      && document.body.textContent?.includes(waitingText),
    locale.waiting,
  )
  result.clear = true
  result.waiting = await page.getByText(locale.waiting, { exact: false }).isVisible()

  await page.getByRole('button', { name: locale.readCurrent, exact: true }).click()
  await page.waitForFunction(
    ({ expectedUa, warningTitle }) =>
      document.querySelector('#ua-raw-input')?.value === expectedUa
      && document.body.textContent?.includes(warningTitle),
    { expectedUa: windowsUa, warningTitle: locale.warningTitle },
  )
  result.restore = true

  await page.locator('#ua-raw-input').fill(mobileUa)
  await page.waitForFunction(
    ({ expectedDevice }) => {
      const rows = [...document.querySelectorAll('tbody tr')]
      return rows[0]?.children[1]?.textContent?.trim() === 'Chrome'
        && rows[8]?.children[1]?.textContent?.trim() === expectedDevice
    },
    { expectedDevice: locale.deviceMobile },
  )
  result.mobile = await readState(page, localeKey)
  result.mobileParse =
    result.mobile.rows[0]?.value === 'Chrome'
    && result.mobile.rows[2]?.value === 'Blink'
    && result.mobile.rows[8]?.value === locale.deviceMobile

  await page.locator('#ua-raw-input').fill(invalidUa)
  await page.waitForFunction(
    ({ expectedDevice }) => {
      const rows = [...document.querySelectorAll('tbody tr')]
      return rows[0]?.children[1]?.textContent?.trim() === '—'
        && rows[8]?.children[1]?.textContent?.trim() === expectedDevice
    },
    { expectedDevice: locale.deviceUnknown },
  )
  result.invalid = await readState(page, localeKey)
  result.invalidInput =
    result.invalid.rows[0]?.value === '—'
    && result.invalid.rows[5]?.value === '—'
    && result.invalid.rows[8]?.value === locale.deviceUnknown
    && !result.invalid.rawJson.includes('Chrome')

  await page.getByRole('button', { name: locale.readCurrent, exact: true }).click()
  await page.locator('details summary').click()
  await page.locator('details[open] pre').waitFor({ state: 'visible' })
  result.rawJsonExpand = await page.locator('details[open] pre').isVisible()
  result.afterClear = await readState(page, localeKey)
  result.consoleErrors =
    consoleEntries.slice(consoleStart).filter((entry) => entry.type === 'error').length === 0
  result.pageErrors = pageErrors.slice(pageErrorStart).length === 0
  result.pass =
    result.clear
    && result.waiting
    && result.restore
    && result.mobileParse
    && result.invalidInput
    && result.rawJsonExpand
    && result.consoleErrors
    && result.pageErrors
  functional.push(result)
  await context.close()
}

const languageSwitch = {
  pass: false,
  firstUrl: '',
  englishUrl: '',
  backUrl: '',
  englishH1: '',
  englishLabel: '',
  chineseH1: '',
  chineseLabel: '',
  consoleErrors: false,
  pageErrors: false,
}
{
  const { context, page } = await makePage('zh', { width: 1280, height: 1000 })
  const consoleStart = consoleEntries.length
  const pageErrorStart = pageErrors.length
  await page.goto(`${baseUrl}/uaparser`, { waitUntil: 'domcontentloaded' })
  await waitForReady(page, locales.zh)
  languageSwitch.firstUrl = page.url()

  await page.locator('.floating-nav .language-switcher__trigger').click()
  await page
    .locator('.floating-nav .language-switcher__panel')
    .getByRole('menuitemradio', { name: 'English', exact: true })
    .click()
  await page.waitForURL('**/en/uaparser')
  await waitForReady(page, locales.en)
  languageSwitch.englishUrl = page.url()
  languageSwitch.englishH1 =
    (await page.locator('h1').textContent())?.trim() ?? ''
  languageSwitch.englishLabel =
    (await page.locator('label[for="ua-raw-input"]').textContent())?.trim() ?? ''

  await page.locator('.floating-nav .language-switcher__trigger').click()
  await page
    .locator('.floating-nav .language-switcher__panel')
    .getByRole('menuitemradio', { name: '简体中文', exact: true })
    .click()
  await page.waitForURL('**/uaparser')
  await waitForReady(page, locales.zh)
  languageSwitch.backUrl = page.url()
  languageSwitch.chineseH1 =
    (await page.locator('h1').textContent())?.trim() ?? ''
  languageSwitch.chineseLabel =
    (await page.locator('label[for="ua-raw-input"]').textContent())?.trim() ?? ''
  languageSwitch.consoleErrors =
    consoleEntries.slice(consoleStart).filter((entry) => entry.type === 'error').length === 0
  languageSwitch.pageErrors = pageErrors.slice(pageErrorStart).length === 0
  languageSwitch.pass =
    new URL(languageSwitch.englishUrl).pathname === '/en/uaparser'
    && new URL(languageSwitch.backUrl).pathname === '/uaparser'
    && languageSwitch.englishH1 === locales.en.h1
    && languageSwitch.englishLabel === locales.en.inputLabel
    && languageSwitch.chineseH1 === locales.zh.h1
    && languageSwitch.chineseLabel === locales.zh.inputLabel
    && languageSwitch.consoleErrors
    && languageSwitch.pageErrors
  await context.close()
}

const routes = []
for (const route of ['/ua-parser', '/ua-parser/', '/en/ua-parser', '/en/ua-parser/']) {
  const response = await fetch(`${baseUrl}${route}`, { redirect: 'manual' })
  routes.push({
    route,
    status: response.status,
    location: response.headers.get('location'),
    pass:
      response.status === 301
      && response.headers.get('location')
        === (route.startsWith('/en/') ? '/en/uaparser' : '/uaparser'),
  })
}
for (const route of ['/uaparser', '/en/uaparser']) {
  const response = await fetch(`${baseUrl}${route}`)
  routes.push({
    route,
    status: response.status,
    location: null,
    pass: response.status === 200,
  })
}

await browser.close()

const summary = {
  task: 'WBS-PG-103',
  generatedAt: new Date().toISOString(),
  baseUrl,
  records: {
    tree: 'CleanIP-V2',
    master: '/home/ubuntu/IPScopes/IPScopes_V2/cleanip-replica-v2/ua-parser.html',
    v2_06_source:
      'tasks/current.md recorded owner summary; original V2-06 report was not present locally',
  },
  expected: {
    viewports,
    locales,
    userAgent: windowsUa,
    mobileUa,
    invalidUa,
  },
  matrixPass: matrix.every((entry) => entry.pass),
  functionalPass: functional.every((entry) => entry.pass),
  languageSwitch,
  routePass: routes.every((entry) => entry.pass),
  matrix,
  functional,
  routes,
  console: {
    errors: consoleEntries.filter((entry) => entry.type === 'error'),
    warnings: consoleEntries.filter((entry) => entry.type === 'warning'),
  },
  pageErrors,
}

await mkdir(path.join(taskRoot, 'metrics'), { recursive: true })
await writeFile(
  path.join(taskRoot, 'metrics/matrix.json'),
  JSON.stringify(summary, null, 2),
)
await writeFile(
  path.join(taskRoot, 'logs/viewport-results.tsv'),
  [
    [
      'locale',
      'viewport',
      'h1',
      'scrollHeight',
      'pageOverflow',
      'inputFont',
      'consoleErrors',
      'pageErrors',
      'pass',
    ].join('\t'),
    ...matrix.map((entry) =>
      [
        entry.locale,
        `${entry.viewport.width}x${entry.viewport.height}`,
        entry.state.h1Count,
        entry.state.dimensions.scrollHeight,
        entry.state.dimensions.documentScrollWidth - entry.state.dimensions.clientWidth,
        entry.state.input.fontSize,
        entry.diagnostics.console.filter((message) => message.type === 'error').length,
        entry.diagnostics.pageErrors.length,
        entry.pass ? 'PASS' : 'FAIL',
      ].join('\t'),
    ),
  ].join('\n') + '\n',
)
await writeFile(
  path.join(taskRoot, 'logs/functional-results.tsv'),
  [
    [
      'locale',
      'waiting',
      'clear',
      'restore',
      'mobileParse',
      'invalidInput',
      'rawJsonExpand',
      'consoleErrors',
      'pageErrors',
      'pass',
    ].join('\t'),
    ...functional.map((entry) =>
      [
        entry.locale,
        entry.waiting ? 'PASS' : 'FAIL',
        entry.clear ? 'PASS' : 'FAIL',
        entry.restore ? 'PASS' : 'FAIL',
        entry.mobileParse ? 'PASS' : 'FAIL',
        entry.invalidInput ? 'PASS' : 'FAIL',
        entry.rawJsonExpand ? 'PASS' : 'FAIL',
        entry.consoleErrors ? 'PASS' : 'FAIL',
        entry.pageErrors ? 'PASS' : 'FAIL',
        entry.pass ? 'PASS' : 'FAIL',
      ].join('\t'),
    ),
  ].join('\n') + '\n',
)
await writeFile(
  path.join(taskRoot, 'logs/console-summary.json'),
  JSON.stringify(summary.console, null, 2),
)
await writeFile(
  path.join(taskRoot, 'logs/page-errors.json'),
  JSON.stringify(pageErrors, null, 2),
)

const passed =
  summary.matrixPass
  && summary.functionalPass
  && languageSwitch.pass
  && summary.routePass
  && summary.console.errors.length === 0
  && pageErrors.length === 0

console.log(JSON.stringify({
  matrixPass: summary.matrixPass,
  functionalPass: summary.functionalPass,
  languageSwitch: languageSwitch.pass,
  routePass: summary.routePass,
  consoleErrors: summary.console.errors.length,
  consoleWarnings: summary.console.warnings.length,
  pageErrors: pageErrors.length,
  screenshots: matrix.length,
  result: passed ? 'PASS' : 'FAIL',
}, null, 2))

process.exit(passed ? 0 : 1)
