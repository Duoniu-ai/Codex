# WBS-PG-029 Visual Difference Matrix

## Evidence Root and Method

Original evidence root:

```text
/home/ubuntu/IPScopes/output/playwright/wbs-pg-029-implementation-20261213/paired-evidence
```

GitHub root:

```text
https://github.com/Duoniu-ai/IPScopes/tree/b2c858c4e80aaf0cc548e51c0faf5db9a8f5c257/output/playwright/wbs-pg-029-implementation-20261213/paired-evidence
```

Checks performed:

- Every PNG was opened successfully with Pillow and its dimensions recorded.
- All 12 page pairs, all 24 card pairs and all 27 stamp rows were compared against the
  hashes embedded in `MANIFEST.json`; zero mismatches.
- `sha256sum -c --quiet SHA256SUMS` passed in `paired-evidence/`; zero mismatches.
- Original full-page screenshots, card PNGs and stamp contact sheets were visually
  inspected.
- This is not a pixel-equivalence pass and does not add missing pair states.

## Result

```text
EVIDENCE_INTEGRITY=VERIFIED
VISUAL_PARITY=NOT ACCEPTED
VISUAL PASS=NOT CLAIMED
```

## Difference Codes

| Code | Difference |
| --- | --- |
| V1 | Header, navigation, brand identity and page title differ |
| V2 | Page hierarchy and control order differ; V2 adds the separate configuration panel and extra preview facts |
| V3 | Same fixed IP renders different score/classification: V2 `84 / 非纯净IP / B`; master `73 / B / 机房IP` |
| V4 | Gallery column count differs at observed 320, 390 and 768 widths |
| V5 | Persistent IPScopes navigation overlays controls at observed 320/390/768 widths |
| V6 | FAQ count/content and dark footer structure differ |
| V7 | Master advertising rails/floating commercial widgets are absent in V2 |

All captured states report horizontal overflow `0` in `MANIFEST.json`. That does not make
the layouts visually equivalent.

## Page Pairs

Full-path prefix for every path in this table:
`output/playwright/wbs-pg-029-implementation-20261213/paired-evidence/`

