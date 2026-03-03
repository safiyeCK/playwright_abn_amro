import { test, expect } from '@playwright/test';
import { faker } from '@faker-js/faker';

import { Hypotheek_tijdelijkPage } from '../../pages/hypotheek_tijdelijk.page';
import { Hypotheek_vastPage } from '../../pages/hypotheek_vast.page';
import { Hypotheek_uitzendkrachtPage } from '../../pages/hypotheek_uitzendkracht.page';

let hypotheek_vast_page: Hypotheek_vastPage;
let hypotheek_tijdelijk_page: Hypotheek_tijdelijkPage;
let hypotheek_uitzendkracht_page: Hypotheek_uitzendkrachtPage;
let randomIncome, randomStudieschuld, randomLeningen, randomAlimentatie, randomZelfInbreng, randomKoopwoningWaard, randomUitstaandeHypotheekschuld;

test.describe('Hypotheek Berekenen Uitzendkracht', () => {
  test.describe.configure({ mode: 'serial' });
  
  test.beforeEach(async ({ page }) => {
    hypotheek_vast_page = new Hypotheek_vastPage(page);
    hypotheek_tijdelijk_page = new Hypotheek_tijdelijkPage(page);
    hypotheek_uitzendkracht_page = new Hypotheek_uitzendkrachtPage(page);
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

test('TC01: Hypotheekberekening voor gebruiker => Alleen, 35 jaar, uitzendkracht-korter dan 1 jaar,afgelopen 3 jaar inkomsten, alle schulden,  koophuis', async ({ page }) => {
    await hypotheek_vast_page.clickRekenVerder();
    await hypotheek_vast_page.clickVerderZonderInloggen();
    await hypotheek_vast_page.selectKoopAlleen();
    await hypotheek_vast_page.fillAge('35');
    await hypotheek_uitzendkracht_page.selectWorkSituation_uitzendkracht();
    await hypotheek_uitzendkracht_page.selectUitzendkrachtKorterDanEenJaar()
    await hypotheek_tijdelijk_page.selectAfgelopenDrieJaarInkomsten('Ja');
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
  test('TC01: Hypotheekberekening voor gebruiker => Alleen, 35 jaar, uitzendkracht-korter dan 1 jaar afgelopen 3 jaar inkomsten, geen schulden, geen koophuis', async ({ page }) => {
    await hypotheek_vast_page.clickRekenVerder();
    await hypotheek_vast_page.clickVerderZonderInloggen();
    await hypotheek_vast_page.selectKoopAlleen();
    await hypotheek_vast_page.fillAge('35');
    await hypotheek_uitzendkracht_page.selectWorkSituation_uitzendkracht();
    await hypotheek_uitzendkracht_page.selectUitzendkrachtKorterDanEenJaar()
    await hypotheek_tijdelijk_page.selectAfgelopenDrieJaarInkomsten('Ja');
    await hypotheek_tijdelijk_page.fillBrutoJaarinkomenIn2022(randomIncome);
    await hypotheek_tijdelijk_page.fillBrutoJaarinkomenIn2023(randomIncome);
    await hypotheek_tijdelijk_page.fillBrutoJaarinkomenIn2024(randomIncome);
    await hypotheek_tijdelijk_page.fillBrutoJaarinkomenIn2025(randomIncome);
    await hypotheek_vast_page.selectStudieschuld("Nee");
    await hypotheek_vast_page.selectLeningen('Nee');
    await hypotheek_vast_page.selectAlimentatie('Nee');
    await hypotheek_vast_page.selectKoopwoning('Nee');
    await hypotheek_vast_page.fillZelfInbreng(randomZelfInbreng);
    await hypotheek_vast_page.assertMaximaleHypotheek()

  });
   test('TC03: Hypotheekberekening voor gebruiker => Alleen, 35 jaar, uitzendkracht-, geen afgelopen 3 jaar inkomsten, alle schulden, koophuis', async ({ page }) => {
    await hypotheek_vast_page.clickRekenVerder();
    await hypotheek_vast_page.clickVerderZonderInloggen();
    await hypotheek_vast_page.selectKoopAlleen();
    await hypotheek_vast_page.fillAge('35');
    await hypotheek_uitzendkracht_page.selectWorkSituation_uitzendkracht();
    await hypotheek_uitzendkracht_page.selectUitzendkrachtKorterDanEenJaar()
    await hypotheek_tijdelijk_page.selectAfgelopenDrieJaarInkomsten('Nee');
    await hypotheek_tijdelijk_page.fillGeschatteBrutoJaarinkomen(randomIncome);
    await hypotheek_vast_page.selectStudieschuld('Ja', randomStudieschuld);
    await hypotheek_vast_page.selectLeningen('Ja', randomLeningen);
    await hypotheek_vast_page.selectAlimentatie('Ja', randomAlimentatie);
    await hypotheek_vast_page.selectKoopwoning('Ja', randomKoopwoningWaard,randomUitstaandeHypotheekschuld);
    await hypotheek_vast_page.fillZelfInbreng(randomZelfInbreng);
    await hypotheek_vast_page.assertMaximaleHypotheek()

  });

  test('TC04: Hypotheekberekening voor gebruiker => Alleen, 35 jaar, uitzendkracht-tussen 1 en 3 jaar,geen perspektiefverklaring, afgelopen 3 jaar inkomsten, geen schulden, geen koophuis', async ({ page }) => {
    await hypotheek_vast_page.clickRekenVerder();
    await hypotheek_vast_page.clickVerderZonderInloggen();
    await hypotheek_vast_page.selectKoopAlleen();
    await hypotheek_vast_page.fillAge('35');
    await hypotheek_uitzendkracht_page.selectWorkSituation_uitzendkracht();
    await hypotheek_uitzendkracht_page.selectUitzendkrachtTussenEen_DrieJaar()
    await hypotheek_uitzendkracht_page.selectPerspectiefverklaring('Nee');
    await hypotheek_tijdelijk_page.fillBrutoJaarinkomenIn2022(randomIncome);
    await hypotheek_tijdelijk_page.fillBrutoJaarinkomenIn2023(randomIncome);
    await hypotheek_tijdelijk_page.fillBrutoJaarinkomenIn2024(randomIncome);
    await hypotheek_tijdelijk_page.fillBrutoJaarinkomenIn2025(randomIncome);
    await hypotheek_vast_page.selectStudieschuld("Nee");
    await hypotheek_vast_page.selectLeningen('Nee');
    await hypotheek_vast_page.selectAlimentatie('Nee');
    await hypotheek_vast_page.selectKoopwoning('Nee');
    await hypotheek_vast_page.fillZelfInbreng(randomZelfInbreng);
    await hypotheek_vast_page.assertMaximaleHypotheek()

  });
  test('TC05: Hypotheekberekening voor gebruiker => Alleen, 35 jaar, uitzendkracht-tussen 1 en 3 jaar,wel perspectiefverklaring, wel schulden, koophuis', async ({ page }) => {
    await hypotheek_vast_page.clickRekenVerder();
    await hypotheek_vast_page.clickVerderZonderInloggen();
    await hypotheek_vast_page.selectKoopAlleen();
    await hypotheek_vast_page.fillAge('35');
    await hypotheek_uitzendkracht_page.selectWorkSituation_uitzendkracht();
    await hypotheek_uitzendkracht_page.selectUitzendkrachtTussenEen_DrieJaar()
    await hypotheek_uitzendkracht_page.selectPerspectiefverklaring('Ja');
    await hypotheek_tijdelijk_page.fillGeschatteBrutoJaarinkomen(randomIncome);
    await hypotheek_vast_page.selectStudieschuld('Ja', randomStudieschuld);
    await hypotheek_vast_page.selectLeningen('Ja', randomLeningen);
    await hypotheek_vast_page.selectAlimentatie('Ja', randomAlimentatie);
    await hypotheek_vast_page.selectKoopwoning('Ja', randomKoopwoningWaard,randomUitstaandeHypotheekschuld);
    await hypotheek_vast_page.fillZelfInbreng(randomZelfInbreng);
    await hypotheek_vast_page.assertMaximaleHypotheek()

  });
 
  test('TC06: Hypotheekberekening voor gebruiker => Alleen, 35 jaar, uitzendkracht-langer dan drie jaar afgelopen 3 jaar inkomsten, geen schulden, geen koophuis', async ({ page }) => {
    await hypotheek_vast_page.clickRekenVerder();
    await hypotheek_vast_page.clickVerderZonderInloggen();
    await hypotheek_vast_page.selectKoopAlleen();
    await hypotheek_vast_page.fillAge('35');
    await hypotheek_uitzendkracht_page.selectWorkSituation_uitzendkracht();
    await hypotheek_uitzendkracht_page.selectUitzendkrachtLangerDanDrieJaar()
    await hypotheek_tijdelijk_page.fillBrutoJaarinkomenIn2022(randomIncome);
    await hypotheek_tijdelijk_page.fillBrutoJaarinkomenIn2023(randomIncome);
    await hypotheek_tijdelijk_page.fillBrutoJaarinkomenIn2024(randomIncome);
    await hypotheek_tijdelijk_page.fillBrutoJaarinkomenIn2025(randomIncome);
    await hypotheek_vast_page.selectStudieschuld("Nee");
    await hypotheek_vast_page.selectLeningen('Nee');
    await hypotheek_vast_page.selectAlimentatie('Nee');
    await hypotheek_vast_page.selectKoopwoning('Nee');
    await hypotheek_vast_page.fillZelfInbreng(randomZelfInbreng);
    await hypotheek_vast_page.assertMaximaleHypotheek()

  });

});  
