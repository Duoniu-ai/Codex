#!/usr/bin/env node

import { createRequire } from 'node:module'
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'
import process from 'node:process'

const require = createRequire('/home/ubuntu/tiannet-web/package.json')
const { chromium } = require('playwright')

const ROOT = '/home/ubuntu/IPScopes'
const ACCEPTANCE_PATH = path.join(
  ROOT,
  'docs/evidence/ipscopes-v2-page-completion-20261125/acceptance.json',
)
const MATRIX_PATH = path.join(
  ROOT,
  'docs/evidence/cleanip-v2-vue-deployment-20261203/PAGE_ROUTE_MATRIX.md',
)
const OUT = path.join(
  '/home/ubuntu/worktrees/cleanip-v2-full-site-acceptance-20261205/ipscopes',
  'output/playwright/cleanip-v2-full-site-acceptance-20261205/audit-20261205',
)

const BLOCKED_ROUTES = {
  'account.html': '/account',
  'asn_residential.html': '/asn/residential',
  'browser-tools_legacy-firefox.html': '/browser-tools',
  'browser-tools_legacy-flash.html': '/browser-tools',
  'browser-tools_legacy-java.html': '/browser-tools',
  'browser-tools_legacy-silverlight.html': '/browser-tools',
  'knowledge_why-isp-ip-can-be-datacenter.html':
    '/knowledge/why-isp-ip-can-be-datacenter',
  'login.html': '/account/login',
  'mcp.html': '/mcp',
  'native-ip-check.html': '/native-ip-check',
  'proxy-vpn-check.html': '/proxy-vpn-check',
  'proxy.html': '/proxy/reviews',
  'proxy_board.html': '/proxy/board',
  'proxy_complain.html': '/proxy-complaints',
  'residential-ip-check.html': '/residential-ip-check',
  'vps.html': '/vps',
}

const VIEWPORTS = [
  { name: 'desktop', width: 1440, height: 1000 },
  { name: 'mobile', width: 390, height: 844 },
]

const ROUTE_OVERRIDES = {
  'network.html': '/network',
  'traffic.html': '/traffic',
}

function normalize(value) {
  return String(value || '')
    .replace(/cleanip(?:\.io)?/gi, 'ipscopes')
    .replace(/https?:\/\/[^\s)]+/gi, ' ')
    .replace(/\b(?:\d{1,3}\.){3}\d{1,3}\b/g, ' ip ')
    .replace(/\b(?:[0-9a-f]{0,4}:){2,}[0-9a-f:]*\b/gi, ' ip ')
    .replace(/\bAS\d+\b/gi, ' asn ')
    .replace(/\b\d+(?:[.,]\d+)?\b/g, ' n ')
    .replace(/\s+/g, ' ')
    .trim()
    .toLowerCase()
}

function ngrams(value, size = 3) {
  const compact = normalize(value).replace(/\s+/g, '')
  const result = new Set()
  if (compact.length <= size) {
    if (compact) result.add(compact)
    return result
  }
  for (let index = 0; index <= compact.length - size; index += 1) {
    result.add(compact.slice(index, index + size))
  }
  return result
}

function similarity(left, right) {
  const a = ngrams(left)
  const b = ngrams(right)
  if (!a.size && !b.size) return 1
  if (!a.size || !b.size) return 0
  let intersection = 0
  for (const token of a) if (b.has(token)) intersection += 1
  return Number((intersection / (a.size + b.size - intersection)).toFixed(4))
}

function headingSimilarity(left, right) {
  const a = new Set(left.map(normalize).filter(Boolean))
  const b = new Set(right.map(normalize).filter(Boolean))
  if (!a.size && !b.size) return 1
  if (!a.size || !b.size) return 0
  let intersection = 0
  for (const token of a) {
    if ([...b].some((candidate) => (
      candidate === token
      || candidate.includes(token)
      || token.includes(candidate)
    ))) intersection += 1
  }
  return Number((intersection / Math.max(a.size, b.size)).toFixed(4))
}

function classSimilarity(left, right) {
  const a = new Set(left)
  const b = new Set(right)
  if (!a.size && !b.size) return 1
  if (!a.size || !b.size) return 0
  let intersection = 0
  for (const token of a) if (b.has(token)) intersection += 1
  return Number((intersection / (a.size + b.size - intersection)).toFixed(4))
}