| Locale | Width | V2 path | V2 SHA-256 | V2 dimensions | Master path | Master SHA-256 | Master dimensions | Height delta | Observed differences |
| --- | ---: | --- | --- | --- | --- | --- | --- | ---: | --- |
| zh | 320 | `pages/candidate-zh-320.png` | `5bf239c7c0118dc9ca960925095d26ed3d5d2fe06be44f33a06c3fc2ea20fda8` | 320×8227 | `pages/master-zh-320.png` | `9d79a085a3fd16d67841fcf944128e086154e1f31881113a3345b98da6ee9cea` | 320×8573 | -346 | V1–V7; V2 two-column gallery, master one-column |
| zh | 390 | `pages/candidate-zh-390.png` | `da57f4ef170fd68d2c6cb21ad33397d28ba65bf6c19ced77a095f89681458510` | 390×8486 | `pages/master-zh-390.png` | `e03bcc632ff4d63b8ca03d86431a89b75261134e433e83f83fd89bb225607398` | 390×21168 | -12682 | V1–V7; V2 two-column gallery, master one-column |
| zh | 768 | `pages/candidate-zh-768.png` | `d31a3a8716d9981ca736051ad46fe8978ae0d79fcc51b547122c0686e3931b6a` | 768×12763 | `pages/master-zh-768.png` | `5a1d95cc5a3695b868e6063f76fce377bbc6dd2c0161cd8859f588731bc0bed7` | 768×8840 | +3923 | V1–V7; V2 two-column gallery, master three-column |
| zh | 1024 | `pages/candidate-zh-1024.png` | `92c9be6e6ffc6240eb1623e942820c54378d67c71af0ffecb311ceafbb7236f2` | 1024×8340 | `pages/master-zh-1024.png` | `621236c3048f6efe65911adebd257cf27ed863e979fd4954a83c2879f750c88f` | 1024×6618 | +1722 | V1, V2, V3, V6, V7 |
| zh | 1280 | `pages/candidate-zh-1280.png` | `33b9c1ce4ff61c79bc86f9ba0ddf859581a14563500de4552f6d31f54087c559` | 1280×8576 | `pages/master-zh-1280.png` | `fd39b8442e48a9294005275826c3cba9983e4b660a0bb2d06bbce52bf00caa94` | 1280×4643 | +3933 | V1, V2, V3, V6, V7 |
| zh | 1440 | `pages/candidate-zh-1440.png` | `2bb0cc1651771fb05642db52cb11fe4f487a49f8cf1408d0f1a0becb9fd2f3a0` | 1440×8583 | `pages/master-zh-1440.png` | `25d0ff09668b72c4b92468c41f7b728a24955f53acd2b1b0e729e0207ecd8cdb` | 1440×6275 | +2308 | V1, V2, V3, V6, V7 |
| en | 320 | `pages/candidate-en-320.png` | `25fdf26440e28488358633f3672e51f66653f3032e87f1af2e9af4eea983b762` | 320×8810 | `pages/master-en-320.png` | `2f465b3e110652e67ca968c1f685f48bfc8ed8bdb2726c6431f73568b20f5bb4` | 320×13725 | -4915 | V1–V7; V2 two-column gallery, master one-column |
| en | 390 | `pages/candidate-en-390.png` | `447ad3411078f8709960d700ccd64b9324e65b79a27229a2095be3b7bcf51603` | 390×8365 | `pages/master-en-390.png` | `e5d7a570e1cb8a68c34e2302c202928294f67146904498e569f7572b7abed675` | 390×21284 | -12919 | V1–V7; V2 two-column gallery, master one-column |
| en | 768 | `pages/candidate-en-768.png` | `315530686cbc2c154bd9c7bbe6c02604b15a58416541d7e4876c413a7fd91e22` | 768×12672 | `pages/master-en-768.png` | `3674497286ea7cc84e64d02819264ec769505b5f8f69cf6ae95deeebd6ecd0e9` | 768×9224 | +3448 | V1–V7; V2 two-column gallery, master three-column |
| en | 1024 | `pages/candidate-en-1024.png` | `b36884f5b827094b130e79842f4e1c0c9998504889f487ab8a77d5630ffade79` | 1024×8470 | `pages/master-en-1024.png` | `c1c37739dcf634ac4fdd31c771d7c27c73f6d9a8d6b624b6abf4f352b0efbb1a` | 1024×6895 | +1575 | V1, V2, V3, V6, V7 |
| en | 1280 | `pages/candidate-en-1280.png` | `65b6c5657890584870c051a2e655f3b644eeb73540db8ea08a5bf89f671f007c` | 1280×8761 | `pages/master-en-1280.png` | `0c45981d34ac177e4a03a969e44f9afec0a88ef466fededf23c5b307be5811a0` | 1280×4740 | +4021 | V1, V2, V3, V6, V7 |
| en | 1440 | `pages/candidate-en-1440.png` | `2a3d6a26ab7d97f2766456d7317372f8e6f30f0005f02decd1267fc46d916d84` | 1440×8768 | `pages/master-en-1440.png` | `b808880f84fa202e7be49037de66eaf6a1266862067472440647e11e4bbd76ba` | 1440×4503 | +4265 | V1, V2, V3, V6, V7 |

### Page-Level Observations

1. The master places the live preview first at several responsive points; V2 places
   configuration controls first and adds a separate “Live Preview” card plus facts.
2. The master report preview contains reference factors, risk checks and scenario
   suitability. V2's 480×443 preview contains score, purity, location/operator, ASN and
   risk count, then stops. This is a content/hierarchy difference, not a pixel tweak.
