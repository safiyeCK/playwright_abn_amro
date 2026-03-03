import { Page, FrameLocator, expect } from '@playwright/test';

export class Hypotheek_uitzendkrachtPage  {
  readonly page: Page;
  readonly mainFrame: FrameLocator;
  readonly formFrame: FrameLocator;
  
  constructor(page: Page) {
    this.page = page;
    this.mainFrame = page.frameLocator('[id="215993"]');
    this.formFrame = page.frameLocator('[id="212927"]');
  }
  async selectWorkSituation_uitzendkracht() {
    await this.formFrame.locator('button[aria-haspopup="listbox"]').click();
    await this.formFrame.getByRole('option', { name: "Uitzendkracht" }).click();
    await this.formFrame.getByRole('button', { name: 'Ok, ga verder' }).click({ force: true });
    await expect(this.formFrame.getByRole('heading', { name: 'Hoe lang bent u al uitzendkracht?' })).toBeVisible();
  }
    async selectUitzendkrachtKorterDanEenJaar() {
  await this.formFrame.getByRole('button', { name: 'Korter dan 1 jaar' }).click();
  await this.formFrame.getByRole('option', { name: 'Korter dan 1 jaar' }).click();
  await this.formFrame.getByRole('button', { name: 'Ok, ga verder' }).click({ force: true });
  
  await expect(this.formFrame.getByRole('heading', { name: 'Had u in de afgelopen 3 jaar ook inkomsten bij andere werkgevers?' })).toBeVisible();
}
 async selectUitzendkrachtTussenEen_DrieJaar() {
 await this.formFrame.getByRole('button', { name: 'Korter dan 1 jaar' }).click();
  await this.formFrame.getByRole('option', { name: 'Tussen 1 en 3 jaar' }).click();
  await this.formFrame.getByRole('button', { name: 'Ok, ga verder' }).click({ force: true });
  
  await expect(this.formFrame.getByRole('heading', { name: 'Heeft u een perspectiefverklaring?' })).toBeVisible();
}

 async selectPerspectiefverklaring(option: 'Ja' | 'Nee') {
  await this.formFrame.locator('label').filter({ hasText: option }).first().click();
  if (option === 'Ja') {
    await expect(this.formFrame.getByRole('heading', { name: 'Vul het geschatte bruto jaarinkomen in' })).toBeVisible();
  } else {
    await expect(this.formFrame.getByRole('heading', { name: 'Wat was uw bruto jaarinkomen in 2022?' })).toBeVisible();
  }
}
  async selectUitzendkrachtLangerDanDrieJaar() {
    await this.formFrame.getByRole('button', { name: 'Korter dan 1 jaar' }).click();
    await this.formFrame.getByRole('option', { name: 'Langer dan 3 jaar' }).click();
    await this.formFrame.getByRole('button', { name: 'Ok, ga verder' }).click({ force: true });

    await expect(this.formFrame.getByRole('heading', { name: 'Wat was uw bruto jaarinkomen in 2022?' })).toBeVisible();
  }

}