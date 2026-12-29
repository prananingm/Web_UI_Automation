
const { By } = require('selenium-webdriver');

class LoginPage {
    constructor(driver) {
        this.driver = driver;

        // Locator SauceDemo
        this.usernameInput = By.id('user-name');
        this.passwordInput = By.id('password');
        this.loginButton = By.id('login-button');
        this.errorMessage = By.css('[data-test="error"]');
    }

    // Fungsi delay
    async delay(seconds = 1) {
        await this.driver.sleep(seconds * 1000);
    }

    // Membuka halaman login
    async open() {
        await this.driver.get('https://www.saucedemo.com/');
        await this.delay(2);
    }

    // Mengisi username
    async inputUsername(username) {
        await this.delay(1);
        await this.driver.findElement(this.usernameInput).sendKeys(username);
        await this.delay(1);
    }

    // Mengisi password
    async inputPassword(password) {
        await this.delay(1);
        await this.driver.findElement(this.passwordInput).sendKeys(password);
        await this.delay(1);
    }

    // Klik tombol login
    async clickLogin() {
        await this.delay(1);
        await this.driver.findElement(this.loginButton).click();
        await this.delay(2);
    }

    // Mengambil pesan error
    async getErrorMessage() {
        const error = await this.driver.wait(
            async () => {
                const elements = await this.driver.findElements(this.errorMessage);
                return elements.length > 0 ? elements[0] : false;
            },
            10000
        );

        return await error.getText();
    }
}

module.exports = LoginPage;
