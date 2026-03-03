import { Page, FrameLocator, expect } from '@playwright/test';

export class Hypotheek_vastPage {

  readonly page: Page;
  readonly mainFrame: FrameLocator;
  readonly formFrame: FrameLocator;
  
  constructor(page: Page) {
    this.page = page;
    this.mainFrame = page.frameLocator('[id="215993"]');
    this.formFrame = page.frameLocator('[id="212927"]');
  }
  async goto() {
    await this.page.goto('https://www.abnamro.nl/nl/prive/hypotheken/maximale-hypotheek-berekenen.html');
  } 
  async verifyPageLoaded() {                
    await expect(this.page).toHaveURL(/hypotheek-berekenen/);
    await expect(this.page).toHaveTitle(/Hypotheek/);
    await expect(this.mainFrame.getByRole('button', { name: 'Reken verder' })).toBeVisible();
  }
  async acceptCookies() {
    const cookieButton = this.page.getByRole('button', { name: 'Niet akkoord' });
    await expect(cookieButton).toBeVisible({ timeout: 10000 });
    await cookieButton.click();
  
  }
  async clickRekenVerder() {
    await this.mainFrame.getByRole('button', { name: 'Reken verder' }).click();
    await expect(this.formFrame.getByRole('button', { name: 'Verder zonder inloggen' })).toBeVisible();
  }
  async clickVerderZonderInloggen() {
    await this.formFrame.getByRole('button', { name: 'Verder zonder inloggen' }).click();
    await expect(this.formFrame.getByRole('heading', { name: 'Koopt u alleen of samen?' })).toBeVisible();
  }

  async selectKoopAlleen() {
    await this.formFrame.locator('label').filter({ hasText: 'Ik koop alleen' }).click();
    await expect(this.formFrame.getByRole('heading', { name: 'Wat is uw leeftijd?' })).toBeVisible();
  }

  async fillAge(age: string) {
    await this.formFrame.locator('#age').fill(age);
    await this.formFrame.getByRole('button', { name: 'Ok, ga verder' }).click();
    await expect(this.formFrame.getByRole('heading', { name: 'Wat is uw werksituatie?' })).toBeVisible();
  }

  async selectWorkSituation_vast() {
  await this.formFrame.locator('button[aria-haspopup="listbox"]').click();
  await this.formFrame.getByRole('option', { name: "Vast contract" }).click();


  await this.formFrame.getByRole('button', { name: 'Ok, ga verder' }).click({ force: true });
  await expect(this.formFrame.getByRole('heading', { name: 'Wat is uw bruto inkomen per jaar?' })).toBeVisible();
}

  async fillJaarIncome_1(income: string) {
    await this.formFrame.getByRole('textbox', { name: 'Wat is uw bruto inkomen per' }).fill(income);
    await this.formFrame.getByRole('button', { name: 'Ok, ga verder' }).click();
    await expect(this.formFrame.getByRole('heading', { name: 'Heeft u een studieschuld?' })).toBeVisible();
  }
  async fillJaarIncome_2(income: string) {
    await this.formFrame.getByRole('textbox', { name: 'Wat is uw bruto inkomen per' }).fill(income);
    await this.formFrame.getByRole('button', { name: 'Ok, ga verder' }).click();
    await expect(this.formFrame.getByRole('heading', { name: 'Weet u wat straks het pensioeninkomen is?' })).toBeVisible();
  }

  async selectStudieschuld(option: 'Ja' | 'Nee', bedrag?: string) {
    await this.formFrame.locator('label').filter({ hasText: option }).first().click();
    
    if (option === 'Ja') {
      if (!bedrag) throw new Error('Bedrag is required when selecting "Ja" for studieschuld');
      await expect(this.formFrame.getByRole('heading', { name: 'Wat is uw DUO maandbedrag?' })).toBeVisible();
      await this.formFrame.getByRole('textbox', { name: 'Wat is uw DUO maandbedrag?' }).fill(bedrag);
      await this.formFrame.getByRole('button', { name: 'Ok, ga verder' }).click();
    }
    await expect(this.formFrame.getByRole('heading', { name: 'Heeft u leningen?' })).toBeVisible();
  }

