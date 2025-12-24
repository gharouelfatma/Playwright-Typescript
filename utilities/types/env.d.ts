export { };

declare global {
  namespace NodeJS {
    interface ProcessEnv {
      BROWSER: "chrome" | "firefox" | "webkit" | "edge";
      ENV: "isoprod" | "prod" | "qa";
      BASEURL: string;
      MAILAUSAUR_SERVER_ID: string;
      MAILAUSAUR_API_KEY: string;

    }
  }
}