3. The same fixed input `8.8.8.8` renders different result semantics:
   - V2: `84`, `非纯净IP / Not clean`, `B`, `1` risk flag.
   - Master: `73`, `B`, `机房IP / Datacenter IP`, “未命中 / None” risk factors.
4. The V2 gallery uses two columns at 320/390/768; the master uses one column at 320/390
   and three at 768. This reverses the expected height relationship at different viewports.
5. The persistent IPScopes navigation appears over the theme/stamp controls in the
   inspected 320/390/768 screenshots.
6. The V2 FAQ has nine entries in the captured page; the master has six. The dark footer
   identity and grouped link structure also differ.
7. Master advertisement rails and floating commercial widgets are absent in V2. This is
   currently listed as out of scope but remains a visible difference.

## Card Pairs

Full-path prefix for every path in this table:
`output/playwright/wbs-pg-029-implementation-20261213/paired-evidence/`

The screenshot pairs are rasterized from the original SVG bytes. The SVG path/hash is
preserved in `MANIFEST.json`; the PNG screenshot hash below is the requested visual hash.

| Layout | Lang | Width | V2 PNG | V2 SHA-256 | V2 size | Master PNG | Master SHA-256 | Master size | Difference |
| --- | --- | ---: | --- | --- | --- | --- | --- | --- | --- |
| report | zh | 360 | `cards/candidate-report-zh-360.png` | `1c6090de53a4158cf4deae50a1d019fa0e6d2440d6f203c03a6c8e88f277411f` | 360×332 | `cards/master-report-zh-360.png` | `951f7e28f90224bda5eafda9ced9ea82aba6ff69905f0da037df35bdfccef76f` | 360×374 | C1, C2, C6 |
| report | zh | 720 | `cards/candidate-report-zh-720.png` | `07a5193002d2bc35f136c6a7160ea1497f2e603626fe4ccdeebdd61f1608cc04` | 720×664 | `cards/master-report-zh-720.png` | `18a134e1a0095ccd340fbaa9ba2b0491c2c2af26a4533a4117f2d40e021232f2` | 720×748 | C1, C2, C6 |
| report | zh-TW | 360 | `cards/candidate-report-zh-TW-360.png` | `05026c1bbeeb5ef194194c3b09c0b300315bad1d8f0ab771dde26a91114d5c63` | 360×332 | `cards/master-report-zh-TW-360.png` | `74612a14fce1294cea3a02caa12f278d2488fb3529fafe23b8b4426480e497d5` | 360×374 | C1, C2, C6 |
| report | zh-TW | 720 | `cards/candidate-report-zh-TW-720.png` | `f73b02d2a3ca2fbadebe91e462f14cb85df3758a8117997104b1c12cd520c5f7` | 720×664 | `cards/master-report-zh-TW-720.png` | `bb2a56fb1ad29d7af4bb24d1b8ece1fdc148182fe8159f12151b7e933f306e52` | 720×748 | C1, C2, C6 |
| report | en | 360 | `cards/candidate-report-en-360.png` | `2a51cba7d31de38691ff1ee3fa88c39d2034e0cadb72ee500214ecf1a5b9fbb0` | 360×332 | `cards/master-report-en-360.png` | `594ce8eb3cb3b5998eece3a649c6af1cd993868075f81ab3b94ee57a81e35e8e` | 360×374 | C1, C2, C6 |
| report | en | 720 | `cards/candidate-report-en-720.png` | `bf7767a717a139c3fcf9e6b01209bb1cdf50c6e13be8ff9e35e822c85cea0c43` | 720×664 | `cards/master-report-en-720.png` | `e0fabb482d74fb7f38a45873de3602c5c67cde902960a129445c3ae3bfc442a8` | 720×748 | C1, C2, C6 |
| card | zh | 360 | `cards/candidate-card-zh-360.png` | `06045543111d682e607b16ec49fbd83bba7e88eac52df0d85a3ee71df2a75af1` | 360×156 | `cards/master-card-zh-360.png` | `526e9e414fafb974086dc72522d391420477e01604be65916292002bb832ee44` | 360×170 | C1, C6 |
| card | zh | 720 | `cards/candidate-card-zh-720.png` | `10727ec01fbe9a4d21842524ecc249ad7c63f1dde596921e022a66a7a4533eff` | 720×312 | `cards/master-card-zh-720.png` | `b36503e1a4e10b7c7aa762f22ca740f191b5b22215c48299d20b786f398385e1` | 720×340 | C1, C3, C6 |
| card | zh-TW | 360 | `cards/candidate-card-zh-TW-360.png` | `644dafd02b1a04ecd148c4e009fef269b20fe6bc86305ccb33998fb10b3d9b90` | 360×156 | `cards/master-card-zh-TW-360.png` | `3d57686768375bedb28aec0b41e41c88f4e6d1f7ded459127e1ba35aa4b3382e` | 360×170 | C1, C6 |
| card | zh-TW | 720 | `cards/candidate-card-zh-TW-720.png` | `ed09626f7f74b62175c57be6076282a4fdd1710183aafb596fbe94442a81bc67` | 720×312 | `cards/master-card-zh-TW-720.png` | `81c067cb2bca4f0020191f23eab785ce7be69578c6826607a2b070f16d252fce` | 720×340 | C1, C3, C6 |
| card | en | 360 | `cards/candidate-card-en-360.png` | `4898ccb4f285775312b72efb801d1a6d552b73ab64a4e61a22b53b5f0a7de0b8` | 360×156 | `cards/master-card-en-360.png` | `4417cffa480a24e83da0efe2b265286da0ce9fd19cc4ef4c76c5eebf2d2438d1` | 360×170 | C1, C6 |
| card | en | 720 | `cards/candidate-card-en-720.png` | `f8339d418b3619edd652045db1210ea4f491e84ca1f023d5b5b185e0423342dd` | 720×312 | `cards/master-card-en-720.png` | `9a9109b69b33f9faba12494e67b9e497ae1ce30b9ea1f97297c69595f10dfb65` | 720×340 | C1, C3, C6 |
| bar | zh | 360 | `cards/candidate-bar-zh-360.png` | `d8c575c2a2b9f2659b17d290b4e1d42f269b581c00f13d67c31fb8bb74792296` | 360×69 | `cards/master-bar-zh-360.png` | `3bef3c5aa898bdbdb5d257c892289f5eaeb62fd2da0a93dea544509967b4cdf0` | 360×66 | C1, C4, C6 |
| bar | zh | 720 | `cards/candidate-bar-zh-720.png` | `acb56231ef343a61102b4a393c9a382fc99f6a39663b493b2069849cf256aa70` | 720×138 | `cards/master-bar-zh-720.png` | `23539328b73c3a3281769fc869520a61e8e1fcdd38232cb01061f595854e8fcd` | 720×132 | C1, C3, C4, C6 |
| bar | zh-TW | 360 | `cards/candidate-bar-zh-TW-360.png` | `bd0fbc7c70125c3720279125a6ce7e25bc5b4f63383377cc19dbc9d1a1254696` | 360×69 | `cards/master-bar-zh-TW-360.png` | `50b63ee18b19477ef56a1a6cbeff9d15a64d968669bcaf93856b6a02e3e7aabf` | 360×66 | C1, C4, C6 |
| bar | zh-TW | 720 | `cards/candidate-bar-zh-TW-720.png` | `acb56231ef343a61102b4a393c9a382fc99f6a39663b493b2069849cf256aa70` | 720×138 | `cards/master-bar-zh-TW-720.png` | `ca26c9e0fcf4f8bfb3b125d396d845b58b5e614bdeb39f299ee83bc85b5ea90f` | 720×132 | C1, C3, C4, C6 |
| bar | en | 360 | `cards/candidate-bar-en-360.png` | `93a0166092e3436ab963a8dddc00c4a12978f432c847bf4c09b26727fdfcf0fd` | 360×69 | `cards/master-bar-en-360.png` | `d204bbcb8601ae6f6a16932979aeabe6c0e215ea280c5372e9debf11d42e2cf3` | 360×66 | C1, C4, C6 |
| bar | en | 720 | `cards/candidate-bar-en-720.png` | `5db0e4f2580f11814dd2dee14fe299cff5565d4716e01821e9cd23dd32f1ed81` | 720×138 | `cards/master-bar-en-720.png` | `2f1686fe03125d247da165d2c6f41c01747c05ef5d5c3b613a70ec610f41233f` | 720×132 | C1, C3, C4, C6 |
| badge | zh | 360 | `cards/candidate-badge-zh-360.png` | `f4fdac1805c3ac97097df73dd81320b9b37bf1d562d74581251a9731f488c455` | 360×33 | `cards/master-badge-zh-360.png` | `1130debb665dc1e8eb7b2d573a2a15b9be89f89dc2ce5e0f288a6f6b48bf7134` | 360×49 | C1, C5, C6 |
| badge | zh | 720 | `cards/candidate-badge-zh-720.png` | `0bec68523640018bccc7c69d7b5912a5407db7c8c08c6c1b2a7b3cefe60a6db0` | 720×66 | `cards/master-badge-zh-720.png` | `a30fe4ad104b06a1bcaf7b5bfb91e4892ecafcfbe5d531902b775c0bc8431785` | 720×98 | C1, C5, C6 |
| badge | zh-TW | 360 | `cards/candidate-badge-zh-TW-360.png` | `f4fdac1805c3ac97097df73dd81320b9b37bf1d562d74581251a9731f488c455` | 360×33 | `cards/master-badge-zh-TW-360.png` | `e19b729ed2e8c193d3b5ce316dbcc4fbb6648a00c612ae5d3d140e8c74fbbeb2` | 360×49 | C1, C5, C6 |
| badge | zh-TW | 720 | `cards/candidate-badge-zh-TW-720.png` | `0bec68523640018bccc7c69d7b5912a5407db7c8c08c6c1b2a7b3cefe60a6db0` | 720×66 | `cards/master-badge-zh-TW-720.png` | `61f634d9e6e078b09ae64028cdefbe03767d9cf369eb99ac1025a1c364564421` | 720×98 | C1, C5, C6 |
| badge | en | 360 | `cards/candidate-badge-en-360.png` | `f4fdac1805c3ac97097df73dd81320b9b37bf1d562d74581251a9731f488c455` | 360×33 | `cards/master-badge-en-360.png` | `1130debb665dc1e8eb7b2d573a2a15b9be89f89dc2ce5e0f288a6f6b48bf7134` | 360×49 | C1, C5, C6 |
| badge | en | 720 | `cards/candidate-badge-en-720.png` | `0bec68523640018bccc7c69d7b5912a5407db7c8c08c6c1b2a7b3cefe60a6db0` | 720×66 | `cards/master-badge-en-720.png` | `a30fe4ad104b06a1bcaf7b5bfb91e4892ecafcfbe5d531902b775c0bc8431785` | 720×98 | C1, C5, C6 |