  async selectLeningen(option: 'Ja' | 'Nee', bedrag?: string) {
    await this.formFrame.locator('label').filter({ hasText: option }).first().click();
    
    if (option === 'Ja') {
      if (!bedrag) throw new Error('Bedrag is required when selecting "Ja" for leningen');
      await expect(this.formFrame.getByRole('heading', { name: 'Wat kost u dat per maand?' })).toBeVisible();
      await this.formFrame.getByRole('textbox', { name: 'Wat kost u dat per maand?' }).fill(bedrag);
      await this.formFrame.getByRole('button', { name: 'Ok, ga verder' }).click();
    }
    await expect(this.formFrame.getByRole('heading', { name: 'Betaalt u alimentatie?' })).toBeVisible();
  }

  async selectAlimentatie(option: 'Ja' | 'Nee', bedrag?: string) {
    await this.formFrame.locator('label').filter({ hasText: option }).first().click(); //nee
    
    if (option === 'Ja') { 
      if (!bedrag) throw new Error('Bedrag is required when selecting "Ja" for alimentatie');
      await expect(this.formFrame.getByRole('heading', { name: 'Hoeveel per maand?' })).toBeVisible();
      await this.formFrame.getByRole('textbox', { name: 'Hoeveel per maand?' }).fill(bedrag);
      await this.formFrame.getByRole('button', { name: 'Ok, ga verder' }).click();
    }
    await expect(this.formFrame.getByRole('heading', { name: 'Heeft u al een koopwoning?' })).toBeVisible();
  }

  async selectKoopwoning(option: 'Ja' | 'Nee', waarde?: string, uitstaandeSchuld?: string) {
  await this.formFrame.locator('label').filter({ hasText: option }).first().click();
  
  if (option === 'Ja' && waarde) {
    await expect(this.formFrame.getByRole('heading', { name: 'Wat is uw koopwoning waard?' })).toBeVisible();
    await this.formFrame.getByRole('textbox', { name: 'Wat is uw koopwoning waard?' }).fill(waarde);
    await this.formFrame.getByRole('button', { name: 'Ok, ga verder' }).click();
    await this.page.waitForTimeout(1000);
    await expect(this.formFrame.getByRole('heading', { name: 'Hoe hoog is uw uitstaande hypotheekschuld?' })).toBeVisible();
    const schuldExists = await this.formFrame.getByRole('textbox', { name: 'Hoe hoog is uw uitstaande hypotheekschuld?' }).isVisible().catch(() => false);
    if (schuldExists) {
      await this.formFrame.getByRole('textbox', { name: 'Hoe hoog is uw uitstaande hypotheekschuld?' }).fill(uitstaandeSchuld || '0');
      await this.formFrame.getByRole('button', { name: 'Ok, ga verder' }).click();
    }
  }
   
  await this.page.waitForTimeout(3000);
  await  this.formFrame.getByRole('heading', { name: 'Hoeveel geld wilt u zelf inbrengen?' }).waitFor({ state: 'visible' });
 
}

  async selectPensioeninkomen(option: 'Nee' | 'Ja', pensioenBedrag?: string) {
    await this.formFrame.locator('label').filter({ hasText: option }).first().click();
    
    if (option === 'Ja') {
      if (!pensioenBedrag) throw new Error('Pensioen bedrag is required when selecting "Ja"');
      await expect(this.formFrame.getByRole('heading', { name: 'Wat is uw pensioeninkomen?' })).toBeVisible();
      await this.formFrame.getByRole('textbox', { name: 'Wat is uw pensioeninkomen?' }).fill(pensioenBedrag);
      await this.formFrame.getByRole('button', { name: 'Ok, ga verder' }).click();
    }
    await expect(this.formFrame.getByRole('heading', { name: 'Heeft u leningen?' })).toBeVisible();
  }

  async fillZelfInbreng(bedrag: string) {
    await this.formFrame.getByRole('textbox', { name: 'Hoeveel geld wilt u zelf' }).fill(bedrag);
    await this.formFrame.getByRole('button', { name: 'Ok, ga verder' }).click();
    await expect(this.formFrame.getByRole('heading', { name: 'Maximale hypotheek' })).toBeVisible();
    
  }
  async assertMaximaleHypotheek() {
    const heading = this.formFrame.getByRole('heading', { name: 'Maximale hypotheek' });
    await expect(heading).toBeVisible();
  }



   
}