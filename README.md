# ABN AMRO Hypotheekberekening - Playwright Automation

Automatisering van de pagina voor maximale hypotheekberekening van ABN AMRO met behulp van Playwright.

## 🎯 Over Dit Project

Dit project is ontwikkeld om te verifiëren dat de [ABN AMRO Maximale Hypotheekberekening](https://www.abnamro.nl/nl/prive/hypotheken/maximale-hypotheek-berekenen-verder.html) pagina correct functioneert onder verschillende scenario's.

## 🛠️ Technologieën

- **Playwright** - End-to-end test automatisering
- **Node.js** - Runtime
- **TypeScript** - Type-safe testscenario's
- **Allure** - Test rapportage

## 📋 Testscenario's

### TC01: Basisberekening (Geen schulden)

- **Gebruiker:** Alleenstaand, 35 jaar, vast contract
- **Situatie:** Geen schulden, geen woning
- **Verwachting:** Maximale hypotheekberekening moet zichtbaar zijn

### TC02: Alle schulden aanwezig

- **Gebruiker:** Alleenstaand, 35 jaar, vast contract
- **Situatie:** DUO-schuld + leningen + alimentatiebetaling + eigendomsschuld
- **Verwachting:** Berekening inclusief alle schulden

### TC03: Huiseigenaar

- **Gebruiker:** Alleenstaand, 35 jaar, vast contract
- **Situatie:** Geen schulden, eigendom aanwezig
- **Verwachting:** Berekening op basis van huidige woningwaarde

### TC04: Binnenkort met pensioen

- **Gebruiker:** 62 jaar, vast contract
- **Situatie:** Geen schulden, geen woning
- **Verwachting:** Leeftijd moet in berekening worden meegenomen

## 🚀 Aan de slag

### Vereisten

- Node.js 18+
- npm of yarn

### Installatie

```bash
# Installeer afhankelijkheden
npm install

# Download Playwright browsers
npx playwright install
```

### Tests uitvoeren

```bash
# Run alle tests
npm test

# Run specifieke test file
npm test example.spec.ts

# Run in UI mode
npx playwright test --ui

# Debug mode
npx playwright test --debug
```

## 📊 Rapporten

### Allure Rapporten

```bash
# Tests uitvoeren en Allure rapport genereren
npm test

# Allure rapport openen
npx allure serve allure-results
```

### Playwright Rapporten

```bash
# Playwright HTML rapport openen
npx playwright show-report
```

## 📁 Projectstructuur

```
playwright_abn_amro/
├── e2e/                    # Testbestanden
│   └── example.spec.ts
├── pages/                  # Page Object Model
├── tests/                  # Aanvullende testbestanden
├── playwright.config.ts    # Playwright configuratie
├── package.json
├── .gitignore
└── README.md
```

## ⚙️ Configuratie

In het bestand `playwright.config.ts` kunnen de volgende instellingen worden aangepast:

- Browser selectie (Chromium, Firefox, WebKit)
- Test timeout waarden
- Retry beleid
- Parallelle uitvoeringsopties

## 🐛 Probleemoplossing

### Tests starten niet

```bash
# Download browsers opnieuw
npx playwright install --with-deps
```

### Timeout fouten

- Controleer uw netwerksnelheid
- Verifieer dat de website bereikbaar is
- Verhoog de timeout waarden in `playwright.config.ts`

## 📝 Tests schrijven

Nieuwe tests kunnen in de `e2e/` map worden toegevoegd met de extensie `.spec.ts`.

```typescript
import { test, expect } from "@playwright/test";

test("voorbeeld test", async ({ page }) => {
  await page.goto("https://www.abnamro.nl/...");
  // Test stappen
});
```

## 📦 Afhankelijkheden

- `@playwright/test` - Test framework
- `allure-playwright` - Allure rapportage

Zie `package.json` voor de volledige lijst.

## 👤 Auteur

Project: Test Automatisering

## 📄 Licentie

Dit project is gemaakt voor educatieve doeleinden.

---

**Laatst bijgewerkt:** juni 2025
