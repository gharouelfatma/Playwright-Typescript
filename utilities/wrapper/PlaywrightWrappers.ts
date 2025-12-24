import { Page } from "@playwright/test";
import * as path from "path";
import * as XLSX from 'xlsx';
import { pageFixture } from "../../hooks/pageFixture";
export default class PlaywrightWrapper {
  constructor(private page: Page) { }

  async goto(url: string) {
    await pageFixture.page.goto(url, {
      waitUntil: "domcontentloaded",
    });

  }

  private updateExcelFile(filePath: string, key: string, newValue: string): void {
    const workbook = XLSX.readFile(filePath);
    const sheetName = workbook.SheetNames[0];
    const worksheet = workbook.Sheets[sheetName];

    const data: any[][] = XLSX.utils.sheet_to_json(worksheet, { header: 1 });

    for (let i = 0; i < data.length; i++) {
      const cellValue = data[i][0];
      if (typeof cellValue === 'string' && cellValue === key) {
        data[i][0] = newValue;
      }
    }
    const newWorksheet = XLSX.utils.aoa_to_sheet(data);
    workbook.Sheets[sheetName] = newWorksheet;
    XLSX.writeFile(workbook, filePath);
  }
  async getLastValueInColumnA(filePath: string): Promise<string> {
    const workbook = XLSX.readFile(filePath);
    const sheetName = workbook.SheetNames[0];
    const worksheet = workbook.Sheets[sheetName];
    const data: any[][] = XLSX.utils.sheet_to_json(worksheet, { header: 1 });

    // Récupérer le contenu de la colonne A
    const columnA = data.map((row) => row[0]);

    // Récupérer la dernière valeur de la colonne A
    const lastValue = columnA[columnA.length - 1];

    return lastValue;
  }
  async uploadCustomizedFile(locator: string, fileName: string, updates: { key: string, newValue: string }[] = []) {
    const absoluteFilePath = path.join(
      __dirname,
      "..",
      "..",
      "files",
      "testFiles",
      fileName
    );

    for (const update of updates) {
      this.updateExcelFile(absoluteFilePath, update.key, update.newValue);
    }

    await pageFixture.page.locator(locator).setInputFiles([absoluteFilePath]);
  }

  async uploadFile(locator: string, fileName: string) {
    const absoluteFilePath = path.join(
      __dirname,
      "..",
      "..",
      "..",
      "src",
      "files",
      "testFiles",
      fileName
    );

    await pageFixture.page.locator(locator).setInputFiles([absoluteFilePath]);
  }
  async uploadFiles(locator: string, filePaths: string[]) {
    // Verify if each path in filePaths is absolute and only set the input files if all are valid paths
    const verifiedPaths = filePaths.map(filePath =>
      path.isAbsolute(filePath) ? filePath : path.resolve(filePath)
    );

    await pageFixture.page.locator(locator).setInputFiles(verifiedPaths);
  }



  async waitForSelector(selector, options = { timeout: 30000 }) {
    try {
      await this.page.waitForSelector(selector, options);
      console.log(`Selector ${selector} is visible on the page.`);
    } catch (error) {
      throw new Error(`Selector ${selector} was not found within the timeout period.`);
    }
  }

  async waitAndClick(locator: string) {
    const element = pageFixture.page.locator(locator);
    await element.waitFor({
      state: "visible"

    });
    await element.click();

  }

  //==================================update click and wait end==============//

  async waitAndFill(locator: string, text: string) {
    const element = pageFixture.page.locator(locator);
    await element.waitFor({
      state: "visible",
    });
    await element.fill(text);
  }
  async waitAndFillNumberType(locator: string, number: number) {
    const element = pageFixture.page.locator(locator);
    await element.waitFor({
      state: "visible",
    });
    await element.fill(number.toString());
  }



  async selectDropDownOption(locator: string, option: string) {
    const dropdown = pageFixture.page.locator(locator);
    await dropdown.waitFor({
      state: "visible",
    });
    await dropdown.selectOption(option);
  }
}