### Card Difference Codes

| Code | Difference and recommendation |
| --- | --- |
| C1 | Hierarchy/font/spacing/brand/data-panel layout differs. Keep the IPScopes brand only if it is an approved intentional divergence; otherwise modify toward the master. |
| C2 | V2 report omits the master's reference-factor, risk-check and scenario-use sections. Modify or formally re-scope the report-card contract. |
| C3 | V2 720-wide card rendering is visibly clipped/crowded; demo badge/card content extends beyond the visible composition. Modify the 720 layout/scaling before acceptance. |
| C4 | V2 bar uses very small text and truncates location; 720 rendering is visibly incomplete/crowded. Modify responsive typography and overflow handling. |
| C5 | V2 badge is severely clipped/overlaid at both 360 and 720, including cut-off `IPScopes` text and edge overflow. Modify and recapture. |
| C6 | V2 adds visible/accessibly described `示例数据 / DEMO`. Keep: this is an owner-approved truth requirement. |
| C7 | The live page uses different score/classification semantics for the same input. Decide whether this is an intentional product difference; current evidence is not visual parity. |

## 14 Line-Stamp Visual Originals

The original paired stamp files are SVG. Synthetic contact sheets are the raster visual:

- `stamps/candidate-contact-sheet.png`
  SHA-256 `42743d4ac3f69460fc1a2f5d1525ffa75e53e0dcaed3bf8bf1a87f8b7f547f63`
