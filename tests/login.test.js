
const { Builder, By, until } = require('selenium-webdriver');
const { expect } = require('chai');
const LoginPage = require('../pages/loginPage');

describe('SauceDemo Login Automation Testing', function () {

    this.timeout(30000);

    let driver;
    let loginPage;

    // Membuka browser sebelum setiap test
    beforeEach(async function () {
        driver = await new Builder()
            .forBrowser('chrome')
            .build();

        loginPage = new LoginPage(driver);
        await loginPage.open();
    });

    // Menutup browser setelah setiap test
    afterEach(async function () {
        if (driver) {
            await driver.quit();
        }
    });

    // TC001 - Membuka halaman login
    it('TC001 - Membuka halaman login SauceDemo', async function () {

        const title = await driver.getTitle();

        expect(title).to.include('Swag Labs');
    });

    // TC002 - Login dengan username dan password valid
    it('TC002 - Login dengan username dan password valid', async function () {

        await loginPage.inputUsername('standard_user');
        await loginPage.inputPassword('secret_sauce');
        await loginPage.clickLogin();

        await driver.wait(
            until.elementLocated(By.className('inventory_list')),
            10000
        );

        const currentUrl = await driver.getCurrentUrl();

        expect(currentUrl).to.include('inventory.html');
    });

    // TC003 - Login dengan username salah
    it('TC003 - Login dengan username salah', async function () {

        await loginPage.inputUsername('wrong_user');
        await loginPage.inputPassword('secret_sauce');
        await loginPage.clickLogin();

        const message = await loginPage.getErrorMessage();

        expect(message).to.include(
            'Username and password do not match'
        );
    });

    // TC004 - Login dengan password salah
    it('TC004 - Login dengan password salah', async function () {

        await loginPage.inputUsername('standard_user');
        await loginPage.inputPassword('wrong_password');
        await loginPage.clickLogin();

        const message = await loginPage.getErrorMessage();

        expect(message).to.include(
            'Username and password do not match'
        );
    });

    // TC005 - Login tanpa mengisi username dan password
    it('TC005 - Login tanpa mengisi username dan password', async function () {

        await loginPage.clickLogin();

        const message = await loginPage.getErrorMessage();

        expect(message).to.include('Username is required');
    });

});
