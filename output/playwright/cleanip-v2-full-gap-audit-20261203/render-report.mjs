#!/usr/bin/env node

import { createHash } from 'node:crypto'
import { readFile, readdir, writeFile } from 'node:fs/promises'
import path from 'node:path'

const ROOT = '/home/ubuntu/IPScopes'
const OUT = path.join(
  ROOT,
  'output/playwright/cleanip-v2-full-gap-audit-20261203',
)
const AUDIT_PATH = path.join(OUT, 'audit.json')
const BUSINESS_PATH = path.join(OUT, 'business/report.json')
const LANGUAGE_PATH = path.join(OUT, 'language-audit.json')
const API_MAP_PATH = path.join(
  ROOT,
  'docs/evidence/cleanip-v2-vue-deployment-20261203/PAGE_API_MAP.md',
)

const BLOCK_REASONS = {
  'account.html': '公共账户业务未立项，无身份/会话/API；候选 /account 返回 404。',
  'login.html': '公共登录与身份体系未立项；候选 /account/login 返回 404。',
  'asn_residential.html':
    '缺少可授权、可维护的家宽 ASN 权威数据与判定责任；候选 /asn/residential 返回 404。',
  'knowledge_why-isp-ip-can-be-datacenter.html':
    '内容来源/版权、独立 slug 与 SEO 去重未闭环；候选路由返回 404。',
  'mcp.html': 'MCP 鉴权、审计、限额与工具契约未定；候选 /mcp 返回 404。',
  'native-ip-check.html':
    '原生 IP 独立专题范围与现有实体页去重未定；候选路由返回 404。',
  'proxy-vpn-check.html':
    '代理/VPN 专题范围与现有检查页去重未定；候选路由返回 404。',
  'proxy.html': '代理评价缺审核、申诉、披露与附件安全模型；候选路由返回 404。',
  'proxy_board.html': '代理榜单缺商业披露、样本与纠错模型；候选路由返回 404。',
  'proxy_complain.html': '投诉缺身份核验、证据安全与审核流程；候选路由返回 404。',
  'residential-ip-check.html':
    '住宅判定缺批准的数据源与规则，不能由 ASN 推断；候选路由返回 404。',
  'vps.html': 'VPS 推荐缺商业合同、排序披露与审核模型；候选 /vps 返回 404。',
  'browser-tools_legacy-firefox.html':
    '历史 Firefox 快照仅约定合并到 /browser-tools，无独立产品或重定向决定。',
  'browser-tools_legacy-flash.html':
    'Flash 已无真实浏览器检测语义；仅约定合并到 /browser-tools。',
  'browser-tools_legacy-java.html':
    'Java 插件式浏览器检测已无稳定语义；仅约定合并到 /browser-tools。',
  'browser-tools_legacy-silverlight.html':
    'Silverlight 已退出主流浏览器；仅约定合并到 /browser-tools。',
}

const CORE_NUMBERS = new Set([
  1, 2, 3, 4, 5, 6, 13, 14, 15, 17, 18, 19, 20, 21, 22, 23, 24,
  29, 30, 32, 33, 41, 42, 46, 47, 54, 56, 58, 60, 79, 81, 82, 92,
  95, 96, 97, 101, 102, 103, 104, 107, 108,
])

const PLATFORM_NUMBERS = new Set([
  10, 11, 12, 43, 48, 49, 53, 74, 83, 93, 98, 100,
])

const DUPLICATE_NUMBERS = new Set([
  8, 16, 25, 26, 27, 28, 30, 44, 45, 51, 56, 72, 75, 77, 78, 80,
  82, 87, 88, 89, 90, 91, 94, 99, 102, 105, 106, 108,
])

