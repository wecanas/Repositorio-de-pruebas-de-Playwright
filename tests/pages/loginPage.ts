import {BasePage} from "./BasePage";

export class LoginPage extends BasePage {

    async navigateToLogin(hostPage: string): Promise<void> {
    await this.navigateTo(hostPage);
}




}