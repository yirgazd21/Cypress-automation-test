describe('Name of the group', () => {
  it.skip("test case", () => {
    cy.visit("https://the-internet.herokuapp.com/login");
    cy.fixture('testData').then((user) => {
      cy.get('#username').type(user.username);
      cy.get('#password').type(user.password, { log: false });
      cy.get('button[type="submit"]').click();
    });
    cy.get('.button').should("contain.text", "Logout");
  });

  it.skip("test case with fixture alias", () => {
    cy.visit("https://the-internet.herokuapp.com/login");
    cy.fixture('testData').as('userData');
    cy.get('@userData').then((user) => {
      cy.get('#username').type(user.username);
      cy.get('#password').type(user.password, { log: false });
      cy.get('button[type="submit"]').click();
    });
    cy.get('.button').should("contain.text", "Logout");
  });

  // Use regular function() instead of () => to access this.userData
  it.skip("test case with beforeEach", function () {
    beforeEach(() => {
      cy.visit("https://the-internet.herokuapp.com/login");
      cy.fixture('testData').as('userData');
      cy.get('#username').type(this.userData.username);
      cy.get('#password').type(this.userData.password, { log: false });
      cy.get('button[type="submit"]').click();
      cy.get('.button').should("contain.text", "Logout");
    });
  });
  it('validates multiple login datasets', () => {
  cy.fixture('testData').then((users) => {
    users.forEach((user) => {
      cy.clearCookies();
      cy.visit('https://the-internet.herokuapp.com/login');

      cy.get('#username').clear().type(user.username);
      cy.get('#password').clear().type(user.password, { log: false });
      cy.get('button[type="submit"]').click();

      cy.get('#flash').should('contain.text', user.expected);
    });
  });
});
})