- `stamps/master-contact-sheet.png`
  SHA-256 `18f16abc2db56f4201f296981f4ae2c503bd0675c8b50296d3f25ce26411b270`

| Stamp | V2 SVG | V2 SVG SHA-256 | Master SVG | Master SVG SHA-256 |
| --- | --- | --- | --- | --- |
| native | `stamps/candidate-native.svg` | `6db4950a208e58f57f526eb4ed8256d008a004bbd98f0344ccbd7a08791dad3e` | `stamps/master-native.svg` | `ff8b79e22c018e00f3746988e8a75dc1df0e56a6aae33297469f3593c2fa3e0c` |
| home | `stamps/candidate-home.svg` | `0c1bcffe3935b18c28a3c1084edb9def882213ab8d76a625b42537f79c7f0864` | `stamps/master-home.svg` | `d045e66deebcaf0b5cac604df286f3803c3ee22c6c3b623286457861140e1582` |
| dual | `stamps/candidate-dual.svg` | `2448c49e089b067d4953bf71da14f158c1eea6c81b1b3d9127130b6603955daa` | `stamps/master-dual.svg` | `a7c70f257629adb0cfba177da4c2618a2985175ac4064a49f80083109a8ef937` |
| clean | `stamps/candidate-clean.svg` | `9e00af3fbe28d792c277f145d2bba2a5209f94a9b8d54f043e0f8581132938dd` | `stamps/master-clean.svg` | `f3ded7f4995ccc5895f19cc19725a9c3fda0d877daa88713ec2b662eeeba7416` |
| cn2 | `stamps/candidate-cn2.svg` | `51b0e1a1b972bbc36750f2fb6678f9748515d084aa04229330dcd068e7df2d05` | `stamps/master-cn2.svg` | `4d84f6543a222d4aa8d50e65d641e8e91feabcb5af4d66d16ed1d603ec599c8d` |
| gia | `stamps/candidate-gia.svg` | `4f9cb90f1f25c6f1a833ca045785bb60f2fce45c590b45ef3137070f755d953b` | `stamps/master-gia.svg` | `bb772d023f775c7422d897ee64849d9b805b34a595de426802479a21d7778d1c` |
| 9929 | `stamps/candidate-9929.svg` | `cda9cf8f201d5053a0d186a909ea1eee3987fff90647a2376a3c8a0baf4c88c8` | `stamps/master-9929.svg` | `bc1b3ddada4a7cf2a7a570f3fc9304d5cf4bdfb248caf147ace9c19eacb1d9ff` |
| cmin2 | `stamps/candidate-cmin2.svg` | `29e6e14fcd49456d8e5cc7ea658be0b821b27a5bfed2c7b0fd9dedab66b20b8c` | `stamps/master-cmin2.svg` | `4a590d6b900a7d86c52e2d1722fa380bfd1d34024a21418f6b9dd37481281c4e` |
| 4837 | `stamps/candidate-4837.svg` | `5eeb6c679e454622f52bea7b271c3d8fdcc0810a72c7a9540d5bf39735c4974c` | `stamps/master-4837.svg` | `e4aac3e068c39840e7c45044226f7b14fccf0eed8a0f98dde5a832cca2eb1548` |
| bgp | `stamps/candidate-bgp.svg` | `b382a185605bc916b6435973ba0f034b1c3d4211d6e4a809260d76c6eb2b3b2a` | `stamps/master-bgp.svg` | `a2f2a1cf9ae1a14f4c1364b143735a7430b3054e9549f010dacd6b795e89ce1c` |
| iplc | `stamps/candidate-iplc.svg` | `07d56c254d6e3bc9e098b5161f37f245234f7cf9159a69f4e16af3a37c66c863` | `stamps/master-iplc.svg` | `85f528efd4c8a712b4c6126955a264250e9dafc3ca911cbc5fc9232ca158659d` |
| iepl | `stamps/candidate-iepl.svg` | `1a38ead453e79908c9d9a5165bb6bf3a405342869f628ba83c75226fbcdd1d85` | `stamps/master-iepl.svg` | `2c6e422e127e5193bcca96229d923e725077aa83611286e13c0873b1e930509e` |
| sanwang | `stamps/candidate-sanwang.svg` | `b7c95d2a8c17af7e4cfbc63c880fb0286ba4e1816d8c0a0260ad337c3c7f8fc9` | `stamps/master-sanwang.svg` | `ff5d18c2d87a951c2f2c0e5d503709cae7a1319cc538c30366a4f781dc38b5f2` |
| unlock | `stamps/candidate-unlock.svg` | `2fb780053cb21cae60a864b83490646abc5da42339e015ffa21718fd26a077b1` | `stamps/master-unlock.svg` | `2cf5367f6c49a3056a753db1eb59eaad74392087f06d32e521740b2372058e1f` |

