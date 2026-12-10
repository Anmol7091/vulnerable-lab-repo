# sheetjs-fp-test

Repro for SBOM scanner false positives on SheetJS `xlsx`.

| Branch | xlsx version | Expected result |
|---|---|---|
| `main` | 0.20.3 (SheetJS CDN) | **No** findings for CVE-2023-30533 or CVE-2024-22363 |
| `control-vulnerable` | 0.18.5 (npm) | **Both** CVEs flagged (true positives) |

| CVE | Issue | Fixed in |
|---|---|---|
| CVE-2023-30533 | Prototype pollution | 0.19.3 |
| CVE-2024-22363 | ReDoS | 0.20.2 |

Note: SheetJS stopped publishing to npm after 0.18.5; 0.19.x+ come from `cdn.sheetjs.com`,
so `package.json` uses a tarball URL rather than a semver range (same as the customer setup).
