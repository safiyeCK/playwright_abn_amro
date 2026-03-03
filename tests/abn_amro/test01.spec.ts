import{ test, expect} from '@playwright/test';
import {ai} from '@zerostep/playwright'
test.describe('test01', () => {
    test('test01', async ({ page }) => {
        await page.goto('https://www.abnamro.nl/');
        await expect(page).toHaveTitle('ABN AMRO Bank - Home');

        
    });
    test('test02', async ({ page }) => {
        await page.goto('https://www.abnamro.nl/');
        await expect(page).toHaveTitle('ABN AMRO Bank - Home');
        await page.getByRole('button', { name: 'Akkoord', exact: true }).click();
        await page.locator('[id="265906-container"]').getByRole('link', { name: 'Hypotheken' }).click();
        await page.locator('[id="268080-container"]').getByRole('link', { name: 'Hypotheek berekenen' }).click();
        await page.locator('[id="215993"]').contentFrame().getByRole('button', { name: 'Reken verder' }).click();
        await page.locator('[id="212927"]').contentFrame().getByRole('button', { name: 'Verder zonder inloggen' }).click();
        await page.locator('[id="212927"]').contentFrame().locator('label').filter({ hasText: 'Ik koop alleen' }).click();
        await page.locator('[id="212927"]').contentFrame().locator('#age').click();
        await page.locator('[id="212927"]').contentFrame().getByRole('button', { name: 'Ok, ga verder' }).click();
        await page.locator('[id="212927"]').contentFrame().locator('#age').click();
        await page.locator('[id="212927"]').contentFrame().locator('#age').fill('35');
        await page.locator('[id="212927"]').contentFrame().getByRole('button', { name: 'Ok, ga verder' }).click();
        await page.locator('[id="212927"]').contentFrame().getByRole('button', { name: 'Ok, ga verder' }).click();
        await page.locator('[id="212927"]').contentFrame().getByRole('button', { name: 'Vast contract' }).click();
        await page.locator('[id="212927"]').contentFrame().getByRole('option', { name: 'Vast contract' }).click();
        await page.locator('[id="212927"]').contentFrame().getByRole('button', { name: 'Ok, ga verder' }).click();
        
    });
});
