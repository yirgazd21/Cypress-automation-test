describe("Cypress Custom Commands, Hooks and Test Isolation", () => {

    it.skip("param testing command", () => {
        cy.loginTestMethod("erku", "123456")
    })

    it.skip("param testing with command and fixture combined case", () => {
        cy.fixture('testData').then((users) => {
            users.forEach((user) => {
                cy.clearCookies()
                cy.loginTestMethod(user.username, user.password)
                cy.get('#flash').should('contain.text', user.expected)
            })
        })
    })

    it.skip("login with options command", () => {
        // Use default values
        cy.loginWithOptions()
        cy.get('#flash').should('contain.text', 'You logged into a secure area!')

        // Override the default password
        cy.clearCookies()
        cy.loginWithOptions({ password: 'wrongpassword' })
        cy.get('#flash').should('contain.text', 'Your password is invalid!')
    })

    it.skip("child and dual custom commands", () => {
        cy.visit("https://the-internet.herokuapp.com/login")

        // Child command (requires a previous element subject)
        cy.get('#username').clearAndType('tomsmith')
        cy.get('#password').clearAndType('SuperSecretPassword!')
        cy.get('.radius').click()

        // Dual command used as a parent command
        cy.checkFlashMessage('You logged into a secure area!')

        // Dual command used as a child command
        cy.clearCookies()
        cy.loginWithOptions({ password: 'wrongpassword' })
        cy.get('#flash').checkFlashMessage('Your password is invalid!')
    })

})

describe.skip('Cypress Hooks', () => {
  before(() => {
    cy.log('Before all')
  })

  beforeEach(() => {
    cy.log('Before each')
  })

  afterEach(() => {
    cy.log('After each')
  })

  after(() => {
    cy.log('After all')
  })

  it('verifies the username field', () => {
    cy.log('Test case one')
  })
  it('verifies the password field', () => {
    cy.log('Test case 2')
  })
})

describe('Cypress Hooks with Real URL', () => {
  before(() => {
    cy.log('Before all: Starting Login Page test suite')
    console.log('Before all: Starting Login Page test suite')
  })

  beforeEach(() => {
    cy.visit('https://the-internet.herokuapp.com/login')
    cy.fixture('testData').as('users')
  })

  afterEach(() => {
    cy.clearCookies()
    cy.log('After each: Cleaned up cookies')
    console.log('After each: Cleaned up cookies')
  })

  after(() => {
    cy.log('After all: Login Page test suite finished')
    console.log('After all: Login Page test suite finished')
  })

  it('verifies the username field', function () {
    cy.get('#username')
      .should('be.visible')
      .and('be.enabled')
      .type(this.users[0].username)
      .should('have.value', this.users[0].username)
  })

  it('verifies the password field', function () {
    cy.get('#password')
      .should('be.visible')
      .and('have.attr', 'type', 'password')
      .type(this.users[0].password, { log: false })
      .should('have.value', this.users[0].password)
  })
})
