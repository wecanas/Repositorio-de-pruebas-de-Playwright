import 'dotenv/config';
import {Given, When, Then} from "@cucumber/cucumber";
import { expect } from "@playwright/test";
import { page } from "./Hooks";
import { LoginPage } from '../pages/loginPage';

let loginPage: LoginPage;


Given("Estoy en la pagina principal de login", async function () {
    loginPage = new LoginPage(page);
    const hostPage = process.env.FIRST_PAGE;
    await loginPage.navigateToLogin(hostPage as string);

});