async function collectPageMetrics(page, url, viewport) {
  await page.setViewportSize({ width: viewport.width, height: viewport.height })
  const errors = {
    console: [],
    page: [],
    sameOriginHttp: [],
  }
  const onConsole = (message) => {
    if (message.type() === 'error') errors.console.push(message.text())
  }
  const onPageError = (error) => errors.page.push(String(error))
  const onResponse = (response) => {
    if (response.status() < 400) return
    try {
      if (new URL(response.url()).origin === new URL(url).origin) {
        errors.sameOriginHttp.push({
          status: response.status(),
          url: response.url(),
        })
      }
    } catch {
      // Ignore malformed third-party URLs.
    }
  }
  page.on('console', onConsole)
  page.on('pageerror', onPageError)
  page.on('response', onResponse)

  let response
  let navigationError = ''
  const startedAt = Date.now()
  try {
    response = await page.goto(url, {
      waitUntil: 'domcontentloaded',
      timeout: 45_000,
    })
    await page.waitForTimeout(1200)
  } catch (error) {
    navigationError = String(error?.message || error)
  }

  const metrics = await page.evaluate(() => {
    const text = (element) => String(element?.innerText || '')
      .replace(/\s+/g, ' ')
      .trim()
    const main = document.querySelector('main')
      || document.querySelector('#__layout')
      || document.body
    const meaningfulClass = (value) => (
      typeof value === 'string'
      && /^[a-zA-Z][a-zA-Z0-9_-]*$/.test(value)
      && value.length >= 4
      && !/^(active|container|wrapper|content|item|button|title|text|body|page|hidden|visible|light|dark|focus|hover|disabled|is-active|is-open)$/i.test(value)
      && !/^[a-z0-9]{8,}$/i.test(value)
    )
    const classNames = [...document.querySelectorAll('main *')]
      .flatMap((element) => [...element.classList])
      .filter(meaningfulClass)
    const headings = [...document.querySelectorAll('h1, h2, h3')]
      .map((element) => ({
        level: element.tagName.toLowerCase(),
        text: text(element),
      }))
      .filter((entry) => entry.text)
    const visible = (element) => {
      const style = getComputedStyle(element)
      const rect = element.getBoundingClientRect()
      return style.display !== 'none'
        && style.visibility !== 'hidden'
        && Number(style.opacity || 1) > 0
        && rect.width > 0
        && rect.height > 0
    }
    return {
      finalUrl: location.href,
      title: document.title,
      lang: document.documentElement.lang,
      theme: document.documentElement.dataset.theme || '',
      h1: [...document.querySelectorAll('h1')].map(text).filter(Boolean),
      h2: [...document.querySelectorAll('h2')].map(text).filter(Boolean),
      h3: [...document.querySelectorAll('h3')].map(text).filter(Boolean),
      headings,
      mainText: text(main),
      bodyTextLength: text(document.body).length,
      mainTextLength: text(main).length,
      classCount: new Set(classNames).size,
      classes: [...new Set(classNames)],
      counts: {
        sections: main.querySelectorAll('section').length,
        articles: main.querySelectorAll('article').length,
        forms: document.querySelectorAll('form').length,
        visibleForms: [...document.querySelectorAll('form')].filter(visible).length,
        buttons: document.querySelectorAll('button').length,
        visibleButtons: [...document.querySelectorAll('button')].filter(visible).length,
        inputs: document.querySelectorAll('input, select, textarea').length,
        visibleInputs: [...document.querySelectorAll('input, select, textarea')].filter(visible).length,
        details: main.querySelectorAll('details').length,
        tables: main.querySelectorAll('table').length,
        tableRows: main.querySelectorAll('tbody tr').length,
        links: main.querySelectorAll('a[href]').length,
        images: document.images.length,
      },
      brokenImages: [...document.images]
        .filter((image) => !image.complete || image.naturalWidth === 0)
        .map((image) => image.currentSrc || image.src)
        .slice(0, 20),
      overflow: Math.max(
        0,
        document.body.scrollWidth - document.documentElement.clientWidth,
      ),
      scrollHeight: document.documentElement.scrollHeight,
      bodyBackground: getComputedStyle(document.body).backgroundColor,
      mainWidth: Math.round(main.getBoundingClientRect().width),
      mainFontSize: getComputedStyle(main).fontSize,
      visibleTextExcerpt: text(main).slice(0, 1800),
      stateHints: {
        loading: /加载中|检测中|查询中|正在加载|loading/i.test(text(main)),
        empty: /暂无|无数据|没有数据|empty/i.test(text(main)),
        unavailable: /不可用|无法|失败|错误|unknown|未知/i.test(text(main)),
        notFound: /404|页面不存在|页面未找到|not found/i.test(text(main)),
        skeleton: main.querySelectorAll(
          '[class*="skeleton"], [class*="loading"], [aria-busy="true"]',
        ).length,
      },
    }
  }).catch((error) => ({
    evaluateError: String(error?.message || error),
  }))

  const result = {
    requestedUrl: url,
    status: response?.status() ?? 0,
    durationMs: Date.now() - startedAt,
    navigationError,
    errors,
    viewport,
    metrics,
  }
  page.off('console', onConsole)
  page.off('pageerror', onPageError)
  page.off('response', onResponse)
  return result
}

