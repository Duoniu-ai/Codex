# IPScopes V2 page business verification

- Candidate: http://127.0.0.1:3941
- Result: 61 passed / 1 failed

| Page | Scenario | Status | Evidence |
| --- | --- | --- | --- |
| `/advertise` | advertise form stays non-submittable before hydration | FAIL | AssertionError [ERR_ASSERTION]: pre-hydration form controls must be disabled: select, input, input, input, textarea, adv-submit |
| `/` | homepage live search routes to the requested IP report | PASS | 3391 ms |
| `/advertise` | advertise real statistics and application form | PASS | 3238 ms |
| `/asn?ip=8.8.8.8` | ASN page renders the real ASN section from an IP parameter | PASS | 1710 ms |
| `/asn-graph?q=15169` | ASN graph loads real relationships and enlarged viewer | PASS | 1753 ms |
| `/asn-history` | ASN history returns real observed rows | PASS | 1766 ms |
| `/asn/15169` | ASN detail renders and switches topology relationships | PASS | 1766 ms |
| `/card` | IP card studio updates the real SVG preview | PASS | 1748 ms |
| `/check` | combined check completes all scan stages | PASS | 19641 ms |
| `/claude` | Claude environment probe keeps explicit coverage state | PASS | 2310 ms |
| `/claude/status` | Claude status history range can be switched | PASS | 1710 ms |
| `/cloudflare` | Cloudflare scoring runs against current browser data | PASS | 4711 ms |
| `/dns/example.com` | DNS record search executes a real lookup | PASS | 1749 ms |
| `/domain/example.com` | domain intelligence renders real DNS and RDAP sections | PASS | 4812 ms |
| `/faq` | FAQ search and category navigation work | PASS | 1737 ms |
| `/feedback` | feedback form validates and uses public API data | PASS | 1743 ms |
| `/fingerprint` | fingerprint scan returns eight honest dimensions | PASS | 3502 ms |
| `/geo` | Geo page traces the live IP profile and multi-source data | PASS | 1693 ms |
| `/headers` | request headers can be copied as JSON | PASS | 1745 ms |
| `/ipcalc` | IP calculator computes network and host bounds | PASS | 1676 ms |
| `/ipleak` | leak detector produces measured or explicit unknown rows | PASS | 1732 ms |
| `/myip` | my-ip resolves the current public exit and copy control | PASS | 1638 ms |
| `/ipv6` | IPv6 detector resolves both current address families | PASS | 1642 ms |
| `/nearby` | nearby visitor scopes trigger real API-backed filters | PASS | 2709 ms |
| `/netcheck?target=1.1.1.1` | network check loads a queryable target and its real tool panels | PASS | 1715 ms |
| `/openai` | openai page reruns the live profile probe | PASS | 1705 ms |
| `/outbound` | outbound runner exposes probes and editable custom targets | PASS | 45268 ms |
| `/pulse` | Pulse range and event filters are interactive | PASS | 1729 ms |
| `/rank` | rank switches ranking dimensions and windows using real data | PASS | 1818 ms |
| `/top` | standalone top page switches its own ranking controls | PASS | 2189 ms |
| `/rdomains/8.8.8.8` | reverse domains page filters the real response | PASS | 2157 ms |
| `/route/1.1.1.1` | route tool queries the real route endpoint | PASS | 1940 ms |
| `/sources` | sources category filter narrows the live registry | PASS | 2035 ms |
| `/spamtest` | spam reputation query returns results or honest error | PASS | 1747 ms |
| `/speedtest` | speedtest renders explicit preferred-IP degradation | PASS | 1736 ms |
| `/status` | status center filters services and opens service history | PASS | 2462 ms |
| `/tools` | tools directory routes a universal lookup to the IP result | PASS | 1731 ms |
| `/trace/1.1.1.1` | trace tool switches real table and map views | PASS | 15226 ms |
| `/uaparser` | UA parser loads, clears and restores the browser UA | PASS | 1736 ms |
| `/wall` | wall composer validates live input without fake submission | PASS | 1723 ms |
| `/whois/example.com` | WHOIS dynamic route loads RDAP tabs and query controls | PASS | 1768 ms |
| `/bgp/15169` | BGP prefix query returns a routing surface | PASS | 8693 ms |
| `/cidr/8.8.8.0/24` | CIDR route computes a real prefix | PASS | 1649 ms |
| `/scoring` | scoring reference exposes no fabricated runtime values | PASS | 1662 ms |
| `/8.8.8.8` | IP detail exposes live intelligence and copyable address | PASS | 1847 ms |
| `/assessment?ip=8.8.8.8` | assessment detail sections remain expandable | PASS | 1736 ms |
| `/aliexpress` | /aliexpress platform check | PASS | 4073 ms |
| `/amazon` | /amazon platform check | PASS | 2196 ms |
| `/codex` | /codex platform check | PASS | 2419 ms |
| `/ebay` | /ebay platform check | PASS | 2238 ms |
| `/facebook` | /facebook platform check | PASS | 2505 ms |
| `/gemini` | /gemini platform check | PASS | 6103 ms |
| `/lazada` | /lazada platform check | PASS | 2278 ms |
| `/shopee` | /shopee platform check | PASS | 2252 ms |
| `/temu` | /temu platform check | PASS | 2223 ms |
| `/tiktok` | /tiktok platform check | PASS | 2950 ms |
| `/browser-tools/clientrects` | /browser-tools/clientrects browser data surface | PASS | 1723 ms |
| `/browser-tools/content-filters` | /browser-tools/content-filters browser data surface | PASS | 1668 ms |
| `/browser-tools/css` | /browser-tools/css browser data surface | PASS | 1688 ms |
| `/browser-tools/extensions` | /browser-tools/extensions browser data surface | PASS | 1742 ms |
| `/browser-tools/geolocation` | /browser-tools/geolocation browser data surface | PASS | 1698 ms |
| `/browser-tools/http2` | /browser-tools/http2 browser data surface | PASS | 1701 ms |
