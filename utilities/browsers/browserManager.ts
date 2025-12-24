
import { LaunchOptions, chromium, firefox, webkit } from 'playwright-core';
const options: LaunchOptions = {
    headless: false,

}

export const invokeBrowser = async () => {
    const browserType = process.env.BROWSER || 'chrome';

    switch (browserType) {
        case "chrome":
            return await chromium.launch(options);

        case "firefox":
            return await firefox.launch(options);

        case "webkit":
            return await webkit.launch(options);

        case "edge":
            return await chromium.launch({
                ...options,
                channel: 'msedge',
            });

        default:
            throw new Error("please select a valid browser !!!")
    }
}
