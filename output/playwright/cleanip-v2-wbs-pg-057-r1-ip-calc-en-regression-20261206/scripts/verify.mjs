async (page) => {
  const taskRoot =
    'output/playwright/cleanip-v2-wbs-pg-057-r1-ip-calc-en-regression-20261206'
  const baseUrl = 'http://127.0.0.1:3000'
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
      canonical: '/ipcalc',
      legacy: '/ip-calc',
      langPrefix: '',
      h1: 'IP / CIDR 计算器',
      summaryLabels: ['CIDR', '', '', ''],
      detailTitle: '',
      rowLabels: [
        '网络地址 (Network)',
        '广播地址 (Broadcast)',
        '前缀 (Prefix)',
        '总地址数',
        '可用主机数',
        '首个可用',
        '最后可用',
        '子网掩码 (Netmask)',
        '反向掩码 (Hostmask)',
        '二进制掩码',
        '网络地址 (Hex)',
      ],
      invalidError: 'IPv4 每段取值必须在 0–255 之间',
      inputPlaceholderIncludes: '192.168.1.0/24',
    },
    en: {
      canonical: '/en/ipcalc',
      legacy: '/en/ip-calc',
      langPrefix: '/en',
      h1: 'IP / CIDR calculator',
      summaryLabels: ['CIDR', 'Network address', 'Broadcast address', 'Total addresses'],
      detailTitle: 'Details',
      rowLabels: [
        'Network address',
        'Broadcast address',
        'Prefix',
        'Total addresses',
        'Usable hosts',
        'First usable',
        'Last usable',
        'Netmask',
        'Hostmask',
        'Binary mask',
        'Network address (hex)',
      ],
      invalidError: 'Each IPv4 octet must be between 0 and 255',
      inputPlaceholderIncludes: '192.168.1.0/24',
    },
  }

  const consoleMessages = []
  const pageErrors = []
  page.on('console', (message) => {
    consoleMessages.push({
      type: message.type(),
      text: message.text(),
      url: page.url(),
    })
  })
  page.on('pageerror', (error) => {
    pageErrors.push({
      message: error.message,
      stack: error.stack ?? '',
      url: page.url(),
    })
  })

  const readState = async (locale) =>
    page.evaluate((config) => {
      const summaryCards = Array.from(
        document.querySelectorAll('.section-tools .page-card .grid > .card'),
      )
      const summaryLabels = summaryCards.map(
        (card) => card.firstElementChild?.textContent?.trim() ?? '',
      )
      const summaryValues = summaryCards.map(
        (card) => card.children[1]?.textContent?.trim() ?? '',
      )
      const rows = Array.from(
        document.querySelectorAll('.section-tools table tbody tr'),
      ).map((row) => ({
        ariaLabel: row.getAttribute('aria-label') ?? '',
        label: row.children[0]?.textContent?.trim() ?? '',
        value: row.children[1]?.textContent?.trim() ?? '',
      }))
      const labelCells = Array.from(
        document.querySelectorAll('.section-tools table tbody tr td:first-child'),
      )
      const input = document.querySelector('input.ip-calc-input')
      const h1 = document.querySelector('h1')
      const summary = document.querySelector('.section-tools .page-card .grid')
      const table = document.querySelector('.section-tools table')
      const footer = document.querySelector('footer')
      const orderedNodes = [h1, input, summary, table, footer].filter(Boolean)
      const moduleOrder = orderedNodes.every(
        (element, index) =>
          index === 0
          || Boolean(
            orderedNodes[index - 1].compareDocumentPosition(element)
              & Node.DOCUMENT_POSITION_FOLLOWING,
          ),
      )
      const firstLabelStyle = labelCells[0]
        ? getComputedStyle(labelCells[0])
        : null
      const inputStyle = input ? getComputedStyle(input) : null
      const labelStyle = summaryCards[1]
        ? getComputedStyle(summaryCards[1].firstElementChild)
        : null

      return {
        locale: config.locale,
        url: location.href,
        lang: document.documentElement.lang,
        title: document.title,
        h1: h1?.textContent?.trim() ?? '',
        h1Count: document.querySelectorAll('h1').length,
        mainCount: document.querySelectorAll('main').length,
        footerCount: document.querySelectorAll('footer').length,
        moduleOrder,
        heroKicker:
          Array.from(document.querySelectorAll('main *'))
            .find((element) => element.textContent?.trim() === 'IP CALC')
            ?.textContent?.trim() ?? '',
        input: {
          value: input?.value ?? '',
          placeholder: input?.getAttribute('placeholder') ?? '',
          fontSize: inputStyle?.fontSize ?? '',
          disabled: input?.hasAttribute('disabled') ?? false,
        },
        summaryLabels,
        summaryValues,
        summaryLabelTransform: labelStyle?.textTransform ?? '',
        detailTitle:
          document.querySelector('.section-tools h3')?.textContent?.trim() ?? '',
        rows,
        labelCell: {
          width: firstLabelStyle?.width ?? '',
          padding: firstLabelStyle?.padding ?? '',
        },
        dimensions: {
          bodyScrollWidth: document.body.scrollWidth,
          documentScrollWidth: document.documentElement.scrollWidth,
          clientWidth: document.documentElement.clientWidth,
          scrollHeight: document.documentElement.scrollHeight,
          viewportWidth: innerWidth,
          viewportHeight: innerHeight,
        },
      }
    }, { ...locale, locale })

  const waitForHyratedCalculator = async (locale) => {
    await page.locator('input.ip-calc-input').waitFor({ state: 'visible' })
    await page.waitForFunction(
      (expectedH1) => document.querySelector('h1')?.textContent?.trim() === expectedH1,
      locale.h1,
    )
  }

  const waitForRows = async (count = 11) => {
    await page.waitForFunction(
      (expectedCount) =>
        document.querySelectorAll('.section-tools table tbody tr').length === expectedCount,
      count,
    )
  }

  const consoleForCurrentDocument = (startIndex) =>
    consoleMessages
      .slice(startIndex)
      .filter((entry) => entry.url === page.url())

  const matrix = []
  for (const [localeKey, locale] of Object.entries(locales)) {
    for (const viewport of viewports) {
      await page.setViewportSize(viewport)
      const consoleStart = consoleMessages.length
      const pageErrorStart = pageErrors.length
      await page.goto(
        `${baseUrl}${locale.canonical}?cidr=114.132.152.0%2F24`,
        { waitUntil: 'domcontentloaded' },
      )
      await waitForHyratedCalculator(locale)
      await waitForRows(11)
      await page.evaluate(() => document.fonts.ready)

      const screenshot = `${taskRoot}/screenshots/${localeKey}/${localeKey}-${viewport.width}.png`
      await page.screenshot({ path: screenshot, fullPage: true, animations: 'disabled' })
      const state = await readState({ ...locale, locale: localeKey })
      const currentConsole = consoleForCurrentDocument(consoleStart)
      const currentPageErrors = pageErrors.slice(pageErrorStart)
      const expectedCellWidth = viewport.width >= 640 ? '200px' : '116px'
      const expectedCellPadding =
        viewport.width >= 640 ? '8px 16px' : '8px 12px'
      const checks = {
        identity:
          state.h1 === locale.h1
          && state.h1Count === 1
          && state.mainCount === 1
          && state.footerCount >= 1
          && state.heroKicker === 'IP CALC',
        moduleOrder: state.moduleOrder,
        summaryLabels:
          JSON.stringify(state.summaryLabels) === JSON.stringify(locale.summaryLabels),
        summaryValues:
          JSON.stringify(state.summaryValues)
          === JSON.stringify(['114.132.152.0/24', '114.132.152.0', '114.132.152.255', '256']),
        summaryLabelVisibility:
          state.summaryLabelTransform === 'uppercase',
        detailTitle: state.detailTitle === locale.detailTitle,
        rowCount: state.rows.length === 11,
        visibleRowLabels:
          JSON.stringify(state.rows.map((row) => row.label))
          === JSON.stringify(
            localeKey === 'en' ? locale.rowLabels : Array(11).fill(''),
          ),
        ariaLabels:
          JSON.stringify(state.rows.map((row) => row.ariaLabel))
          === JSON.stringify(locale.rowLabels),
        labelCellWidth: state.labelCell.width === expectedCellWidth,
        labelCellPadding: state.labelCell.padding === expectedCellPadding,
        inputFont:
          viewport.width <= 640
            ? Number.parseFloat(state.input.fontSize) >= 16
            : Number.parseFloat(state.input.fontSize) > 0,
        noHorizontalOverflow:
          state.dimensions.bodyScrollWidth === state.dimensions.clientWidth
          && state.dimensions.documentScrollWidth === state.dimensions.clientWidth,
        consoleErrors: currentConsole.filter((entry) => entry.type === 'error').length === 0,
        pageErrors: currentPageErrors.length === 0,
        screenshot: true,
      }
      matrix.push({
        locale: localeKey,
        viewport,
        checks,
        pass: Object.values(checks).every(Boolean),
        console: currentConsole,
        pageErrors: currentPageErrors,
        screenshot,
        state,
      })
    }
  }

  const functions = []
  for (const [localeKey, locale] of Object.entries(locales)) {
    await page.setViewportSize({ width: 1280, height: 1000 })

    {
      const consoleStart = consoleMessages.length
      const pageErrorStart = pageErrors.length
      await page.goto(`${baseUrl}${locale.canonical}`, { waitUntil: 'domcontentloaded' })
      await waitForHyratedCalculator(locale)
      await page.locator('input.ip-calc-input').fill('192.168.1.10/24')
      await waitForRows(11)
      await page.waitForFunction(() =>
        document.body.innerText.includes('192.168.1.0/24'),
      )
      const state = await readState({ ...locale, locale: localeKey })
      functions.push({
        locale: localeKey,
        scenario: 'ipv4',
        pass:
          state.summaryValues[0] === '192.168.1.0/24'
          && state.summaryValues[1] === '192.168.1.0'
          && state.summaryValues[2] === '192.168.1.255'
          && state.rows.length === 11
          && JSON.stringify(state.rows.map((row) => row.label))
            === JSON.stringify(
              localeKey === 'en' ? locale.rowLabels : Array(11).fill(''),
            )
          && JSON.stringify(state.rows.map((row) => row.ariaLabel))
            === JSON.stringify(locale.rowLabels),
        state,
        console: consoleForCurrentDocument(consoleStart),
        pageErrors: pageErrors.slice(pageErrorStart),
      })
    }

    {
      const consoleStart = consoleMessages.length
      const pageErrorStart = pageErrors.length
      await page.locator('input.ip-calc-input').fill('2001:db8::1/48')
      await page.waitForFunction(() =>
        document.querySelector('.section-tools table tbody')?.textContent?.includes('2001:db8::'),
      )
      const state = await readState({ ...locale, locale: localeKey })
      functions.push({
        locale: localeKey,
        scenario: 'ipv6',
        pass:
          state.summaryValues[0] === '2001:db8::/48'
          && state.summaryValues[1] === '2001:db8::'
          && state.summaryLabels[2]
            === (localeKey === 'en' ? 'Last address' : '')
          && state.rows.length > 0,
        state,
        console: consoleForCurrentDocument(consoleStart),
        pageErrors: pageErrors.slice(pageErrorStart),
      })
    }

    {
      const consoleStart = consoleMessages.length
      const pageErrorStart = pageErrors.length
      await page.goto(
        `${baseUrl}${locale.canonical}?cidr=8.8.8.0%2F24`,
        { waitUntil: 'domcontentloaded' },
      )
      await waitForHyratedCalculator(locale)
      await waitForRows(11)
      const state = await readState({ ...locale, locale: localeKey })
      functions.push({
        locale: localeKey,
        scenario: 'query-prefill',
        pass:
          state.input.value === '8.8.8.0/24'
          && state.summaryValues[0] === '8.8.8.0/24'
          && state.summaryValues[1] === '8.8.8.0',
        state,
        console: consoleForCurrentDocument(consoleStart),
        pageErrors: pageErrors.slice(pageErrorStart),
      })
    }

    {
      const consoleStart = consoleMessages.length
      const pageErrorStart = pageErrors.length
      await page.goto(`${baseUrl}${locale.canonical}`, { waitUntil: 'domcontentloaded' })
      await waitForHyratedCalculator(locale)
      await page.waitForFunction(
        () => Boolean(document.querySelector('input.ip-calc-input')?.value.trim()),
        null,
        { timeout: 20000 },
      )
      await waitForRows(11)
      const state = await readState({ ...locale, locale: localeKey })
      functions.push({
        locale: localeKey,
        scenario: 'auto-probe',
        pass:
          /^(\d{1,3}\.){3}\d{1,3}\/24$/.test(state.input.value)
          || /^[0-9a-f:]+\/64$/i.test(state.input.value),
        state,
        console: consoleForCurrentDocument(consoleStart),
        pageErrors: pageErrors.slice(pageErrorStart),
      })
    }

    {
      const consoleStart = consoleMessages.length
      const pageErrorStart = pageErrors.length
      await page.locator('input.ip-calc-input').fill('192.168.1.999/24')
      await page.waitForFunction(
        (errorText) => document.body.innerText.includes(errorText),
        locale.invalidError,
      )
      const state = await readState({ ...locale, locale: localeKey })
      functions.push({
        locale: localeKey,
        scenario: 'invalid-ipv4',
        pass:
          state.rows.length === 0
          && documentContainsError(await page.textContent('body'), locale.invalidError),
        errorText: locale.invalidError,
        state,
        console: consoleForCurrentDocument(consoleStart),
        pageErrors: pageErrors.slice(pageErrorStart),
      })
    }

    {
      const consoleStart = consoleMessages.length
      const pageErrorStart = pageErrors.length
      await page.goto(
        `${baseUrl}${locale.legacy}?cidr=8.8.8.0%2F24`,
        { waitUntil: 'domcontentloaded' },
      )
      await waitForHyratedCalculator(locale)
      await waitForRows(11)
      const state = await readState({ ...locale, locale: localeKey })
      functions.push({
        locale: localeKey,
        scenario: 'legacy-redirect-query',
        pass:
          new URL(state.url).pathname === locale.canonical
          && new URL(state.url).searchParams.get('cidr') === '8.8.8.0/24'
          && state.input.value === '8.8.8.0/24'
          && state.summaryValues[1] === '8.8.8.0',
        state,
        console: consoleForCurrentDocument(consoleStart),
        pageErrors: pageErrors.slice(pageErrorStart),
      })
    }
  }

  function documentContainsError(text, expected) {
    return (text ?? '').includes(expected)
  }

  const summary = {
    task: 'WBS-PG-057-R1',
    generatedAt: new Date().toISOString(),
    baseUrl,
    matrixPass: matrix.every((entry) => entry.pass),
    functionalPass: functions.every(
      (entry) =>
        entry.pass
        && entry.pageErrors.length === 0
        && entry.console.filter((message) => message.type === 'error').length === 0,
    ),
    matrix,
    functions,
    console: {
      errors: consoleMessages.filter((entry) => entry.type === 'error'),
      warnings: consoleMessages.filter((entry) => entry.type === 'warning'),
    },
    pageErrors,
  }

  return summary
}
