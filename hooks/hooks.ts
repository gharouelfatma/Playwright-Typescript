import "reflect-metadata";
import {BeforeAll,AfterAll,AfterStep,Status,Before, After,} from "@cucumber/cucumber"; 
import { Browser, BrowserContext } from "@playwright/test";
import { pageFixture } from "./pageFixture";
import { invokeBrowser } from "../utilities/browsers/browserManager";
import { getEnv } from "../utilities/env/env";
import { createLogger } from "winston";
import { loggerProperties } from "../utilities/logger/loggerConfig";
import LogoutSection from "../pages/pageObject/LogoutSection";

/*************************************************************************** */
let browser: Browser;
let context: BrowserContext;

BeforeAll(async function () {
  getEnv();
  browser = await invokeBrowser();
  context = await browser.newContext({
    //storageState:"src/utilities/authentication/superAdmin.json",
    recordVideo: {
      dir: "test-results/videos",
      // Set HD video resolution
      size: {
        width: 1920,
        height: 1080, 
      },
    },
    /*
    //full-screen dimensions
    viewport: {
      width: 1920,
      height: 1080, 
    },
    */
  });
  const page = await context.newPage();
  pageFixture.page = page;
  await pageFixture.page.waitForLoadState('load');
});
Before(async function ({ pickle }) {
  
  const scenarioName = pickle.name + "-" + pickle.id;
  pageFixture.logger = createLogger(loggerProperties(scenarioName));
  console.log(`Scenario name: ${scenarioName}`);
});

AfterStep(async function ({ pickle, result }) {
  try {
    if (result.status === Status.FAILED) {
      const screenshot = await pageFixture.page.screenshot({
        path: `./test-results/screenshots/${pickle.name}-${Date.now()}.png`,
        type: "png",
      });
      await this.attach(screenshot, "image/png");
      console.log("Screenshot captured and attached to the report.");
    } else {
      console.log("Test step in progress ... No screenshot captured.");
    }
  } catch (error) {
    console.error("Error capturing or attaching screenshot:", error);
  }
});

After(async function () {
  console.log("After hook running...");
});

AfterAll(async function () {
  if (pageFixture.page) {
    await pageFixture.page.close();
  }
  if (context) {
    await context.close();
  }

  if (browser) {
    await browser.close();
  }
  if (pageFixture.logger) {
    await pageFixture.logger.close();
  }
});