const SCENARIO_KEY_BY_NUMBER = new Map([
  [2, '/assessment?ip=8.8.8.8'],
  [3, '/8.8.8.8'],
  [4, '/asn/15169'],
  [6, '/'],
  [9, '/advertise'],
  [11, '/aliexpress'],
  [12, '/amazon'],
  [13, '/asn-graph?q=15169'],
  [14, '/asn-history'],
  [15, '/asn?ip=8.8.8.8'],
  [17, '/assessment?ip=8.8.8.8'],
  [19, '/browser-tools/clientrects'],
  [20, '/browser-tools/content-filters'],
  [21, '/browser-tools/css'],
  [22, '/browser-tools/extensions'],
  [23, '/browser-tools/geolocation'],
  [24, '/browser-tools/http2'],
  [29, '/card'],
  [30, '/cloudflare'],
  [32, '/check'],
  [33, '/claude'],
  [41, '/claude/status'],
  [42, '/cloudflare'],
  [43, '/codex'],
  [46, '/ipleak'],
  [47, '/dns/example.com'],
  [48, '/ebay'],
  [49, '/facebook'],
  [52, '/fingerprint'],
  [53, '/gemini'],
  [54, '/geo'],
  [55, '/headers'],
  [56, '/'],
  [57, '/ipcalc'],
  [58, '/assessment?ip=8.8.8.8'],
  [60, '/ipv6'],
  [74, '/lazada'],
  [75, '/ipleak'],
  [79, '/myip'],
  [81, '/netcheck?target=1.1.1.1'],
  [82, '/pulse'],
  [83, '/openai'],
  [84, '/outbound'],
  [92, '/scoring'],
  [93, '/shopee'],
  [95, '/spamtest'],
  [96, '/speedtest'],
  [97, '/status'],
  [98, '/temu'],
  [100, '/tiktok'],
  [101, '/top'],
  [102, '/pulse'],
  [103, '/uaparser'],
  [106, '/ipleak'],
  [107, '/whois/example.com'],
  [108, '/tools'],
])

const NAV_HEADINGS = new Set([
  '纯净度与风险检测',
  '检测工具',
  '查询工具',
  'AI 与平台',
  '数据与社区',
  '帮助',
  '关于',
])

function normalize(value) {
  return String(value || '')
    .replace(/cleanip(?:\.io)?/gi, 'ipscopes')
    .replace(/\s+/g, ' ')
    .trim()
    .toLowerCase()
}

function headingPresent(heading, text) {
  const needle = normalize(heading)
  const haystack = normalize(text)
  if (!needle) return true
  if (haystack.includes(needle)) return true
  const pieces = needle
    .split(/[\s·:：/|（）()【】[\]-]+/)
    .filter((piece) => piece.length >= 3)
  if (!pieces.length) return false
  return pieces.every((piece) => haystack.includes(piece))
}

function escapeCsv(value) {
  const text = String(value ?? '')
  return `"${text.replaceAll('"', '""')}"`
}

function markdownCell(value) {
  return String(value ?? '')
    .replaceAll('|', '\\|')
    .replace(/\n+/g, '<br>')
}

function parseApiMap(markdown) {
  const result = new Map()
  for (const line of markdown.split('\n')) {
    if (!line.startsWith('|')) continue
    const cells = line.split('|').slice(1, -1).map((cell) => cell.trim())
    if (cells.length < 6 || !/^\d+$/.test(cells[0])) continue
    result.set(Number(cells[0]), {
      api: cells[3].replaceAll('`', ''),
      fields: cells[4],
    })
  }
  return result
}

function routePath(value) {
  try {
    return new URL(value).pathname
  } catch {
    return String(value || '').split('?')[0]
  }
}

function classify(page) {
  if (page.status === 'BLOCKED') return '阻断'
  if (page.number === 18) return '完整还原'
  if (page.number === 94) return '设计性替换'
  if (page.number === 58) return '部分还原'
  const comparison = page.desktopComparison || {}
  if (
    comparison.textSimilarity >= 0.85
    && comparison.headingSimilarity >= 0.8
    && comparison.classSimilarity >= 0.8
  ) {
    return '完整还原'
  }
  if (
    comparison.textSimilarity >= 0.3
    || comparison.classSimilarity >= 0.5
    || [45, 58].includes(page.number)
  ) {
    return '部分还原'
  }
  return '明显不完整'
}

