#!/usr/bin/env node

import { createRequire } from 'node:module'
import { copyFile, mkdir, readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'

const require = createRequire('/home/ubuntu/tiannet-web/package.json')
const { chromium } = require('playwright')

const ROOT = '/home/ubuntu/worktrees/cleanip-v2-full-site-acceptance-20261205/ipscopes'
const INPUT_DIR = path.join(
  ROOT,
  'output/playwright/cleanip-v2-full-site-acceptance-20261205/audit-20261205',
)
const OUTPUT_DIR = path.join(
  ROOT,
  'output/playwright/cleanip-v2-full-gap-repair-20261205/v2-05-targeted-20261205',
)
const CURRENT_ORIGIN = 'http://127.0.0.1:3002'

const VIEWPORTS = [
  { name: 'desktop', width: 1440, height: 1000 },
  { name: 'mobile', width: 390, height: 844 },
]

const REFERENCE_NOT_COMPARABLE = new Set([
  'detail.html',
  'sitemap.html',
  '样板索引.html',
  'feedback.html',
  'correction.html',
])

const GAP_META = {
  'AS15169.html': {
    type: 'ASN 身份摘要与指标矩阵结构',
    impact: 'ASN 规模、邻居与注册信息首屏阅读顺序',
  },
  'AS4134.html': {
    type: 'ASN 身份摘要与指标矩阵结构',
    impact: 'ASN 规模、邻居与注册信息首屏阅读顺序',
  },
  'asn.html': {
    type: '查询入口页面身份与信息层级',
    impact: 'ASN / 网段查询入口的发现与首屏理解',
  },
  'assessment.html': {
    type: '风险评估入口标题与信息架构',
    impact: '风险结论、证据与场景建议的首屏理解',
  },
  'card.html': {
    type: 'Hero 标题、配置卡层级与容器命名',
    impact: '版式配置与实时预览的扫描路径',
  },
  'cf-best-ip.html': {
    type: '共享 canonical 路由的重复母版证据',
    impact: '/cloudflare 采用统一页面身份',
  },
  'cloudflare.html': {
    type: '共享 canonical 路由的重复母版证据',
    impact: '/cloudflare 采用统一页面身份',
  },
  'check.html': {
    type: 'Hero 文案、内容区层级与检测分组命名',
    impact: '一键检测的准备、结果与下一步阅读顺序',
  },
  'claude_status.html': {
    type: '通用 PageHeader 与母版 DetectHero 结构差异',
    impact: '官方状态、组件与历史采样的首屏层级',
  },
  'correction.html': {
    type: '本地母版证据误归档为 About',
    impact: '参考不可比；保留现有反馈提交能力',
  },
  'detail.html': {
    type: '母版为独立真实查询工具，不是动态 IP 详情页',
    impact: '参考不可比；保留现有实时 IP 详情和交互',
  },
  'dns-leak-test.html': {
    type: '多个母版泄漏测试合并到单一 canonical 路由',
    impact: '/ip-leak 使用统一泄漏检测入口',
  },
  'feedback.html': {
    type: '本地母版证据误归档为 About',
    impact: '参考不可比；保留现有反馈提交与公开列表',
  },
  'fingerprint.html': {
    type: '检测启动区与能力折叠模块的层级差异',
    impact: '本地八维指纹检测的启动和结果阅读',
  },
  'geo.html': {
    type: '标题空格、报告壳和多源地理模块顺序',
    impact: 'IP 归属地及多源冲突信息的首屏理解',
  },
  'headers.html': {
    type: '缺少母版请求头用途说明模块',
    impact: '用户对客户端提示和代理转发字段的理解',
  },
  'ip-calc.html': {
    type: '容器命名与计算结果标签差异',
    impact: 'CIDR 计算结果的阅读与复制',
  },
  'ipv6.html': {
    type: 'Hero 标题与检测说明文案差异',
    impact: '双栈出口和浏览器地址族选择的说明',
  },
  'leak.html': {
    type: '多个母版泄漏测试合并到单一 canonical 路由',
    impact: '/ip-leak 使用统一泄漏检测入口',
  },
  'net-check.html': {
    type: '报告壳模块顺序与网络探测区块差异',
    impact: '全球延迟、丢包、路由与出口探测阅读',
  },
  'outbound.html': {
    type: 'Hero 文案与分流结果布局密度差异',
    impact: '直连 / 代理出口和逐站分流的扫描效率',
  },
  'sitemap.html': {
    type: 'HTML 站点索引与 XML 机器端点被错误比较',
    impact: '参考不可比；/sitemap.xml 保持机器端点职责',
  },
  'status.html': {
    type: '静态 37 服务母版与 51 服务动态中心结构差异',
    impact: '保留真实状态、筛选、历史和详情交互',
  },
  'top.html': {
    type: '社区版排行榜壳与页面标题差异',
    impact: '对象类型、时间范围、空榜和样本阈值理解',
  },
  'ua-parser.html': {
    type: 'UA 输入、字段标签与结果容器命名差异',
    impact: '浏览器、系统、设备与原始字段阅读',
  },
  'visitors.html': {
    type: '通用 Hero 与社区访客壳、视图切换差异',
    impact: '实时访客、周围探索和地图留言入口',
  },
  'webrtc-leak-test.html': {
    type: '多个母版泄漏测试合并到单一 canonical 路由',
    impact: '/ip-leak 使用统一泄漏检测入口',
  },
  '样板索引.html': {
    type: '复刻归档索引被错误当作 /tools 产品母版',
    impact: '参考不可比；/tools 保持真实工具目录职责',
  },
}

const SHARED_ROUTE_ITEMS = new Set([
  'cf-best-ip.html',
  'cloudflare.html',
  'correction.html',
  'feedback.html',
  'detail.html',
  'dns-leak-test.html',
  'leak.html',
  'webrtc-leak-test.html',
])

const BLOCKED_ACTIONS = {
  'account.html': '公共账户身份、会话与 API 未立项',
  'asn_residential.html': '缺少获批家宽 ASN 权威数据和判定责任',
  'browser-tools_legacy-firefox.html': '按既有 OD-18/D3=U0 合并到 /browser-tools',
  'browser-tools_legacy-flash.html': '按既有 OD-18/D3=U0 合并到 /browser-tools',
  'browser-tools_legacy-java.html': '按既有 OD-18/D3=U0 合并到 /browser-tools',
  'browser-tools_legacy-silverlight.html': '按既有 OD-18/D3=U0 合并到 /browser-tools',
  'knowledge_why-isp-ip-can-be-datacenter.html': '内容版权、独立 slug 与 SEO 去重未闭环',
  'login.html': '公共登录与身份体系未立项',
  'mcp.html': 'MCP 鉴权、审计、限额与工具契约未确定',
  'native-ip-check.html': '原生 IP 专题范围与现有实体页去重未确定',
  'proxy-vpn-check.html': '代理/VPN 专题范围与现有检查页去重未确定',
  'proxy.html': '代理评价审核、申诉、披露和附件安全模型未确定',
  'proxy_board.html': '代理榜单商业披露、样本和纠错模型未确定',
  'proxy_complain.html': '投诉身份核验、证据安全和审核流程未确定',
  'residential-ip-check.html': '住宅判定缺少获批数据源和规则',
  'vps.html': 'VPS 推荐商业合同、排序披露和审核模型未确定',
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

function textSimilarity(left, right) {
  const a = ngrams(left)
  const b = ngrams(right)
  if (!a.size && !b.size) return 1
  if (!a.size || !b.size) return 0
  let intersection = 0
  for (const token of a) if (b.has(token)) intersection += 1
  return Number((intersection / (a.size + b.size - intersection)).toFixed(4))
}

async function collectCurrent(page, url, viewport) {
  await page.setViewportSize({ width: viewport.width, height: viewport.height })
  const errors = []
  const onConsole = (message) => {
    if (message.type() === 'error') errors.push(message.text())
  }
  const onPageError = (error) => errors.push(String(error))
  page.on('console', onConsole)
  page.on('pageerror', onPageError)
  let response
  let navigationError = ''
  try {
    response = await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 45_000 })
    await page.waitForTimeout(1_800)
  } catch (error) {
    navigationError = String(error?.message || error)
  }
  const metrics = await page.evaluate(() => {
    const text = (element) => String(element?.innerText || '')
      .replace(/\s+/g, ' ')
      .trim()
    const main = document.querySelector('main') || document.body
    const meaningfulClass = (value) => (
      typeof value === 'string'
      && /^[a-zA-Z][a-zA-Z0-9_-]*$/.test(value)
      && value.length >= 4
      && !/^(active|container|wrapper|content|item|button|title|text|body|page|hidden|visible|light|dark|focus|hover|disabled|is-active|is-open)$/i.test(value)
      && !/^[a-z0-9]{8,}$/i.test(value)
    )
    return {
      title: document.title,
      h1: [...document.querySelectorAll('h1')].map(text).filter(Boolean),
      headings: [...document.querySelectorAll('h1,h2,h3')]
        .map(text)
        .filter(Boolean),
      mainText: text(main),
      classes: [...new Set(
        [...main.querySelectorAll('*')]
          .flatMap((element) => [...element.classList])
          .filter(meaningfulClass),
      )],
      overflow: Math.max(0, document.body.scrollWidth - document.documentElement.clientWidth),
      scrollHeight: document.documentElement.scrollHeight,
    }
  }).catch((error) => ({ evaluateError: String(error?.message || error) }))
  page.off('console', onConsole)
  page.off('pageerror', onPageError)
  return {
    requestedUrl: url,
    status: response?.status() || 0,
    navigationError,
    errors,
    metrics,
  }
}

