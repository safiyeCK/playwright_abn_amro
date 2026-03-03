import { test, expect } from '@playwright/test';
import { faker } from '@faker-js/faker';

import { Hypotheek_tijdelijkPage } from '../../pages/hypotheek_tijdelijk.page';
import { Hypotheek_vastPage } from '../../pages/hypotheek_vast.page';
import { Hypotheek_uitzendkrachtPage } from '../../pages/hypotheek_uitzendkracht.page';
import { Hypotheek_flexibelPage } from '../../pages/hypotheek_flexibel.page';

let hypotheek_vast_page: Hypotheek_vastPage;
let hypotheek_tijdelijk_page: Hypotheek_tijdelijkPage;
let hypotheek_uitzendkracht_page: Hypotheek_uitzendkrachtPage;
let hypotheek_flexibel_page: Hypotheek_flexibelPage;        
let randomIncome: string, randomStudieschuld: string, randomLeningen: string, randomAlimentatie: string, randomZelfInbreng: string, randomKoopwoningWaard: string, randomUitstaandeHypotheekschuld: string;

test.describe('Hypotheek Berekenen Flexibel', () => {
  test.describe.configure({ mode: 'serial' });
  
  test.beforeEach(async ({ page }) => {
    hypotheek_vast_page = new Hypotheek_vastPage(page);
    hypotheek_tijdelijk_page = new Hypotheek_tijdelijkPage(page);
    hypotheek_uitzendkracht_page = new Hypotheek_uitzendkrachtPage(page);
    hypotheek_flexibel_page = new Hypotheek_flexibelPage(page);
    
    await hypotheek_vast_page.goto();
    await hypotheek_vast_page.acceptCookies();
    await hypotheek_vast_page.verifyPageLoaded();

    randomIncome = faker.number.int({ min: 30000, max: 100000 }).toString();
    randomStudieschuld = faker.number.int({ min: 100, max: 2000 }).toString();
    randomLeningen = faker.number.int({ min: 1000, max: 20000 }).toString();
    randomAlimentatie = faker.number.int({ min: 100, max: 5000 }).toString();
    randomZelfInbreng = faker.number.int({ min: 15000, max: 80000 }).toString();
    randomKoopwoningWaard = faker.number.int({ min: 200000, max: 500000 }).toString();
    randomUitstaandeHypotheekschuld = faker.number.int({ min: 50000, max: 200000 }).toString();
  });

test('TC01: Hypotheekberekening voor gebruiker => Alleen, 35 jaar, flexibel, langer dan 2 jaar werken, afgelopen 3 jaar inkomsten, alle schulden,  koophuis', async ({ page }) => {
    await hypotheek_vast_page.clickRekenVerder();
    await hypotheek_vast_page.clickVerderZonderInloggen();
    await hypotheek_vast_page.selectKoopAlleen();
    await hypotheek_vast_page.fillAge('35');
    await hypotheek_flexibel_page.selectWorkSituation_flexibel();
    await hypotheek_flexibel_page.selectWerkenAlLangerDanTweeJaar('Ja');
    await hypotheek_tijdelijk_page.fillBrutoJaarinkomenIn2022(randomIncome);
    await hypotheek_tijdelijk_page.fillBrutoJaarinkomenIn2023(randomIncome);
    await hypotheek_tijdelijk_page.fillBrutoJaarinkomenIn2024(randomIncome);
    await hypotheek_tijdelijk_page.fillBrutoJaarinkomenIn2025(randomIncome);
    await hypotheek_vast_page.selectStudieschuld('Ja', randomStudieschuld);
    await hypotheek_vast_page.selectLeningen('Ja', randomLeningen);
    await hypotheek_vast_page.selectAlimentatie('Ja', randomAlimentatie);
    await hypotheek_vast_page.selectKoopwoning('Ja', randomKoopwoningWaard,randomUitstaandeHypotheekschuld);
    await hypotheek_vast_page.fillZelfInbreng(randomZelfInbreng);
    await hypotheek_vast_page.assertMaximaleHypotheek()
  });
  test('TC02: Hypotheekberekening voor gebruiker => Alleen, 35 jaar, flexibel, langer dan 2 jaar niet werken, afgelopen 3 jaar inkomsten, alle schulden,  koophuis', async ({ page }) => {
    await hypotheek_vast_page.clickRekenVerder();
    await hypotheek_vast_page.clickVerderZonderInloggen();
    await hypotheek_vast_page.selectKoopAlleen();
    await hypotheek_vast_page.fillAge('35');
    await hypotheek_flexibel_page.selectWorkSituation_flexibel();
    await hypotheek_flexibel_page.selectWerkenAlLangerDanTweeJaar('Nee');
    await hypotheek_tijdelijk_page.selectAfgelopenDrieJaarInkomsten('Ja');
    await hypotheek_tijdelijk_page.fillBrutoJaarinkomenIn2022(randomIncome);
    await hypotheek_tijdelijk_page.fillBrutoJaarinkomenIn2023(randomIncome);
    await hypotheek_tijdelijk_page.fillBrutoJaarinkomenIn2024(randomIncome);
    await hypotheek_tijdelijk_page.fillBrutoJaarinkomenIn2025(randomIncome);
    await hypotheek_vast_page.selectStudieschuld("Nee");
    await hypotheek_vast_page.selectLeningen("Nee");
    await hypotheek_vast_page.selectAlimentatie("Nee");
    await hypotheek_vast_page.selectKoopwoning('Ja', randomKoopwoningWaard,randomUitstaandeHypotheekschuld);
    await hypotheek_vast_page.fillZelfInbreng(randomZelfInbreng);
    await hypotheek_vast_page.assertMaximaleHypotheek()
  });
  test('TC03: Hypotheekberekening voor gebruiker => Alleen, 35 jaar, flexibel, langer dan 2 jaar niet werken, afgelopen 3 jaar inkomsten-nee, alle schulden,  koophuis', async ({ page }) => {
    await hypotheek_vast_page.clickRekenVerder();
    await hypotheek_vast_page.clickVerderZonderInloggen();
    await hypotheek_vast_page.selectKoopAlleen();
    await hypotheek_vast_page.fillAge('35');
    await hypotheek_flexibel_page.selectWorkSituation_flexibel();
    await hypotheek_flexibel_page.selectWerkenAlLangerDanTweeJaar('Nee');
    await hypotheek_tijdelijk_page.selectAfgelopenDrieJaarInkomsten('Nee');
    await hypotheek_tijdelijk_page.fillGeschatteBrutoJaarinkomen(randomIncome);
    await hypotheek_vast_page.selectStudieschuld('Ja', randomStudieschuld);
    await hypotheek_vast_page.selectLeningen('Ja', randomLeningen);
    await hypotheek_vast_page.selectAlimentatie('Ja', randomAlimentatie);
    await hypotheek_vast_page.selectKoopwoning('Ja', randomKoopwoningWaard,randomUitstaandeHypotheekschuld);
    await hypotheek_vast_page.fillZelfInbreng(randomZelfInbreng);
    await hypotheek_vast_page.assertMaximaleHypotheek()
  });

  test('TC04: Hypotheekberekening voor gebruiker => Alleen, 62 jaar, flexibel, langer dan 2 jaar werken-nee, afgelopen 3 jaar inkomsten-nee, Pensioeninkomen-ja,  alle schulden,  koophuis', async ({ page }) => {
    await hypotheek_vast_page.clickRekenVerder();
    await hypotheek_vast_page.clickVerderZonderInloggen();
    await hypotheek_vast_page.selectKoopAlleen();
    await hypotheek_vast_page.fillAge('62');
    await hypotheek_flexibel_page.selectWorkSituation_flexibel();
    await hypotheek_flexibel_page.selectWerkenAlLangerDanTweeJaar('Nee');
    await hypotheek_tijdelijk_page.selectAfgelopenDrieJaarInkomsten('Nee');
    await hypotheek_tijdelijk_page.fillGeschatteBrutoJaarinkomen_2(randomIncome);
    await hypotheek_vast_page.selectPensioeninkomen('Ja', randomIncome);
    await hypotheek_vast_page.selectLeningen('Ja', randomLeningen);
    await hypotheek_vast_page.selectAlimentatie('Ja', randomAlimentatie);
    await hypotheek_vast_page.selectKoopwoning('Ja', randomKoopwoningWaard,randomUitstaandeHypotheekschuld);
    await hypotheek_vast_page.fillZelfInbreng(randomZelfInbreng);
    await page.waitForTimeout(10000);
    await hypotheek_vast_page.assertMaximaleHypotheek()
    
    //Uw inkomen voldoet op dit moment niet om een hypotheek te krijgen.
  });
  test('TC05: Hypotheekberekening voor gebruiker => Alleen, 62 jaar, flexibel, langer dan 2 jaar werken-Ja,pensioeninkomen-ja , alle schulden,  koophuis', async ({ page }) => {
    await hypotheek_vast_page.clickRekenVerder();
    await hypotheek_vast_page.clickVerderZonderInloggen();
    await hypotheek_vast_page.selectKoopAlleen();
    await hypotheek_vast_page.fillAge('62');
    await hypotheek_flexibel_page.selectWorkSituation_flexibel();
    await hypotheek_flexibel_page.selectWerkenAlLangerDanTweeJaar('Ja');
    await hypotheek_tijdelijk_page.fillBrutoJaarinkomenIn2022(randomIncome);
    await hypotheek_tijdelijk_page.fillBrutoJaarinkomenIn2023(randomIncome);
    await hypotheek_tijdelijk_page.fillBrutoJaarinkomenIn2024(randomIncome);
    await hypotheek_tijdelijk_page.fillBrutoJaarinkomenIn2025_2(randomIncome);
    await hypotheek_vast_page.selectPensioeninkomen('Ja', randomIncome);
    await hypotheek_vast_page.selectLeningen('Ja', randomLeningen);
    await hypotheek_vast_page.selectAlimentatie('Ja', randomAlimentatie);
    await hypotheek_vast_page.selectKoopwoning('Ja', randomKoopwoningWaard,randomUitstaandeHypotheekschuld);
    await hypotheek_vast_page.fillZelfInbreng(randomZelfInbreng);
    await page.waitForTimeout(10000);
    await hypotheek_vast_page.assertMaximaleHypotheek()
  });
  test('TC06: Hypotheekberekening voor gebruiker => Alleen, 62 jaar, flexibel, langer dan 2 jaar werken-Ja,pensioeninkomen-ja , alle schulden,  koophuis', async ({ page }) => {
    await hypotheek_vast_page.clickRekenVerder();
    await hypotheek_vast_page.clickVerderZonderInloggen();
    await hypotheek_vast_page.selectKoopAlleen();
    await hypotheek_vast_page.fillAge('62');
    await hypotheek_flexibel_page.selectWorkSituation_flexibel();
    await hypotheek_flexibel_page.selectWerkenAlLangerDanTweeJaar('Nee');
    await hypotheek_tijdelijk_page.selectAfgelopenDrieJaarInkomsten('Nee');
    await hypotheek_tijdelijk_page.fillGeschatteBrutoJaarinkomen_2(randomIncome);
    await hypotheek_vast_page.selectPensioeninkomen('Ja', randomIncome);
    await hypotheek_vast_page.selectLeningen("Nee");
    await hypotheek_vast_page.selectAlimentatie("Nee");
    await hypotheek_vast_page.selectKoopwoning('Ja', randomKoopwoningWaard,randomUitstaandeHypotheekschuld);
    await hypotheek_vast_page.fillZelfInbreng(randomZelfInbreng);
    await page.waitForTimeout(10000);
    await hypotheek_vast_page.assertMaximaleHypotheek()
  });

});  
