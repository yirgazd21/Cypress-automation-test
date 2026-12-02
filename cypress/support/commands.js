// ***********************************************
// This example commands.js shows you how to
// create various custom commands and overwrite
// existing commands.
//
// For more comprehensive examples of custom
// commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************
//
//
// -- This is a parent command --
// Cypress.Commands.add('login', (email, password) => { ... })

Cypress.Commands.add('loginTestMethod', (username, password) => {
  cy.visit("https://the-internet.herokuapp.com/login")
  cy.get("#username").type(username)
  cy.get("#password").type(password)
  cy.get(".radius").click();
})

Cypress.Commands.add('loginWithOptions', (options = {}) => {
  const {
    username = 'tomsmith',
    password = 'SuperSecretPassword!'
  } = options

  return cy.loginTestMethod(username, password)
})


//
//
// -- This is a child command --
// Cypress.Commands.add('drag', { prevSubject: 'element'}, (subject, options) => { ... })
Cypress.Commands.add('clearAndType', { prevSubject: 'element' }, (subject, text) => {
  return cy.wrap(subject).clear().type(text)
})
//
//
// -- This is a dual command --
// Cypress.Commands.add('dismiss', { prevSubject: 'optional'}, (subject, options) => { ... })
Cypress.Commands.add('checkFlashMessage', { prevSubject: 'optional' }, (subject, expectedText) => {
  if (subject) {
    return cy.wrap(subject).should('be.visible').and('contain.text', expectedText)
  }
  return cy.get('#flash').should('be.visible').and('contain.text', expectedText)
})
//
//
// -- This will overwrite an existing command --
// Cypress.Commands.overwrite('visit', (originalFn, url, options) => { ... })