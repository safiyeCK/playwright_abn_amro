import { Page, FrameLocator, expect } from '@playwright/test';

export class Hypotheek_tijdelijkPage  {
  readonly page: Page;
  readonly mainFrame: FrameLocator;
  readonly formFrame: FrameLocator;
  
  constructor(page: Page) {
    this.page = page;
    this.mainFrame = page.frameLocator('[id="215993"]');
    this.formFrame = page.frameLocator('[id="212927"]');
  }
  async selectWorkSituation_tijdelijk() {
    await this.formFrame.locator('button[aria-haspopup="listbox"]').click();
    await this.formFrame.getByRole('option', { name: "Tijdelijk contract" }).click();
    await this.formFrame.getByRole('button', { name: 'Ok, ga verder' }).click({ force: true });
    await expect(this.formFrame.getByRole('heading', { name: 'Heeft u een intentieverklaring?' })).toBeVisible();
  }

async selectIntentieverklaring(option: 'Ja' | 'Nee',) {
  await this.formFrame.locator('label').filter({ hasText: option }).first().click();
  if (option === 'Ja') { 
    await expect(this.formFrame.getByRole('heading', { name: 'Vul het geschatte bruto jaarinkomen in' })).toBeVisible();
  } else {
    await expect(this.formFrame.getByRole('heading', { name: 'Had u in de afgelopen 3 jaar ook inkomsten bij andere werkgevers?' })).toBeVisible();
  }
}
 
  async selectAfgelopenDrieJaarInkomsten(option: 'Ja' | 'Nee') {
  await this.formFrame.locator('label').filter({ hasText: option }).first().click();
  if (option === 'Ja') {
    await expect(this.formFrame.getByRole('heading', { name: 'Wat was uw bruto jaarinkomen in 2022?' })).toBeVisible();
  } else {
    await expect(this.formFrame.getByRole('heading', { name: 'Vul het geschatte bruto jaarinkomen in' })).toBeVisible();
  }
}
  
  async fillBrutoJaarinkomenIn2022(inkomen: string) {
    await this.formFrame.locator('#currency-input').fill(inkomen);
    await this.formFrame.getByRole('button', { name: 'Ok, ga verder' }).click();
    await expect(this.formFrame.getByRole('heading', { name: 'Wat was uw bruto jaarinkomen in 2023?' })).toBeVisible();
  }

  async fillBrutoJaarinkomenIn2023(inkomen: string) {
    await this.formFrame.locator('#currency-input').fill(inkomen);
    await this.formFrame.getByRole('button', { name: 'Ok, ga verder' }).click();
    await expect(this.formFrame.getByRole('heading', { name: 'Wat was uw bruto jaarinkomen in 2024?' })).toBeVisible();
  }
  async fillBrutoJaarinkomenIn2024(inkomen: string) {
    await this.formFrame.locator('#currency-input').fill(inkomen);
    await this.formFrame.getByRole('button', { name: 'Ok, ga verder' }).click();
    await expect(this.formFrame.locator('#step-input-title')).toBeVisible(); // ID maar niet de tekst
    await this.page.waitForTimeout(2000);  
  }

  async fillBrutoJaarinkomenIn2025(inkomen: string) {
    // await this.formFrame.getByRole('textbox', { name: 'Wat was uw bruto jaarinkomen in 2025?' }).locator('input').fill(inkomen);
    // await this.formFrame.getByRole('button', { name: 'Ok, ga verder' }).click();
    // await expect(this.formFrame.getByRole('heading', { name: 'Heeft u een studieschuld?' })).toBeVisible();

   await expect(this.page.locator('[id="212927"]').contentFrame().getByRole('heading', { name: 'Wat is uw bruto jaarinkomen' })).toBeVisible();
   await this.page.locator('[id="212927"]').contentFrame().getByRole('textbox', { name: 'Wat is uw bruto jaarinkomen' }).fill(inkomen);
    await this.page.locator('[id="212927"]').contentFrame().getByRole('button', { name: 'Ok, ga verder' }).click();
    await expect(this.formFrame.getByRole('heading', { name: 'Heeft u een studieschuld?' })).toBeVisible();

  }
  async fillBrutoJaarinkomenIn2025_2(inkomen: string) { //geen studieschuld
    // await this.formFrame.getByRole('textbox', { name: 'Wat was uw bruto jaarinkomen in 2025?' }).locator('input').fill(inkomen);
    // await this.formFrame.getByRole('button', { name: 'Ok, ga verder' }).click();
    // await expect(this.formFrame.getByRole('heading', { name: 'Heeft u een studieschuld?' })).toBeVisible();

   await expect(this.page.locator('[id="212927"]').contentFrame().getByRole('heading', { name: 'Wat is uw bruto jaarinkomen' })).toBeVisible();
   await this.page.locator('[id="212927"]').contentFrame().getByRole('textbox', { name: 'Wat is uw bruto jaarinkomen' }).fill(inkomen);
    await this.page.locator('[id="212927"]').contentFrame().getByRole('button', { name: 'Ok, ga verder' }).click();
    await expect(this.formFrame.getByRole('heading', { name: 'Weet u wat straks het pensioeninkomen is?' })).toBeVisible();
  }

  async fillGeschatteBrutoJaarinkomen(inkomen: string) {
    await this.formFrame.locator('#currency-input').fill(inkomen);
    await this.formFrame.getByRole('button', { name: 'Ok, ga verder' }).click();
    await this.page.waitForTimeout(2000);
    await expect(this.formFrame.getByRole('heading', { name: 'Heeft u een studieschuld?' })).toBeVisible(); 
  }
  async fillGeschatteBrutoJaarinkomen_2(inkomen: string) {
    await this.formFrame.locator('#currency-input').fill(inkomen);
    await this.formFrame.getByRole('button', { name: 'Ok, ga verder' }).click();
    await this.page.waitForTimeout(2000);
    await expect(this.formFrame.getByRole('heading', { name: 'Weet u wat straks het pensioeninkomen is?' })).toBeVisible();
    
    
  }
}