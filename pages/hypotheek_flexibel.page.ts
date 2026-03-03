import { Page, FrameLocator, expect } from '@playwright/test';

export class Hypotheek_flexibelPage  {
  readonly page: Page;
  readonly mainFrame: FrameLocator;
  readonly formFrame: FrameLocator;
  
  constructor(page: Page) {
    this.page = page;
    this.mainFrame = page.frameLocator('[id="215993"]');
    this.formFrame = page.frameLocator('[id="212927"]');
  }
  async selectWorkSituation_flexibel() {
    await this.formFrame.locator('button[aria-haspopup="listbox"]').click();
    await this.formFrame.getByRole('option', { name: "Flexibel" }).click();
    await this.formFrame.getByRole('button', { name: 'Ok, ga verder' }).click({ force: true });
    await expect(this.formFrame.getByRole('heading', { name: 'Werkt u al langer dan 2 jaar?' })).toBeVisible();
  }

  async selectWerkenAlLangerDanTweeJaar(option: 'Ja' | 'Nee') {
    await this.formFrame.locator('label').filter({ hasText: option }).first().click();
    if (option === 'Ja') {
      await expect(this.formFrame.getByRole('heading', { name: 'Wat was uw bruto jaarinkomen in 2022?' })).toBeVisible();
    } else {
      await expect(this.formFrame.getByRole('heading', { name: 'Had u in de afgelopen 3 jaar ook inkomsten bij andere werkgevers?' })).toBeVisible();
    }
    }

}