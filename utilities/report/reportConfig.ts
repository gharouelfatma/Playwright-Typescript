
const report = require("multiple-cucumber-html-reporter");

report.generate({
  jsonDir: "./test-results/multiple-reports",
  reportPath: "./",
  reportName: "Playwright Automation By Kimmich",
  pageTitle: "Parcours utilisateur Hirecue report",
  displayDuration: true,
  metadata: {
    browser: {
      name: "chrome",
      version: "125",
    },
    device: "Kimmich pc",
    platform: {
      name: "Windows",
      version: "10",
    },
  },
  customData: {
    title: "Run info",
    data: [
      { label: "Project", value: "Hirecue.com" },
      { label: "Release", value: "1.0.1" },
      { label: "Cycle", value: "Smoke Test 1.0.1" },

    ],
  },
});