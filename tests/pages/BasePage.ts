import { Page } from '@playwright/test';

export class BasePage {
protected page: Page;

 constructor(page: Page) {
    this.page = page;
  }

// Inicia la navegación a una URL específica
  async navigateTo(url: string): Promise<void> {
    if (!this.page) {
      throw new Error('Pagina no inicializada');
    }
    await this.page.goto(url);
  }

// Se asegura de que la página esté inicializada antes de usarla
  getPage(): Page {
    if (!this.page) {
      throw new Error('Pagina no inicializada');
    }
    return this.page;
  }

/* ======================En este punto se inician los comandos personalizados que se utilizaran para las pruebas correspondientes====================================================================*/


 // comando personalizado para llenar un campo de texto
  async fill(selector: string, text: string): Promise<void> {
    await this.page.fill(selector, text,);
  }

  // comando personalizado para hacer click en un elemento
  async click(selector: string): Promise<void> {
    await this.page.click(selector);
  }
  
  // Comando para validar los tesxtos en la página
  async expectText(selector: string, expectedText: string): Promise<void> {
    const actualText = await this.page.textContent(selector);
    if (actualText?.trim() !== expectedText) {
      throw new Error(`Mensaje esperado"${expectedText}" Mensaje recivido "${actualText?.trim()}"`);
    }
  }

  // Comando para seleccionar una opción de un dropdown
  async selectOptions(selector: string, value: string): Promise<void> {
    await this.page.selectOption(selector, value);
  }

  async waitForTimeout(timeout: number): Promise<void> {
    await this.page.waitForTimeout(timeout);
  }

}