async function captureScreenshot(page, url, viewport, outputPath) {
  await page.setViewportSize({ width: viewport.width, height: viewport.height })
  await page.goto(url, {
    waitUntil: 'domcontentloaded',
    timeout: 45_000,
  }).catch(() => null)
  await page.waitForTimeout(800)
  await page.screenshot({
    path: outputPath,
    type: 'jpeg',
    quality: 68,
    fullPage: false,
    animations: 'disabled',
  }).catch(() => null)
}

function extractMatrixRoutes(markdown) {
  const result = new Map()
  for (const line of markdown.split('\n')) {
    const match = line.match(/^\|\s*(\d+)\s*\|\s*`([^`]+)`\s*\|[^|]*\|\s*`([^`]+)`/u)
    if (!match) continue
    const [, number, file, routeText] = match
    const routeMatch = routeText.match(/(\/[A-Za-z0-9._~!$&'()*+,;=:@%/-]+)/)
    result.set(Number(number), {
      file,
      rawRoute: routeText,
      route: routeMatch?.[1] || '',
    })
  }
  return result
}

async function runWithConcurrency(items, limit, worker) {
  const results = new Array(items.length)
  let nextIndex = 0
  async function consume() {
    while (true) {
      const index = nextIndex
      nextIndex += 1
      if (index >= items.length) return
      results[index] = await worker(items[index], index)
    }
  }
  await Promise.all(Array.from({ length: limit }, consume))
  return results
}

async function main() {
  await mkdir(path.join(OUT, 'screenshots/current'), { recursive: true })
  await mkdir(path.join(OUT, 'screenshots/reference'), { recursive: true })
  const acceptance = JSON.parse(await readFile(ACCEPTANCE_PATH, 'utf8'))
  const matrix = extractMatrixRoutes(await readFile(MATRIX_PATH, 'utf8'))
  const browser = await chromium.launch({
    channel: 'chrome',
    headless: true,
    args: ['--no-sandbox', '--disable-dev-shm-usage', '--disable-gpu'],
  })

  const pages = await runWithConcurrency(acceptance.pages, 5, async (sourcePage) => {
    const matrixPage = matrix.get(sourcePage.number)
    const route = sourcePage.blocked
      ? (BLOCKED_ROUTES[sourcePage.file] || matrixPage?.route || '')
      : (ROUTE_OVERRIDES[sourcePage.file] || sourcePage.route)
    const referenceUrl = `http://127.0.0.1:8941/${encodeURIComponent(sourcePage.file)}`
    const currentUrl = route ? `http://127.0.0.1:3001${route}` : ''
    const context = await browser.newContext({
      locale: 'zh-CN',
      colorScheme: 'light',
      reducedMotion: 'reduce',
      permissions: ['clipboard-read', 'clipboard-write', 'geolocation'],
      geolocation: { latitude: 1.3521, longitude: 103.8198, accuracy: 100 },
    })
    const page = await context.newPage()
    const views = {}
    const captures = {}
    for (const viewport of VIEWPORTS) {
      const reference = await collectPageMetrics(page, referenceUrl, viewport)
      const current = currentUrl
        ? await collectPageMetrics(page, currentUrl, viewport)
        : null
      const referenceMetrics = reference.metrics || {}
      const currentMetrics = current?.metrics || {}
      views[viewport.name] = {
        reference,
        current,
        comparison: current ? {
          textSimilarity: similarity(
            referenceMetrics.mainText,
            currentMetrics.mainText,
          ),
          headingSimilarity: headingSimilarity(
            referenceMetrics.headings?.map((entry) => entry.text) || [],
            currentMetrics.headings?.map((entry) => entry.text) || [],
          ),
          classSimilarity: classSimilarity(
            referenceMetrics.classes || [],
            currentMetrics.classes || [],
          ),
          textLengthRatio: referenceMetrics.mainTextLength
            ? Number((currentMetrics.mainTextLength / referenceMetrics.mainTextLength).toFixed(3))
            : null,
          heightRatio: referenceMetrics.scrollHeight
            ? Number((currentMetrics.scrollHeight / referenceMetrics.scrollHeight).toFixed(3))
            : null,
        } : null,
      }

      const slug = `${String(sourcePage.number).padStart(3, '0')}-${sourcePage.file
        .replace(/\.html$/i, '')
        .replace(/[^\p{L}\p{N}]+/gu, '-')}`
      const referenceShot = path.join(
        OUT,
        'screenshots/reference',
        `${slug}-${viewport.name}.jpg`,
      )
      const currentShot = path.join(
        OUT,
        'screenshots/current',
        `${slug}-${viewport.name}.jpg`,
      )
      await captureScreenshot(page, referenceUrl, viewport, referenceShot)
      captures[`reference-${viewport.name}`] = referenceShot
      if (currentUrl) {
        await captureScreenshot(page, currentUrl, viewport, currentShot)
        captures[`current-${viewport.name}`] = currentShot
      }
    }
    await context.close()
    const desktop = views.desktop.current
    const desktopMetrics = desktop?.metrics || {}
    const desktopComparison = views.desktop.comparison
    const status = sourcePage.blocked
      ? 'BLOCKED'
      : !currentUrl
        ? 'NO_ROUTE'
        : desktop?.status >= 400 || desktop?.navigationError
          ? 'ROUTE_ERROR'
          : desktopMetrics.stateHints?.notFound
            && desktopMetrics.mainTextLength < 1000
            ? 'NOT_FOUND_CONTENT'
            : 'ROUTE_PRESENT'
    return {
      number: sourcePage.number,
      file: sourcePage.file,
      route,
      matrixRoute: matrixPage?.rawRoute || '',
      sourceStatus: sourcePage.status,
      status,
      family: sourcePage.family,
      dynamic: sourcePage.dynamic,
      desktopComparison,
      mobileComparison: views.mobile.comparison,
      captures,
      views,
    }
  })

  await browser.close()
  const summary = {
    generatedAt: new Date().toISOString(),
    inputPages: pages.length,
    blocked: pages.filter((page) => page.status === 'BLOCKED').length,
    routePresent: pages.filter((page) => page.status === 'ROUTE_PRESENT').length,
    routeErrors: pages.filter((page) => page.status === 'ROUTE_ERROR').length,
    notFoundContent: pages.filter((page) => page.status === 'NOT_FOUND_CONTENT').length,
    noRoute: pages.filter((page) => page.status === 'NO_ROUTE').length,
    textSimilarity: {
      median: null,
      below03: pages.filter((page) => (
        page.desktopComparison
        && page.desktopComparison.textSimilarity < 0.3
      )).length,
      below05: pages.filter((page) => (
        page.desktopComparison
        && page.desktopComparison.textSimilarity < 0.5
      )).length,
    },
    consoleErrors: pages.filter((page) => (
      page.views.desktop.current?.errors?.console?.length
      || page.views.desktop.current?.errors?.page?.length
    )).length,
    sameOriginHttpErrors: pages.filter((page) => (
      page.views.desktop.current?.errors?.sameOriginHttp?.length
    )).length,
    horizontalOverflow: pages.filter((page) => (
      (page.views.desktop.current?.metrics?.overflow || 0) > 0
      || (page.views.mobile.current?.metrics?.overflow || 0) > 0
    )).length,
  }
  const similarities = pages
    .map((page) => page.desktopComparison?.textSimilarity)
    .filter((value) => Number.isFinite(value))
    .sort((a, b) => a - b)
  summary.textSimilarity.median = similarities.length
    ? similarities[Math.floor(similarities.length / 2)]
    : null

  await writeFile(
    path.join(OUT, 'audit.json'),
    `${JSON.stringify({ summary, pages }, null, 2)}\n`,
  )
  console.log(JSON.stringify(summary, null, 2))
}

main().catch((error) => {
  console.error(error?.stack || error)
  process.exitCode = 1
})
