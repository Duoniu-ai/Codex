import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'
import { siteSeo } from '../app/composables/useSeo'
import { CHECK_ZH } from '../app/content/check-page'
import { IPV6_ZH } from '../app/content/ipv6-page'
import { IP_LEAK_ZH } from '../app/content/ip-leak-page'

const ROOT = new URL('..', import.meta.url).pathname
const read = (path: string) => readFileSync(join(ROOT, path), 'utf8')

const LOW_SIMILARITY_UNIQUE_ROUTES = [
  '/8.8.8.8',
  '/asn',
  '/asn/15169',
  '/asn/4134',
  '/assessment',
  '/card',
  '/check',
  '/claude/status',
  '/cloudflare',
  '/feedback',
  '/fingerprint',
  '/geo',
  '/headers',
  '/ip-calc',
  '/ip-leak',
  '/ipv6',
  '/net-check',
  '/outbound',
  '/sitemap.xml',
  '/status',
  '/tools',
  '/top',
  '/ua-parser',
  '/visitors',
] as const

const EXPECTED_REFERENCE_H1 = {
  card: 'IP 信息卡片',
  check: '一键检测环境',
  claudeStatus: 'Claude 实时服务状态监控',
  cloudflare: 'Cloudflare 环境检测',
  fingerprint: '浏览器指纹检测',
  geo: 'IP归属地查询',
  headerCheck: 'HTTP 请求头',
  ipCalc: 'IP / CIDR 计算器',
  ipv6: 'IPv6 检测',
  netCheck: 'IP 网络检测',
  outbound: '出口与分流检测',
  status: '服务状态',
  top: 'IP 纯净度排行榜',
  uaParser: 'User-Agent 解析',
} as const

describe('CleanIP V2 low-similarity page repair', () => {
  it('accounts for every unique route represented by the 40 low-similarity rows', () => {
    const audit = JSON.parse(read(
      'output/playwright/cleanip-v2-full-site-acceptance-20261205/audit-20261205/audit.json',
    )) as {
      pages: Array<{
        route: string
        status: string
        desktopComparison?: { textSimilarity?: number }
      }>
    }

    const lowRows = audit.pages.filter((page) => (
      typeof page.desktopComparison?.textSimilarity === 'number'
      && page.desktopComparison.textSimilarity < 0.3
    ))
    const routePresentRows = lowRows.filter((page) => page.status === 'ROUTE_PRESENT')
    const uniqueRoutes = [...new Set(routePresentRows.map((page) => page.route))].sort()

    expect(lowRows).toHaveLength(40)
    expect(routePresentRows).toHaveLength(28)
    expect(uniqueRoutes).toEqual([...LOW_SIMILARITY_UNIQUE_ROUTES].sort())
    expect(uniqueRoutes).not.toContain('/account')
    expect(uniqueRoutes).not.toContain('/browser-tools')
    expect(uniqueRoutes).not.toContain('/mcp')
    expect(uniqueRoutes).not.toContain('/proxy/board')
    expect(uniqueRoutes).not.toContain('/vps')
  })

  it.each(Object.entries(EXPECTED_REFERENCE_H1))(
    'restores the master heading for %s',
    (key, heading) => {
      expect(siteSeo[key as keyof typeof siteSeo].zh.h1).toBe(heading)
    },
  )

  it('uses the master detect-hero hierarchy and branding hooks', () => {
    const hero = read('app/components/DetectHero.vue')

    expect(hero).toContain('class="detect-hero section-cleanip"')
    expect(hero).toContain('class="container-tools container-cleanip"')
    expect(hero).toContain('class="detect-hero__brand"')
    expect(hero).toContain('class="brandmark"')
    expect(hero).toContain('class="brandmark__mark"')
    expect(hero).toContain('class="brandmark__text v2-brand-wordmark"')
  })

  it('bridges the ASN detail hero to live ASN data through master classes', () => {
    const page = read('app/pages/asn/[asn].vue')

    expect(page).toContain('class="asn-hd__top asn-page__bar"')
    expect(page).toContain('class="asn-hd__meta"')
    expect(page).toContain('class="asn-hd__kpis"')
    expect(page).toContain(':data-asn="asnLabel"')
    expect(page).toContain('{{ prefixTotalText }}')
    expect(page).toContain('{{ bgpNeighbourTotalText ?? \'-\' }}')
  })

  it('keeps the status, visitors and ranking pages inside the master community shell', () => {
    const status = read('app/pages/status.vue')
    const nearby = read('app/pages/nearby.vue')
    const top = read('app/pages/top.vue')

    expect(status).toContain('class="community-layout status-overview"')
    expect(status).toContain('class="container-tools container-cleanip community-layout__inner"')
    expect(status).toContain('class="detect-hero community-panel status-hero"')
    expect(status).toContain('@click="toggleCategory(category.name)"')

    expect(nearby).toContain('class="community-layout visitors-page"')
    expect(nearby).toContain('class="visitors-views"')
    expect(nearby).toContain('@click="setScope(b.key)"')

    expect(top).toContain('class="community-layout"')
    expect(top).toContain('class="community-layout__head"')
    expect(top).toContain('class="top-card__head lb-controls"')
    expect(top).toContain('@click="setKind(k.key)"')
  })

  it.each([
    'app/pages/card.vue',
    'app/pages/check.vue',
    'app/pages/feedback.vue',
    'app/pages/headers.vue',
    'app/pages/ipcalc.vue',
    'app/pages/ipv6.vue',
    'app/pages/outbound.vue',
    'app/pages/uaparser.vue',
    'app/features/fingerprint/FingerprintPage.vue',
    'app/features/ip/leak/LeakPage.vue',
  ])('uses the master content-section aliases on %s', (path) => {
    const source = read(path)

    expect(source).toContain('section-cleanip')
    expect(source).toContain('container-cleanip')
  })

  it('uses the master visible hero copy where pages keep their own copy module', () => {
    expect(CHECK_ZH.heroTitle).toBe('一键检测环境')
    expect(IPV6_ZH.heroTitle).toBe('IPv6 检测')
    expect(IP_LEAK_ZH.heroTitle).toBe('IP 泄漏检测')
  })

  it('mounts Claude status on the shared master detect hero', () => {
    const page = read('app/pages/claude/status.vue')

    expect(page).toContain('<DetectHero')
    expect(page).not.toContain('<PageHeader')
    expect(page).toContain(':title="seo.h1"')
  })

  it('uses the current live master heading for the feedback board', () => {
    expect(siteSeo.feedback.zh.h1).toBe('反馈板')
  })

  it('restores the master information section above request-header details', () => {
    const page = read('app/pages/headers.vue')

    expect(page).toContain('这些信息有什么用？')
    expect(page).toContain('通常无需处理。')
    expect(page.indexOf('这些信息有什么用？')).toBeLessThan(
      page.indexOf('{{ headerCount }}'),
    )
  })
})
