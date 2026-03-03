import { test, expect } from '@playwright/test';
import { faker } from '@faker-js/faker';
import { Hypotheek_vastPage } from '../../pages/hypotheek_vast.page';

let hypotheek_vast_page: Hypotheek_vastPage;
let randomIncome: string, randomStudieschuld: string, randomLeningen: string, randomAlimentatie: string, randomZelfInbreng: string, randomKoopwoningWaard: string, randomUitstaandeHypotheekschuld: string;

test.describe('Hypotheek Berekenen vast contract', () => {
  test.describe.configure({ mode: 'serial' });

  test.beforeEach(async ({ page }) => {
    hypotheek_vast_page = new Hypotheek_vastPage(page);
    await hypotheek_vast_page.goto();
    await hypotheek_vast_page.acceptCookies();
    await hypotheek_vast_page.verifyPageLoaded();

    randomIncome = faker.number.int({ min: 30000, max: 50000 }).toString();
    randomStudieschuld = faker.number.int({ min: 100, max: 1000 }).toString();
    randomLeningen = faker.number.int({ min: 1000, max: 10000 }).toString();
    randomAlimentatie = faker.number.int({ min: 100, max: 1000 }).toString();
    randomZelfInbreng = faker.number.int({ min: 15000, max: 80000 }).toString();
    randomKoopwoningWaard = faker.number.int({ min: 200000, max: 500000 }).toString();
    randomUitstaandeHypotheekschuld = faker.number.int({ min: 50000, max: 200000 }).toString();
  });

  test('TC01: Hypotheekberekening voor gebruiker => Alleen, 35 jaar, vast contract, geen schulden, geen koophuis', async ({ page }) => {
    await hypotheek_vast_page.clickRekenVerder();
    await hypotheek_vast_page.clickVerderZonderInloggen();
    await hypotheek_vast_page.selectKoopAlleen();
    await hypotheek_vast_page.fillAge('35');
    await hypotheek_vast_page.selectWorkSituation_vast();
    await hypotheek_vast_page.fillJaarIncome_1(randomIncome);
    await hypotheek_vast_page.selectStudieschuld('Nee');
    await hypotheek_vast_page.selectLeningen('Nee');
    await hypotheek_vast_page.selectAlimentatie('Nee');
    await hypotheek_vast_page.selectKoopwoning('Nee');
    await hypotheek_vast_page.fillZelfInbreng(randomZelfInbreng);
    await hypotheek_vast_page.assertMaximaleHypotheek();
  });

  test('TC02: Hypotheekberekening voor gebruiker => Alleen, 35 jaar, vast contract, alle schulden, geen koophuis', async ({ page }) => {
    await hypotheek_vast_page.clickRekenVerder();
    await hypotheek_vast_page.clickVerderZonderInloggen();
    await hypotheek_vast_page.selectKoopAlleen();
    await hypotheek_vast_page.fillAge('35');
    await hypotheek_vast_page.selectWorkSituation_vast();
    await hypotheek_vast_page.fillJaarIncome_1(randomIncome);
    await hypotheek_vast_page.selectStudieschuld('Ja', randomStudieschuld);
    await hypotheek_vast_page.selectLeningen('Ja', randomLeningen);
    await hypotheek_vast_page.selectAlimentatie('Ja', randomAlimentatie);
    await hypotheek_vast_page.selectKoopwoning('Nee');
    await hypotheek_vast_page.fillZelfInbreng(randomZelfInbreng);
    await hypotheek_vast_page.assertMaximaleHypotheek();
  });

  test('TC03: Hypotheekberekening voor gebruiker => Alleen, 35 jaar, vast contract, geen schulden, wel een koophuis', async ({ page }) => {
    await hypotheek_vast_page.clickRekenVerder();
    await hypotheek_vast_page.clickVerderZonderInloggen();
    await hypotheek_vast_page.selectKoopAlleen();
    await hypotheek_vast_page.fillAge('35');
    await hypotheek_vast_page.selectWorkSituation_vast();
    await hypotheek_vast_page.fillJaarIncome_1(randomIncome);
    await hypotheek_vast_page.selectStudieschuld('Nee');
    await hypotheek_vast_page.selectLeningen('Nee');
    await hypotheek_vast_page.selectAlimentatie('Nee');
    await hypotheek_vast_page.selectKoopwoning('Ja', randomKoopwoningWaard, randomUitstaandeHypotheekschuld);
    await hypotheek_vast_page.fillZelfInbreng(randomZelfInbreng);
    await hypotheek_vast_page.assertMaximaleHypotheek();
  });

  test('TC04: Hypotheekberekening voor gebruiker => Alleen, 62 jaar, vast contract, geen schulden, geen koophuis', async ({ page }) => {
    await hypotheek_vast_page.clickRekenVerder();
    await hypotheek_vast_page.clickVerderZonderInloggen();
    await hypotheek_vast_page.selectKoopAlleen();
    await hypotheek_vast_page.fillAge('62');
    await hypotheek_vast_page.selectWorkSituation_vast();
    await hypotheek_vast_page.fillJaarIncome_2(randomIncome);
    await hypotheek_vast_page.selectPensioeninkomen('Nee');  
    await hypotheek_vast_page.selectLeningen('Nee');
    await hypotheek_vast_page.selectAlimentatie('Nee');
    await hypotheek_vast_page.selectKoopwoning('Nee');
    await hypotheek_vast_page.fillZelfInbreng(randomZelfInbreng);
    await hypotheek_vast_page.assertMaximaleHypotheek();
  });

  test('TC05: Hypotheekberekening voor gebruiker => Alleen, 62 jaar, vast contract, alle schulden, wel een koophuis', async ({ page }) => {
    await hypotheek_vast_page.clickRekenVerder();
    await hypotheek_vast_page.clickVerderZonderInloggen();
    await hypotheek_vast_page.selectKoopAlleen();
    await hypotheek_vast_page.fillAge('62');
    await hypotheek_vast_page.selectWorkSituation_vast();
    await hypotheek_vast_page.fillJaarIncome_2(randomIncome);
    await hypotheek_vast_page.selectPensioeninkomen('Nee');  
    await hypotheek_vast_page.selectLeningen('Ja', randomLeningen);
    await hypotheek_vast_page.selectAlimentatie('Ja', randomAlimentatie);
    await hypotheek_vast_page.selectKoopwoning('Ja', randomKoopwoningWaard, randomUitstaandeHypotheekschuld);
    await hypotheek_vast_page.fillZelfInbreng(randomZelfInbreng);
    await hypotheek_vast_page.assertMaximaleHypotheek();
  });

  test("TC06: Hypotheekberekening voor gebruiker => Alleen, 62 jaar, vast contract, wel pensioeninkomen, geen schulden, wel een koophuis", async ({ page }) => {
    await hypotheek_vast_page.clickRekenVerder();
    await hypotheek_vast_page.clickVerderZonderInloggen();
    await hypotheek_vast_page.selectKoopAlleen();
    await hypotheek_vast_page.fillAge('62');
    await hypotheek_vast_page.selectWorkSituation_vast();
    await hypotheek_vast_page.fillJaarIncome_2(randomIncome);
    await hypotheek_vast_page.selectPensioeninkomen('Ja', randomIncome);
    await hypotheek_vast_page.selectLeningen('Nee');
    await hypotheek_vast_page.selectAlimentatie('Nee');
    await hypotheek_vast_page.selectKoopwoning('Ja', randomKoopwoningWaard, randomUitstaandeHypotheekschuld);
    await hypotheek_vast_page.fillZelfInbreng(randomZelfInbreng);
    await hypotheek_vast_page.assertMaximaleHypotheek();
  });
});




// await page.getByRole('button', { name: 'I accept' }).click();
// await page.locator('[id="199002-container"]').getByRole('link', { name: 'Mortgage calculator' }).click();
// await page.locator('[id="216762"]').contentFrame().getByRole('button', { name: 'Continue calculation' }).click();
// await page.goto('https://www.abnamro.nl/en/personal/mortgages/mortgage-calculator/further-calculate-maximum-mortgage.html');