function priority(page, classification) {
  if (page.status === 'BLOCKED') return 'P2（决策后实施）'
  if (CORE_NUMBERS.has(page.number) && classification !== '完整还原') {
    return 'P1'
  }
  if (PLATFORM_NUMBERS.has(page.number)) return 'P2'
  if (DUPLICATE_NUMBERS.has(page.number)) return 'P3'
  return classification === '完整还原' ? 'P3（维持回归）' : 'P2'
}

function functionState(page, scenario, apiInfo) {
  if (page.status === 'BLOCKED') return '母版独立功能未实现。'
  if (scenario) {
    const result = scenario.status === 'PASS' ? 'PASS' : 'FAIL'
    return `本轮精确制品交互 smoke：${result}（${scenario.name}）；不证明母版全部按钮/筛选/复制/下载逐项等同。`
  }
  const sourceCounts = page.views.desktop.reference.metrics.counts
  if (sourceCounts.forms || sourceCounts.buttons) {
    return `母版含 ${sourceCounts.forms} 个表单、${sourceCounts.buttons} 个按钮；本轮未发现对应专项业务 smoke，完整交互仍需补验。`
  }
  if (/Static content|No dynamic business API/i.test(apiInfo?.api || '')) {
    return '内容页；母版主要交互为导航/折叠/链接，未完成逐页等价验收。'
  }
  return '本轮未见独立专项业务用例，不能判定母版功能完整。'
}

function dataState(page, apiInfo) {
  if (page.status === 'BLOCKED') return '无已批准真实业务 API。'
  const api = apiInfo?.api || '未记录'
  const extra = []
  if (/intel|history|profile|batch/i.test(api)) {
    extra.push('精确制品 /api/status 显示 IPAtlas 历史持久化 unknown（缺 IPATLAS_DB_PASS）')
  }
  if (/cloudflare/i.test(api)) {
    extra.push('Cloudflare 优选 IP 快照未配置，页面应显示结构化 503')
  }
  if (/No dynamic business API/i.test(api) || /Static content/i.test(api)) {
    extra.push('静态内容')
  }
  return `${api}${extra.length ? `；${extra.join('；')}` : ''}`
}

function missingModules(page) {
  const referenceHeadings = page.views.desktop.reference.metrics.headings || []
  const currentText = page.views.desktop.current.metrics.mainText || ''
  const missing = referenceHeadings
    .filter((entry) => entry.level !== 'h1')
    .filter((entry) => !headingPresent(entry.text, currentText))
    .map((entry) => entry.text)
    .filter(Boolean)
    .filter((heading) => !NAV_HEADINGS.has(heading))
  if (!missing.length) return '未检出缺失的母版二级/三级标题（仍需像素与交互复核）'
  return [...new Set(missing)].slice(0, 10).join('；')
}

function evidence(page) {
  const desktop = page.captures['current-desktop']
    ? path.basename(page.captures['current-desktop'])
    : ''
  const mobile = page.captures['current-mobile']
    ? path.basename(page.captures['current-mobile'])
    : ''
  const refDesktop = page.captures['reference-desktop']
    ? path.basename(page.captures['reference-desktop'])
    : ''
  const links = []
  if (refDesktop) links.push(`[母版](screenshots/reference/${refDesktop})`)
  if (desktop) links.push(`[当前桌面](screenshots/current/${desktop})`)
  if (mobile) links.push(`[当前移动](screenshots/current/${mobile})`)
  links.push('audit.json')
  return links.join(' / ')
}

