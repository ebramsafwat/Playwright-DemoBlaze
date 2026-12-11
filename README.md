# Demoblaze E2E (Playwright + TypeScript)

## Setup
```bash
npm install
npx playwright install
```

## Run Tests

```bash
npx playwright test
```

## View Report

```bash
npx playwright show-report
```

## Run
| Command | What it does |
|---|---|
| `npm test` | كل التستات (headless) |
| `npm run test:headed` | مع فتح المتصفح |
| `npm run test:ui` | Playwright UI mode |
| `npm run test:e2e` | السيناريو الكامل (Sign up → Login → Laptops → Sony vaio i7 → Cart → Order) |
| `npm run test:signup` / `login` / `laptops` / `product` / `cart` / `order` | كل جزئية لوحدها |
| `npm run report` | تقرير HTML |

## Structure
```
playwright.config.ts
src/
  data/
    test-data.ts            # بيانات الاختبار والمستخدمين
  fixtures/
    test-fixtures.ts        # Fixtures وتهيئة الصفحة المشتركة
  pages/
    base-page.ts            # Base Page Object
    home-page.ts
    auth-page.ts
    product-page.ts
    cart-page.ts
  support/
    dialog.ts               # التعامل الموحد مع JavaScript dialogs
tests/
  helpers.ts                  # Compatibility helpers مبني على الـ Page Objects
  demoblaze.e2e.spec.ts       # السيناريو الكامل End-to-End
  01-signup.spec.ts           # TC-SU-01..06
  02-login.spec.ts            # TC-LG-01..06
  03-laptops.spec.ts          # TC-LP-01..05
  04-product.spec.ts          # TC-PD-01..05
  05-cart.spec.ts             # TC-CT-01..06
  06-place-order.spec.ts      # TC-OR-01..07
```

## Notes
- كل تست بيشتغل في browser context جديد (cart فاضي في كل مرة).
- الـ JS alerts بتتعامل معاها `expectAlert` + في safety-net في `setupPage`.
- لو الموقع بطيء/بيقطع: زوّد `retries` أو قلّل `workers` في `playwright.config.ts`.
