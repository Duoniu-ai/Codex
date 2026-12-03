# IPScopes V2 page business verification

- Candidate: http://127.0.0.1:3000
- Result: 61 passed / 0 failed

| Page | Scenario | Status | Evidence |
| --- | --- | --- | --- |
| `/` | homepage live search routes to the requested IP report | PASS | 3055 ms |
| `/advertise` | advertise real statistics and application form | PASS | 3593 ms |
| `/asn?ip=8.8.8.8` | ASN page renders the real ASN section from an IP parameter | PASS | 1971 ms |
| `/asn-graph?q=15169` | ASN graph loads real relationships and enlarged viewer | PASS | 1990 ms |
| `/asn-history` | ASN history returns real observed rows | PASS | 2047 ms |
| `/asn/15169` | ASN detail renders and switches topology relationships | PASS | 1980 ms |
| `/card` | IP card studio updates the real SVG preview | PASS | 2010 ms |
| `/check` | combined check completes all scan stages | PASS | 11793 ms |
| `/claude` | Claude environment probe keeps explicit coverage state | PASS | 2658 ms |
| `/claude/status` | Claude status history range can be switched | PASS | 1894 ms |
| `/cloudflare` | Cloudflare scoring runs against current browser data | PASS | 4953 ms |
| `/dns/example.com` | DNS record search executes a real lookup | PASS | 2027 ms |
| `/domain/example.com` | domain intelligence renders real DNS and RDAP sections | PASS | 2047 ms |
| `/faq` | FAQ search and category navigation work | PASS | 2014 ms |
| `/feedback` | feedback form validates and uses public API data | PASS | 1942 ms |
| `/fingerprint` | fingerprint scan returns eight honest dimensions | PASS | 3664 ms |
| `/geo` | Geo page traces the live IP profile and multi-source data | PASS | 1937 ms |
| `/headers` | request headers can be copied as JSON | PASS | 1943 ms |
| `/ip-calc` | IP calculator computes network and host bounds | PASS | 1911 ms |
| `/ip-leak` | leak detector produces measured or explicit unknown rows | PASS | 1930 ms |
| `/my-ip` | my-ip resolves the current public exit and copy control | PASS | 1900 ms |
| `/ipv6` | IPv6 detector resolves both current address families | PASS | 1876 ms |
| `/nearby` | nearby visitor scopes trigger real API-backed filters | PASS | 2936 ms |
| `/net-check?target=1.1.1.1` | network check loads a queryable target and its real tool panels | PASS | 1914 ms |
| `/openai` | openai page reruns the live profile probe | PASS | 1997 ms |
| `/outbound` | outbound runner exposes probes and editable custom targets | PASS | 47958 ms |
| `/pulse` | Pulse range and event filters are interactive | PASS | 3612 ms |
| `/rank` | rank switches ranking dimensions and windows using real data | PASS | 2098 ms |
| `/top` | standalone top page switches its own ranking controls | PASS | 2506 ms |
| `/rdomains/8.8.8.8` | reverse domains page filters the real response | PASS | 2410 ms |
| `/route/1.1.1.1` | route tool queries the real route endpoint | PASS | 1946 ms |
| `/sources` | sources category filter narrows the live registry | PASS | 2343 ms |
| `/spam-test` | spam reputation query returns results or honest error | PASS | 2036 ms |
| `/speedtest` | speedtest renders explicit preferred-IP degradation | PASS | 1959 ms |
| `/status` | status center filters services and opens service history | PASS | 2724 ms |
| `/tools` | tools directory routes a universal lookup to the IP result | PASS | 2026 ms |
| `/trace/1.1.1.1` | trace tool switches real table and map views | PASS | 15597 ms |
| `/ua-parser` | UA parser loads, clears and restores the browser UA | PASS | 1956 ms |
| `/wall` | wall composer validates live input without fake submission | PASS | 1925 ms |
| `/whois/example.com` | WHOIS dynamic route loads RDAP tabs and query controls | PASS | 1988 ms |
| `/bgp/15169` | BGP prefix query returns a routing surface | PASS | 1971 ms |
| `/cidr/8.8.8.0/24` | CIDR route computes a real prefix | PASS | 1935 ms |
| `/scoring` | scoring reference exposes no fabricated runtime values | PASS | 2033 ms |
| `/8.8.8.8` | IP detail exposes live intelligence and copyable address | PASS | 1803 ms |
| `/assessment?ip=8.8.8.8` | assessment detail sections remain expandable | PASS | 1773 ms |
| `/aliexpress` | /aliexpress platform check | PASS | 2447 ms |
| `/amazon` | /amazon platform check | PASS | 2416 ms |
| `/codex` | /codex platform check | PASS | 2217 ms |
| `/ebay` | /ebay platform check | PASS | 2233 ms |
| `/facebook` | /facebook platform check | PASS | 2266 ms |
| `/gemini` | /gemini platform check | PASS | 2183 ms |
| `/lazada` | /lazada platform check | PASS | 2150 ms |
| `/shopee` | /shopee platform check | PASS | 2152 ms |
| `/temu` | /temu platform check | PASS | 2215 ms |
| `/tiktok` | /tiktok platform check | PASS | 2200 ms |
| `/browser-tools/clientrects` | /browser-tools/clientrects browser data surface | PASS | 1899 ms |
| `/browser-tools/content-filters` | /browser-tools/content-filters browser data surface | PASS | 1902 ms |
| `/browser-tools/css` | /browser-tools/css browser data surface | PASS | 1865 ms |
| `/browser-tools/extensions` | /browser-tools/extensions browser data surface | PASS | 1935 ms |
| `/browser-tools/geolocation` | /browser-tools/geolocation browser data surface | PASS | 1880 ms |
| `/browser-tools/http2` | /browser-tools/http2 browser data surface | PASS | 1907 ms |