### Stamp Visual Findings

- All 14 V2 explicit stamp SVGs are readable and visibly contain the expected stamp layer in
  synthetic demo mode.
- The V2 stamp is generally placed lower/right near the data panel; the master places it
  near the score/upper-right safe region. The underlying report-card hierarchy also differs.
- The master `home` SVG is byte-identical to the master `auto` SVG
  (`d045e66...`) and has no visible stamp.
- The master `random` SVG is byte-identical to the master `dual` SVG
  (`a7c70f2...`), so random state was not frozen reproducibly.
- Therefore these paired stamp records are usable as comparison evidence, but they are not
  sufficient for a “visual stamp PASS”.

## Keep / Modify Recommendation

### Keep

- IPScopes brand identity only if the owner records it as an intentional divergence.
- The visible/accessibly described demo marker.
- The 3 control + 14 line + 10 fun catalogue and archive-safe stamp IDs.
- Legacy/long/query shared semantic route architecture; already covered by other evidence.

### Modify Before Visual Acceptance

- Report-card content hierarchy: restore the missing master sections or obtain an explicit
  product-owner re-scope.
- 720-wide card/bar/badge SVG overflow and scaling.
- Badge and bar minimum typography/height/truncation.
- Responsive page ordering and gallery column breakpoints.
- Mobile navigation overlap with controls.
- FAQ/footer differences if 1:1 parity is required.
- Same-input score/classification presentation if “same-state” is intended to include data.

### Owner Decision Required

- Brand-token divergence.
- Additional V2 fact grid and explanatory cards.
- Nine-question FAQ versus six-question master.
- Different score/classification semantics.
- Advertisement exclusion.

## Evidence Gaps

- No paired screenshots for all 44 themes under identical card state; only gallery tiles.
- No frozen semantic master screenshot for `random`.
- Master `home` through `/card.svg` produced the same bytes as auto in this capture set.
- No all-breakpoint DOM/computed-style matrix proving font, line-height, padding and
  element geometry equivalence.
- Current screenshots prove presence and visible differences, not pixel parity.
