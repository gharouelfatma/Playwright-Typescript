import { expect, Page } from "@playwright/test";
import PlaywrightWrapper from "../../utilities/wrapper/PlaywrightWrappers";
import Assertions from "../../utilities/wrapper/Assertions";
import { pageFixture } from "../../hooks/pageFixture";

export default class BaseClass {
  protected playwrightWrapper: PlaywrightWrapper;
  protected assertions: Assertions;

  constructor(protected page: Page) {
    this.page = page;
    this.playwrightWrapper = new PlaywrightWrapper(page);
    this.assertions = new Assertions(page);
  }
  async createPopupDownloadPromise() {
    const popupPromise = pageFixture.page.waitForEvent("popup");
    await expect(
      pageFixture.page.getByRole("button", { name: "I understand" })
    ).toBeVisible();
    await pageFixture.page.getByRole("button", { name: "I understand" }).click();
  }
  async closePopupDownload() {
    const popupPromise = pageFixture.page.waitForEvent("popup");
    await expect(
      pageFixture.page.getByRole("button", { name: "Close" })
    ).toBeVisible();
    await pageFixture.page.getByRole("button", { name: "Close" }).click();
  }
}