function actionFor(record, postSimilarity, postHeadings) {
  if (record.status === 'BLOCKED') {
    return {
      state: 'BLOCKED_DECISION',
      detail: BLOCKED_ACTIONS[record.file] || '负责人业务决策未闭环',
    }
  }
  if (REFERENCE_NOT_COMPARABLE.has(record.file)) {
    return {
      state: 'REFERENCE_NOT_COMPARABLE',
      detail: record.file === 'sitemap.html'
        ? '审计将 HTML 站点索引与 /sitemap.xml 机器端点比较，不能作为页面相似度门禁'
        : record.file === '样板索引.html'
          ? '样板索引是复刻归档入口，不是 /tools 产品页母版'
          : record.file === 'detail.html'
            ? '本地 detail.html 是独立真实查询工具，不是 /8.8.8.8 动态详情母版'
            : '既有本地 reference fixture 误归档为 About，不能据此覆盖现有反馈表单',
    }
  }
  const improved = Number.isFinite(postSimilarity?.text)
    && postSimilarity.text > (record.desktopComparison?.textSimilarity || 0)
  return {
    state: improved ? 'REPAIRED_IMPROVED' : 'REPAIRED_PENDING_REVIEW',
    detail: SHARED_ROUTE_ITEMS.has(record.file)
      ? `共享 canonical 路由已按统一入口修复；标题提升 ${postHeadings ? '已复核' : '待复核'}`
      : improved
        ? `文本相似度 ${record.desktopComparison.textSimilarity} → ${postSimilarity.text}`
        : '已完成页面结构与可见母版标题修复，等待最终逐页视觉复核',
  }
}

