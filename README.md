# QA API Automation Showcase

**Author:** Agun Guntara — QA Engineer (API Automation)  
**Stack:** Playwright Test · TypeScript · Zod · repository + fixture pattern

> This is a **public, sanitized showcase** of patterns I use in production API automation for a high-traffic ticketing & payment ecosystem.  
> No real credentials, internal hosts, databases, or proprietary business rules are included.

## Why this repo exists

Hiring managers often ask: *“Can I see your automation code?”*  
Company repos cannot be shared as-is. This showcase demonstrates:

1. Readable `test.step` flows (friendly for manual QA reviewers)
2. HTTP repositories **without** assertions
3. Zod contract parsing on responses
4. Positive + negative sample cases
5. Config via example file only (secrets never committed)

## Quick start

```bash
npm install
cp config.example.json config.json
# edit config.json with your own mock/base URLs if you want to run locally
npx playwright test
```

Specs are **illustrative**. They run against placeholder hosts unless you point `config.json` at your own mock server.

## Layout

```text
tests/api/payment/*.spec.ts     # sample flows
src/repository/*.ts             # HTTP only
src/model/*.ts                  # Zod schemas
src/helper/shared/              # parseBody, expectHttpStatus
src/fixture.ts                  # Playwright test entry
config.example.json             # safe template (commit this)
config.json                     # local only (gitignored)
```

## Production experience (summary)

At Cinema XXI I build/maintain a larger private suite (~88 API specs) covering:

- Payment create flows (ticket / bundle / F&B)
- Negative suites (auth, validation, seat conflicts)
- Refund & revise outlet-sync style assertions
- Multi-database verification (PostgreSQL / MySQL)
- Member & genesis service checks
- Legacy regression during MX migration

Details: see portfolio page / `PORTFOLIO.md` (personal downloads folder), not this public sample.

## Safety

| Included | Excluded |
| --- | --- |
| Patterns, sample specs, Zod models | Real tokens, PINs, msisdn |
| Fake/example hosts | Internal IPs / staging URLs |
| Architecture notes | Full proprietary flow docs |
| `.gitignore` for secrets | Live DB connection strings |

## Contact

- Email: agunguntara4@gmail.com
- Phone: +62-815-4673-7079
- LinkedIn: [linkedin.com/in/agun-guntara-30](https://www.linkedin.com/in/agun-guntara-30/)
- Portfolio: open local `portfolio-agun-guntara/index.html`, or link this repo from LinkedIn Featured
