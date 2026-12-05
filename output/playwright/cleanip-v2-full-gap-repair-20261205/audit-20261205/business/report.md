# IPScopes V2 page business verification

- Candidate: http://127.0.0.1:3001
- Result: 62 passed / 0 failed

| Page | Scenario | Status | Evidence |
| --- | --- | --- | --- |
| `/advertise` | advertise form stays non-submittable before hydration | PASS | 274 ms |
| `/` | homepage live search routes to the requested IP report | PASS | 3468 ms |
| `/advertise` | advertise real statistics and application form | PASS | 3617 ms |
| `/asn?ip=8.8.8.8` | ASN page renders the real ASN section from an IP parameter | PASS | 2005 ms |
| `/asn-graph?q=15169` | ASN graph loads real relationships and enlarged viewer | PASS | 2198 ms |
| `/asn-history` | ASN history returns real observed rows | PASS | 2169 ms |
| `/asn/15169` | ASN detail renders and switches topology relationships | PASS | 2182 ms |
| `/card` | IP card studio updates the real SVG preview | PASS | 2113 ms |
| `/check` | combined check completes all scan stages | PASS | 11412 ms |
| `/claude` | Claude environment probe keeps explicit coverage state | PASS | 2932 ms |
| `/claude/status` | Claude status history range can be switched | PASS | 2007 ms |
| `/cloudflare` | Cloudflare scoring runs against current browser data | PASS | 5009 ms |
| `/dns/example.com` | DNS record search executes a real lookup | PASS | 2088 ms |
| `/domain/example.com` | domain intelligence renders real DNS and RDAP sections | PASS | 2042 ms |
| `/faq` | FAQ master accordion interaction works | PASS | 1723 ms |
| `/feedback` | feedback form validates and uses public API data | PASS | 1956 ms |
| `/fingerprint` | fingerprint scan returns eight honest dimensions | PASS | 3786 ms |
| `/geo` | Geo page traces the live IP profile and multi-source data | PASS | 1965 ms |
| `/headers` | request headers can be copied as JSON | PASS | 2031 ms |
| `/ipcalc` | IP calculator computes network and host bounds | PASS | 2023 ms |
| `/ipleak` | leak detector produces measured or explicit unknown rows | PASS | 2007 ms |
| `/myip` | my-ip resolves the current public exit and copy control | PASS | 2026 ms |
| `/ipv6` | IPv6 detector resolves both current address families | PASS | 1921 ms |
| `/nearby` | nearby visitor scopes trigger real API-backed filters | PASS | 2938 ms |
| `/netcheck?target=1.1.1.1` | network check loads a queryable target and its real tool panels | PASS | 1986 ms |
| `/openai` | openai page reruns the live profile probe | PASS | 2113 ms |
| `/outbound` | outbound runner exposes probes and editable custom targets | PASS | 44364 ms |
| `/pulse` | Pulse range and event filters are interactive | PASS | 4061 ms |
| `/rank` | rank switches ranking dimensions and windows using real data | PASS | 2048 ms |
| `/top` | standalone top page switches its own ranking controls | PASS | 2571 ms |
| `/rdomains/8.8.8.8` | reverse domains page filters the real response | PASS | 2453 ms |
| `/route/1.1.1.1` | route tool queries the real route endpoint | PASS | 3895 ms |
| `/sources` | sources category filter narrows the live registry | PASS | 2296 ms |
| `/spamtest` | spam reputation query returns results or honest error | PASS | 2145 ms |
| `/speedtest` | speedtest renders explicit preferred-IP degradation | PASS | 2037 ms |
| `/status` | status center filters services and opens service history | PASS | 3115 ms |
| `/tools` | tools directory routes a universal lookup to the IP result | PASS | 2017 ms |
| `/trace/1.1.1.1` | trace tool switches real table and map views | PASS | 2429 ms |
| `/uaparser` | UA parser loads, clears and restores the browser UA | PASS | 1959 ms |
| `/wall` | wall composer validates live input without fake submission | PASS | 1870 ms |
| `/whois/example.com` | WHOIS dynamic route loads RDAP tabs and query controls | PASS | 2042 ms |
| `/bgp/15169` | BGP prefix query returns a routing surface | PASS | 1961 ms |
| `/cidr/8.8.8.0/24` | CIDR route computes a real prefix | PASS | 1903 ms |
| `/scoring` | scoring reference exposes no fabricated runtime values | PASS | 1661 ms |
| `/8.8.8.8` | IP detail exposes live intelligence and copyable address | PASS | 1734 ms |
| `/assessment?ip=8.8.8.8` | assessment detail sections remain expandable | PASS | 1833 ms |
| `/aliexpress` | /aliexpress platform check | PASS | 2503 ms |
| `/amazon` | /amazon platform check | PASS | 2272 ms |
| `/codex` | /codex platform check | PASS | 2292 ms |
| `/ebay` | /ebay platform check | PASS | 2254 ms |
| `/facebook` | /facebook platform check | PASS | 3059 ms |
| `/gemini` | /gemini platform check | PASS | 2504 ms |
| `/lazada` | /lazada platform check | PASS | 2624 ms |
| `/shopee` | /shopee platform check | PASS | 2428 ms |
| `/temu` | /temu platform check | PASS | 2324 ms |
| `/tiktok` | /tiktok platform check | PASS | 2389 ms |
| `/browser-tools/clientrects` | /browser-tools/clientrects browser data surface | PASS | 2007 ms |
| `/browser-tools/content-filters` | /browser-tools/content-filters browser data surface | PASS | 2030 ms |
| `/browser-tools/css` | /browser-tools/css browser data surface | PASS | 1955 ms |
| `/browser-tools/extensions` | /browser-tools/extensions browser data surface | PASS | 1972 ms |
| `/browser-tools/geolocation` | /browser-tools/geolocation browser data surface | PASS | 1968 ms |
| `/browser-tools/http2` | /browser-tools/http2 browser data surface | PASS | 1999 ms |