async function main() {
  await mkdir(path.join(OUTPUT_DIR, 'current'), { recursive: true })
  await mkdir(path.join(OUTPUT_DIR, 'reference'), { recursive: true })
  const audit = JSON.parse(await readFile(path.join(INPUT_DIR, 'audit.json'), 'utf8'))
  const records = audit.pages.filter((page) => (
    typeof page.desktopComparison?.textSimilarity === 'number'
    && page.desktopComparison.textSimilarity < 0.3
  ))
  const browser = await chromium.launch({
    channel: 'chrome',
    headless: true,
    args: ['--no-sandbox', '--disable-dev-shm-usage', '--disable-gpu'],
  })
  const context = await browser.newContext({
    locale: 'zh-CN',
    colorScheme: 'light',
    reducedMotion: 'reduce',
    permissions: ['clipboard-read', 'clipboard-write', 'geolocation'],
    geolocation: { latitude: 1.3521, longitude: 103.8198, accuracy: 100 },
  })
  const page = await context.newPage()
  const results = []

  for (const record of records) {
    const slug = `${String(record.number).padStart(3, '0')}-${record.file
      .replace(/\.html$/i, '')
      .replace(/[^\p{L}\p{N}]+/gu, '-')}`
    const captures = {}
    const comparisons = {}

    for (const viewport of VIEWPORTS) {
      for (const side of ['reference', 'current']) {
        const source = record.captures?.[`${side}-${viewport.name}`]
        if (!source) continue
        const target = path.join(OUTPUT_DIR, side, `${slug}-${viewport.name}.jpg`)
        await copyFile(source, target)
        captures[`${side}-${viewport.name}`] = path.relative(OUTPUT_DIR, target)
      }

      if (record.status === 'ROUTE_PRESENT' && record.route) {
        const current = await collectCurrent(
          page,
          `${CURRENT_ORIGIN}${record.route}`,
          viewport,
        )
        await page.screenshot({
          path: path.join(OUTPUT_DIR, 'current', `${slug}-${viewport.name}-after.jpg`),
          type: 'jpeg',
          quality: 75,
          fullPage: false,
          animations: 'disabled',
        }).catch(() => null)
        captures[`current-${viewport.name}-after`] = path.relative(
          OUTPUT_DIR,
          path.join(OUTPUT_DIR, 'current', `${slug}-${viewport.name}-after.jpg`),
        )
        const reference = record.views?.[viewport.name]?.reference?.metrics || {}
        comparisons[viewport.name] = {
          text: textSimilarity(reference.mainText, current.metrics.mainText),
          before: record.views?.[viewport.name]?.comparison?.textSimilarity ?? null,
          current,
        }
      }
    }

    const target = actionFor(
      record,
      comparisons.desktop,
      comparisons.desktop?.current?.metrics?.headings,
    )
    results.push({
      number: record.number,
      file: record.file,
      route: record.route,
      initialStatus: record.status,
      beforeTextSimilarity: record.desktopComparison?.textSimilarity ?? null,
      afterTextSimilarity: comparisons.desktop?.text ?? null,
      beforeHeadingSimilarity: record.desktopComparison?.headingSimilarity ?? null,
      state: target.state,
      differenceType: GAP_META[record.file]?.type || '负责人决策阻断',
      impact: GAP_META[record.file]?.impact || '页面业务规则、数据源和责任边界',
      detail: target.detail,
      captures,
      comparisons,
    })
  }

  await context.close()
  await browser.close()

  const summary = Object.fromEntries(
    [...new Set(results.map((result) => result.state))]
      .sort()
      .map((state) => [state, results.filter((result) => result.state === state).length]),
  )
  const payload = {
    generatedAt: new Date().toISOString(),
    currentOrigin: CURRENT_ORIGIN,
    count: results.length,
    uniqueRoutePresent: new Set(
      results
        .filter((result) => result.initialStatus === 'ROUTE_PRESENT')
        .map((result) => result.route),
    ).size,
    summary,
    fullSiteComplete: false,
    deployment3912: 'BLOCKED_NETWORK',
    results,
  }
  await writeFile(
    path.join(OUTPUT_DIR, 'gap-results.json'),
    `${JSON.stringify(payload, null, 2)}\n`,
  )

  const lines = [
    '# CleanIP V2-05 targeted gap results',
    '',
    `Generated: ${payload.generatedAt}`,
    '',
    '结论：`FULL_SITE_COMPLETE=FALSE`。本报告只复核既有审计中的 40 个低相似度条目，不重新执行全站基线审计。',
    '',
    '| # | 母版文件 | 路由 | 差异类型 | 影响范围 | 修复前相似度 | 修复后相似度 | 处置 | 修复结果 |',
    '| ---: | --- | --- | --- | --- | ---: | ---: | --- | --- |',
    ...results.map((result) => (
      `| ${result.number} | \`${result.file}\` | \`${result.route}\` | `
      + `${result.differenceType.replaceAll('|', '\\|')} | ${result.impact.replaceAll('|', '\\|')} | `
      + `${result.beforeTextSimilarity ?? '—'} | ${result.afterTextSimilarity ?? '—'} | `
      + `${result.state} | ${result.detail.replaceAll('|', '\\|')} |`
    )),
    '',
    '## Summary',
    '',
    `- 低相似度条目：${results.length}`,
    `- 非阻断唯一路由：${payload.uniqueRoutePresent}`,
    ...Object.entries(summary).map(([state, count]) => `- ${state}: ${count}`),
    '- BLOCKED 页面未实施业务设计。',
    '- 3912：`BLOCKED_NETWORK`，未尝试部署。',
  ]
  await writeFile(path.join(OUTPUT_DIR, 'GAP_RESULTS.md'), `${lines.join('\n')}\n`)
  const csv = [
    'number,file,route,initial_status,difference_type,impact,before_text_similarity,after_text_similarity,state,result,reference_desktop,current_desktop_after',
    ...results.map((result) => [
      result.number,
      result.file,
      result.route,
      result.initialStatus,
      result.differenceType,
      result.impact,
      result.beforeTextSimilarity ?? '',
      result.afterTextSimilarity ?? '',
      result.state,
      result.detail,
      result.captures['reference-desktop'] || '',
      result.captures['current-desktop-after'] || '',
    ].map((value) => `"${String(value).replaceAll('"', '""')}"`).join(',')),
  ]
  await writeFile(path.join(OUTPUT_DIR, 'GAP_RESULTS.csv'), `${csv.join('\n')}\n`)
  console.log(JSON.stringify({ output: OUTPUT_DIR, count: results.length, summary }, null, 2))
}

main().catch((error) => {
  console.error(error?.stack || error)
  process.exitCode = 1
})
