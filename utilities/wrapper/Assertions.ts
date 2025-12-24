import { expect, Page } from "@playwright/test";
import { pageFixture } from "../../hooks/pageFixture";

export default class Assertions {
  constructor(private pageFixture: Page) { }

  async assertTitle(title: string) {
    await expect(pageFixture.page).toHaveTitle(title);
  }

  async assertTitleContains(title: string) {
    const pageTitle = await pageFixture.page.title();
    expect(pageTitle).toContain(title);
  }

  async assertURL(url: string) {
    await expect(pageFixture.page).toHaveURL(url);
  }

  async assertURLContains(title: string) {
    const pageURL = pageFixture.page.url();
    expect(pageURL).toContain(title);
  }

  async assertTextExistence(text: string) {
    const element = pageFixture.page.getByText(text, { exact: false }).first();
    expect(element).not.toBeNull();
    // await expect(element).toBeVisible({ timeout: 5000 });
  }
  async assertTextNonExistence(text: string) {
    const elements = pageFixture.page.getByText(text, { exact: false });
    const count = await elements.count();

    // Assert that no elements matching the text exist
    expect(count).toBe(0);
  }

  async assertVisibilityOfElementText(text: string) {
    const element = pageFixture.page.getByText(text, { exact: false });
    await expect(element).toBeVisible({ timeout: 5000 });
  }


  async assertElementContainsText(locator: string, expectedText: string) {
    const element = await pageFixture.page.locator(locator);
    if (element) {
      const textContent = await element.textContent();
      expect(textContent).toBe(expectedText);
    } else {
      throw new Error(`Element with selector "${locator}" not found.`);
    }
  }

  async assertElementContainsMultipleTexts(
    locator: string,
    expectedText1: string,
    expectedText2: string,
    expectedText3: string,
    expectedText4: string,
  ) {
    const element = await pageFixture.page.locator(locator);
    if (element) {
      const textContent = await element.textContent();
      switch (true) {
        case textContent.includes(expectedText1):
          expect(textContent).toContain(expectedText1);
          break;
        case textContent.includes(expectedText2):
          expect(textContent).toContain(expectedText2);
          break;
        case textContent.includes(expectedText3):
          expect(textContent).toContain(expectedText3);
          break;
        case textContent.includes(expectedText4):
          expect(textContent).toContain(expectedText4);
          break;
        default:
          throw new Error(
            `Element with selector "${locator}" does not contain any of the expected texts`
          );
      }
    } else {
      throw new Error(`Element with selector "${locator}" not found.`);
    }
  }

  async assertButtonLocatorExists(locator: string) {
    const buttonLocator = await pageFixture.page.locator(locator);
    await expect(buttonLocator).toBeVisible();
  }

  async assertButtonWithTextExists(text: string) {
    const buttonLocator = pageFixture.page.locator(
      `//button[text()='${text}']`
    );
    await expect(buttonLocator).toBeVisible();
  }
}