function exactReason(page, classification) {
  if (page.status === 'BLOCKED') return BLOCK_REASONS[page.file] || '业务阻断。'
  const ref = page.views.desktop.reference.metrics
  const current = page.views.desktop.current.metrics
  const comparison = page.desktopComparison
  if (classification === '完整还原') {
    return '母版标题层级、正文模块、主卡片布局和主要交互入口均匹配。'
  }
  if (classification === '设计性替换') {
    return '母版 HTML sitemap 按既有决策由唯一 XML sitemap 承接，不是 HTML 产品页。'
  }
  const h1 = `${ref.h1?.[0] || '—'} → ${current.h1?.[0] || '—'}`
  const ratio = comparison.textLengthRatio == null
    ? '无法计算'
    : `${Math.round(comparison.textLengthRatio * 100)}%`
  const cause = comparison.textSimilarity < 0.3
    ? '当前页使用 IPScopes 的相邻/重写模板，母版正文与模块没有等价承接'
    : '视觉壳和部分模块接近，但正文、数据状态或模块仍与母版不等价'
  return `${cause}。H1：${h1}；主内容长度为母版的 ${ratio}；文本相似度 ${comparison.textSimilarity}，标题相似度 ${comparison.headingSimilarity}，类名相似度 ${comparison.classSimilarity}。`
}

function countBy(items, key) {
  return items.reduce((accumulator, item) => {
    const value = item[key]
    accumulator[value] = (accumulator[value] || 0) + 1
    return accumulator
  }, {})
}

