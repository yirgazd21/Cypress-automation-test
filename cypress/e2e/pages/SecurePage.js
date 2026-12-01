class LoginPage {
 visit() {
 cy.visit('/login')
 }
 usernameField() {
 return cy.get('#username')
 }
 passwordField() {
 return cy.get('#password')
 }
 loginButton() {
 return cy.get('button[type="submit"]')
 }
 flashMessage() {
 return cy.get('#flash')
 }
 enterUsername(username) {
 this.usernameField()
 .clear()
 .type(username)
 }
 enterPassword(password) {
 this.passwordField()
 .clear()
 .type(password, { log: false })
 }
 clickLogin() {
 this.loginButton().click()
 }
 login(username, password) {
 this.enterUsername(username)
 this.enterPassword(password)
 this.clickLogin()
 }
}