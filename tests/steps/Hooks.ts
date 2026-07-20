// steps/hooks.ts
import { Before, After, BeforeAll, AfterAll } from '@cucumber/cucumber';
import { chromium, Browser, BrowserContext, Page } from '@playwright/test';

let browser: Browser;
export let page: Page; // Exportamos para que los steps la usen

BeforeAll(async () => {
    browser = await chromium.launch({ headless: true });
});

Before(async function() {
    const context = await browser.newContext();
    page = await context.newPage(); // AQUÍ se abre la única página
});

After(async function() {
    await page.close(); // Cerramos solo la pestaña para limpiar sesión
});

AfterAll(async () => {
    await browser.close();
});