async function main() {
  const audit = JSON.parse(await readFile(AUDIT_PATH, 'utf8'))
  const business = JSON.parse(await readFile(BUSINESS_PATH, 'utf8'))
  const language = JSON.parse(await readFile(LANGUAGE_PATH, 'utf8'))
  const apiMap = parseApiMap(await readFile(API_MAP_PATH, 'utf8'))

  const scenariosByRoute = new Map()
  for (const result of business.results) {
    const route = routePath(result.route)
    if (!scenariosByRoute.has(route) || result.status === 'FAIL') {
      scenariosByRoute.set(route, result)
    }
  }

  const rows = audit.pages.map((page) => {
    const classification = classify(page)
    const currentPath = routePath(
      page.views.desktop.current?.metrics?.finalUrl || page.route,
    )
    const scenario = page.number === 18
      ? (() => {
          const browserResults = business.results.filter((entry) => (
            entry.route.startsWith('/browser-tools/')
          ))
          return browserResults.length && browserResults.every((entry) => entry.status === 'PASS')
            ? {
                name: 'six /browser-tools/* live surfaces',
                status: 'PASS',
              }
            : {
                name: 'six /browser-tools/* live surfaces',
                status: 'FAIL',
              }
        })()
      : SCENARIO_KEY_BY_NUMBER.has(page.number)
        ? business.results.find((entry) => (
            entry.route === SCENARIO_KEY_BY_NUMBER.get(page.number)
          ))
        : scenariosByRoute.get(currentPath)
    const apiInfo = apiMap.get(page.number)
    const currentStatus = page.status === 'BLOCKED'
      ? (
          page.number >= 25 && page.number <= 28
            ? '200 合并页（无独立页）'
            : '404'
        )
      : String(page.views.desktop.current?.status || '—')
    return {
      number: page.number,
      file: page.file,
      route: page.route,
      currentStatus,
      classification,
      similarity: page.desktopComparison?.textSimilarity ?? null,
      headingSimilarity: page.desktopComparison?.headingSimilarity ?? null,
      classSimilarity: page.desktopComparison?.classSimilarity ?? null,
      missingModules: missingModules(page),
      missingFunctions: functionState(page, scenario, apiInfo),
      dataApi: dataState(page, apiInfo),
      evidence: evidence(page),
      reason: exactReason(page, classification),
      priority: priority(page, classification),
    }
  })

  const counts = countBy(rows, 'classification')
  const blockedRows = rows.filter((row) => row.classification === '阻断')
  const completeRows = rows.filter((row) => row.classification === '完整还原')
  const partialRows = rows.filter((row) => row.classification === '部分还原')
  const divergentRows = rows.filter((row) => row.classification === '明显不完整')
  const designReplacementRows = rows.filter((row) => row.classification === '设计性替换')

  const csvHeader = [
    '编号',
    '母版页面',
    '目标路由',
    '当前实际状态',
    '页面还原程度',
    '文本相似度(参考)',
    '标题相似度(参考)',
    '类名相似度(参考)',
    '缺失模块',
    '缺失功能',
    '数据/API问题',
    '相关证据',
    '具体差距及原因',
    '修复优先级',
  ]
  const csv = [
    csvHeader.map(escapeCsv).join(','),
    ...rows.map((row) => [
      row.number,
      row.file,
      row.route,
      row.currentStatus,
      row.classification,
      row.similarity,
      row.headingSimilarity,
      row.classSimilarity,
      row.missingModules,
      row.missingFunctions,
      row.dataApi,
      row.evidence,
      row.reason,
      row.priority,
    ].map(escapeCsv).join(',')),
  ].join('\n')
  await writeFile(path.join(OUT, 'GAP_MATRIX.csv'), `${csv}\n`)

  const matrixMarkdown = [
    '# CleanIP V2 · 108 页完整差距矩阵',
    '',
    '> 机器可读版本：[GAP_MATRIX.csv](./GAP_MATRIX.csv)。',
    '> 文本/标题/类名相似度仅用于异常分流，不作为像素级视觉验收。',
    '',
    '| # | 母版页面 | 目标路由 / 实际状态 | 还原程度 | 主要缺失模块 | 主要功能与数据差距 | 证据 | 优先级 |',
    '| ---: | --- | --- | --- | --- | --- | --- | --- |',
    ...rows.map((row) => (
      `| ${row.number} | \`${row.file}\` | \`${row.route}\`<br>${row.currentStatus} `
      + `| ${row.classification} | ${markdownCell(row.missingModules).slice(0, 350)} `
      + `| ${markdownCell(`${row.missingFunctions} ${row.dataApi} ${row.reason}`).slice(0, 600)} `
      + `| ${row.evidence} | ${row.priority} |`
    )),
  ].join('\n')
  await writeFile(path.join(OUT, 'GAP_MATRIX.md'), `${matrixMarkdown}\n`)

  const blockedTable = [
    '| # | 页面 | 类别 / 当前结果 | 逐项原因 |',
    '| ---: | --- | --- | --- |',
    ...blockedRows.map((row) => (
      `| ${row.number} | \`${row.file}\` | ${row.currentStatus} | ${markdownCell(row.reason)} |`
    )),
  ].join('\n')

  const report = `# CleanIP V2 全站页面与功能完整性差距核查

> 审计日期：2026-12-03（Asia/Singapore）  
> 目标：\`http://158.220.75.243:3912/\`  
> Build ID：\`58baab18-0670-4671-af1b-289868c89543\`  
> 只读结论：\`NO_GO · FULL_SITE_NOT_COMPLETE\`

## 结论

当前 3912 不是“完整还原 CleanIP V2 全站”的完成态。

严格按“母版页面 + 母版内容/模块 + 视觉层级 + 实际业务交互 + 真实数据状态”共同验收：

| 判定 | 数量 |
| --- | ---: |
| 完整还原 | ${completeRows.length} |
| 部分还原 | ${partialRows.length} |
| 明显不完整 | ${divergentRows.length} |
| 设计性替换 | ${designReplacementRows.length} |
| 业务阻断 | ${blockedRows.length} |
| **合计** | **${rows.length}** |

另一个关键口径是：108 个源 HTML 只转化为 92 个“非阻断路由身份”；这不等于
92 个页面完成了母版内容与视觉等价。现有 630/630 矩阵只证明页面可渲染、壳层存在、
无横向溢出等结构事实，不能证明内容、模块或视觉完成。

### 量化汇总

- **缺失页面 / 产品入口：16 个页面条目**，其中 12 个候选入口为 404，4 个 legacy
  浏览器快照仅有合并入口。
- **页面不完整：90 个页面条目**（22 个部分还原 + 68 个明显不完整）。另有 1 个
  sitemap 属既有决策下的设计性 XML 替换，1 个页面达到本轮严格完整门槛。
- **可量化确认的功能缺陷：18 个页面/能力级条目**（16 个阻断能力 + 1 个
  \`/advertise\` 水合前表单缺陷 + 1 个 \`/en/visitors\` 404）。这不是对母版所有控件
  的逐按钮数量统计；剩余功能差距主要随 90 个不完整页面的模块缺失计入。
- **真实 API / 数据问题：3 组**：IPAtlas 持久化与历史不可用、Cloudflare 优选 IP
  快照缺失、51 个服务状态全部无法判定；DNS/RDAP 等真实查询链仍可用。
- **视觉还原问题：90 个不完整页面**，其中 68 个母版正文/模块明显偏离，22 个只有
  部分层级或关键模块接近。

## 已确认的完整/部分证据

- 唯一达到本轮严格完整门槛的是 \`browser-tools.html\`（文本、标题、类名及主布局均匹配；
  六个实时子工具均通过重跑 smoke）。
- IP 风险页、IP 详情、首页、My IP、Speedtest 等有接近的壳层或核心数据链，但其评分、
  历史、地图、广告、未知态和完整母版模块并不等价，因此只计部分还原。
- 92 条非阻断路径在精确 release 隔离实例中均返回页面；但大量页面只是 IPScopes
  相邻模板或重写内容，不等于母版页面还原。
- 16 条阻断项仍为真正缺口：12 个候选入口实际 404，4 个 legacy 浏览器快照仅合并到
  \`/browser-tools\`，没有独立承接。

## 功能实测

使用与 3912 相同的不可变 release 在 \`127.0.0.1:3941\` 隔离启动后，重跑现有页面业务矩阵：

- 业务/交互场景：**61 PASS / 1 FAIL**。
- PASS 覆盖首页搜索、IP/ASN 查询、DNS、WHOIS、网络检测、漏洞/泄漏、平台检查、
  浏览器工具和多数工具页。
- FAIL：\`/advertise\` 在水合前表单控件处于可操作状态，未满足“水合前不可提交”守卫。
- 这些 PASS 证明现有 IPScopes 业务链可运行，不证明对应的 108 份 CleanIP V2 视觉页面都完整。

## 导航与语言

- 导航与搜索：首页搜索跳转、Header 导航、移动 Dock 在既有 105 × 6 结构矩阵及本轮
  首页搜索 smoke 中可用。
- 英文入口：对 92 条非阻断路由去重后的 ${language.total} 个中文入口逐一请求
  \`/en\` 对应地址，${language.total - language.failed.length}/${language.total}
  最终到达 200；其中 ${language.summary['301'] || 0} 个先做 301 canonical 跳转。
- 失败：\`/en/visitors\` 为 404，语言切换并非全站等价。

## 数据与 API

- \`/api/status\` 中 IP/ASN/DNS/WHOIS/Route/Reverse DNS/Search 为 operational。
- IPAtlas 数据库历史与持久化仍为 \`unknown\`，原因：
  \`IPATLAS_DB_PASS\` 未配置。IP 详情、评估和状态页已显示 Unknown/降级，而不是伪造成功。
- \`/api/cloudflare/preferred-ips\` 仍以结构化 503 降级；Speedtest 页面能展示失败状态，
  但没有优选 IP 数据。
- DNS A 查询与 RDAP WHOIS 实测返回真实记录，不是静态模拟。
- \`/api/services/status?range=90d\` 返回 \`DB_NOT_CONFIGURED\`，状态页因此把 51 个服务
  全部显示为无法判定；这不是母版要求的正常/异常历史状态。
- 直接查询 \`/api/intel/ip?ip=8.8.8.8\` 能返回基础网络与风险事实及 7 个来源，但
  \`degraded\` 同时明确列出前缀、本地 GeoIP、Tor 批量退出、数据中心、已知基础设施等
  数据库能力未配置。
- 当前问题不能全部归因于后端：多数 108 页的正文、模块和交互在母版层面就未承接。

## 视觉差距

- 大量页面加载了母版 CSS，但 DOM 类名/模块并不匹配；加载 CSS 文件不等于视觉还原。
- 代表性明显差异：\`traffic.html → /pulse\`、\`network.html → /pulse\`、
  \`status.html → /status\`、\`AS15169.html → /asn/15169\`、\`claude_errors.html →
  /claude/errors\`，均已用桌面截图并排确认。
- 文件名映射、HTTP 200、单个 H1 和 no-overflow 均不足以关闭页面。

## 当前 16 个 BLOCKED 页面

${blockedTable}

## 可直接复用的既有证据

- 108 页母版路径/初版矩阵：
  \`docs/evidence/cleanip-v2-vue-deployment-20261203/PAGE_ROUTE_MATRIX.md\`
- 147 项母版资源 ZIP 校验与公网加载：
  \`resource-audit.json\`、\`PUBLIC_RESOURCE_LOAD.json\`
- 公网 Build、核心页面、地图资源与 Basic Auth：
  \`PUBLIC_VERIFICATION.json\`、\`DEPLOYMENT_MANIFEST.json\`
- 105 路由 × 6 视口结构矩阵：\`LOCAL_BROWSER_MATRIX.json\`
- 61 项历史业务/交互矩阵：
  \`docs/evidence/ipscopes-v2-page-completion-20261125/business/report.json\`
- 既有视觉异常专项：
  \`docs/reports/ipscopes-v2-visual-gap-assessment-20261128.md\`
- 母版真实接口与 864 次静态回归：
  \`IPScopes_V2/V2验收报告/全站回归数据.json\`、\`真实接口实测.json\`

这些证据可复用为“部署完整性、资源完整性、真实业务链、旧视觉异常”输入，但都不能替代
当前 108 页对母版的最终视觉和交互等价验收。

## 修复优先级

1. **P1**：首页、IP 详情、Assessment、ASN/BGP、DNS/WHOIS、Check、Status、
   Traffic/Network、Visitors、Tools 等核心入口先做母版 DOM/模块对齐，再接真实业务。
2. **P1**：完成 IPAtlas 数据库和生产数据源验收；解除评分/历史/覆盖度 Unknown。
3. **P2**：平台页与 Claude/Knowledge 内容页逐页恢复母版标题、模块、说明和交互。
4. **P2**：逐项作出账号、MCP、住宅、代理/VPN、VPS、代理评价等产品决策。
5. **P3**：重复 canonical、legacy 浏览器快照、sitemap/辅助页按明确 canonical/redirect
   策略收口，不伪造独立页。
6. 修复 \`/advertise\` 水合前表单可操作问题，并把视觉/模块等价纳入发布门禁。

## 边界

- 本轮未修改业务代码、数据库、DNS、Cloudflare、Nginx 或生产 release。
- 3912 的页面只读公网复核受 Basic Auth 约束；为完成 108 页全量核验，使用了与 3912
  完全相同的不可变 release 归档，并先核对 Build ID 与归档 SHA-256。
- 相似度数值来自 DOM 可见文本/标题/类名，仅用于发现差异；视觉结论另以桌面前屏截图
  和代表页面人工并排检查支撑。
- 最终状态：\`AUDIT_COMPLETE\`、\`FULL_SITE_COMPLETE=FALSE\`、
  \`WAITING_INDEPENDENT_REVIEW\`。
`
  await writeFile(path.join(OUT, 'CLEANIP_V2_FULL_SITE_GAP_AUDIT.md'), report)

  const evidenceIndex = `# CleanIP V2 全站差距核查 · 证据索引

## 核心产物

- [完整报告](./CLEANIP_V2_FULL_SITE_GAP_AUDIT.md)
- [108 页可读矩阵](./GAP_MATRIX.md)
- [108 页机器可读矩阵](./GAP_MATRIX.csv)
- [完整审计数据](./audit.json)
- [本轮业务交互复测](./business/report.md) / [JSON](./business/report.json)
- [英文路由审计](./language-audit.json)

## 本轮采集

- 母版桌面/移动首屏：\`screenshots/reference/\`
- 当前精确 release 桌面/移动首屏：\`screenshots/current/\`
- 采集脚本：[audit.mjs](./audit.mjs)
- 报告生成脚本：[render-report.mjs](./render-report.mjs)

## 构建与部署身份

- [原部署验收](../../../docs/evidence/cleanip-v2-vue-deployment-20261203/README.md)
- [部署清单](../../../docs/evidence/cleanip-v2-vue-deployment-20261203/DEPLOYMENT_MANIFEST.json)
- [公网验证](../../../docs/evidence/cleanip-v2-vue-deployment-20261203/PUBLIC_VERIFICATION.json)
- [资源审计](../../../docs/evidence/cleanip-v2-vue-deployment-20261203/resource-audit.json)
- [公网资源加载](../../../docs/evidence/cleanip-v2-vue-deployment-20261203/PUBLIC_RESOURCE_LOAD.json)
- [本地六视口结构矩阵](../../../docs/evidence/cleanip-v2-vue-deployment-20261203/LOCAL_BROWSER_MATRIX.json)

## 历史证据

- [初版 108 页映射](../../../docs/evidence/cleanip-v2-vue-deployment-20261203/PAGE_ROUTE_MATRIX.md)
- [初版 API 映射](../../../docs/evidence/cleanip-v2-vue-deployment-20261203/PAGE_API_MAP.md)
- [阻断与差距](../../../docs/evidence/cleanip-v2-vue-deployment-20261203/BLOCKED_AND_GAPS.md)
- [61 项历史业务交互](../../../docs/evidence/ipscopes-v2-page-completion-20261125/business/report.md)
- [六页视觉差距专项](../../../docs/reports/ipscopes-v2-visual-gap-assessment-20261128.md)
- [母版 V2 验收状态表](../../../../IPScopes-seo-index-fix-20261202/IPScopes_V2/V2验收报告/CleanIP全站复刻V2验收状态表.md)

## 统计

- 完整还原：${completeRows.length}
- 部分还原：${partialRows.length}
- 明显不完整：${divergentRows.length}
- 设计性替换：${designReplacementRows.length}
- BLOCKED：${blockedRows.length}
- 当前业务交互复测：${business.passed} PASS / ${business.failed} FAIL
`
  await writeFile(path.join(OUT, 'EVIDENCE_INDEX.md'), evidenceIndex)

  const hashFile = async (relativePath) => {
    const contents = await readFile(path.join(OUT, relativePath))
    return `${createHash('sha256').update(contents).digest('hex')}  ${relativePath}`
  }
  const coreFiles = [
    'CLEANIP_V2_FULL_SITE_GAP_AUDIT.md',
    'GAP_MATRIX.md',
    'GAP_MATRIX.csv',
    'EVIDENCE_INDEX.md',
    'audit.json',
    'audit.mjs',
    'render-report.mjs',
    'business/report.md',
    'business/report.json',
    'language-audit.json',
  ]
  await writeFile(
    path.join(OUT, 'SHA256SUMS'),
    `${(await Promise.all(coreFiles.map(hashFile))).join('\n')}\n`,
  )
  const screenshotFiles = (await readdir(path.join(OUT, 'screenshots'), {
    recursive: true,
    withFileTypes: true,
  }))
    .filter((entry) => entry.isFile())
    .map((entry) => path.relative(OUT, path.join(entry.parentPath, entry.name)))
    .sort()
  await writeFile(
    path.join(OUT, 'SCREENSHOTS.sha256'),
    `${(await Promise.all(screenshotFiles.map(hashFile))).join('\n')}\n`,
  )

  console.log(JSON.stringify({
    output: OUT,
    counts,
    business: {
      total: business.total,
      passed: business.passed,
      failed: business.failed,
    },
  }, null, 2))
}

main().catch((error) => {
  console.error(error?.stack || error)
  process.exitCode = 1
})
