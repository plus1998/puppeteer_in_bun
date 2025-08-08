import puppeteer from "puppeteer-extra";
import stealth from "puppeteer-extra-plugin-stealth";
import type { Browser } from "puppeteer-core";

puppeteer.use(stealth());

/**
 * 获取浏览器启动配置
 */
async function getLaunchOptions() {
  const launchOptions: any = {
    headless: Bun.env.NODE_ENV === "development" ? false : true,
    args: ["--no-first-run", "--disable-extensions"],
    ignoreDefaultArgs: ["--enable-automation"],
  };

  // 根据平台设置不同的配置
  if (process.platform === "darwin" || process.platform === "win32") {
    launchOptions["channel"] = "chrome";
  } else if (process.platform === "linux") {
    // Docker 环境配置
    launchOptions["executablePath"] =
      "/home/pptruser/.cache/puppeteer/chrome/linux-137.0.7151.119/chrome-linux64/chrome";
    launchOptions.args.push(
      "--no-sandbox",
      "--disable-setuid-sandbox",
      "--disable-dev-shm-usage",
      "--disable-accelerated-2d-canvas",
      "--disable-gpu"
    );
  }

  return launchOptions;
}

// 创建新的上下文
const launchOptions = await getLaunchOptions();
const browser: Browser = await puppeteer.launch(launchOptions);
const page = await browser.newPage();

// 设置页面配置
await page.setViewport({ width: 1366, height: 768 });
await page.setUserAgent(
  "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36"
);

await page.goto("https://web.telegram.org/");