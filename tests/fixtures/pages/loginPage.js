
exports.loginPage = class loginPage{
    constructor(page){
        this.page = page;
        this.userInput= "Username";
        this.passwordInput= "Password";
        this.loginButton= "#login-button";
    }

    async goto(URL){
        await this.page.goto(URL);
    }

    async enterUsername(username){
        await this.page.getByPlaceholder(this.userInput).fill(username);
       }
       
       async enterPassword(password){
        await this.page.getByPlaceholder(this.passwordInput).fill(password);
    }

    async clickOnLogin(){
        await this.page.locator(this.loginButton).click();
    }
}
