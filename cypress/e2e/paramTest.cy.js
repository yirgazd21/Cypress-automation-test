describe('Name of the group', () => {
  it("test case", () => {
    cy.visit("https://the-internet.herokuapp.com/login");
    cy.fixture('testData').then((user) => {
      cy.get('#username').type(user.username);
      cy.get('#password').type(user.password, { log: false });
      cy.get('button[type="submit"]').click();
    });
    cy.get('.button').should("contain.text", "Logout");
  });

  it("test case with fixture alias", () => {
    cy.visit("https://the-internet.herokuapp.com/login");
    cy.fixture('testData').as('userData');
    cy.get('@userData').then((user) => {
      cy.get('#username').type(user.username);
      cy.get('#password').type(user.password, { log: false });
      cy.get('button[type="submit"]').click();
    });
    cy.get('.button').should("contain.text", "Logout");
  });

  describe("login with beforeEach", () => {
    beforeEach(() => {
      cy.visit("https://the-internet.herokuapp.com/login");
      cy.fixture('testData').as('userData');
    });

    // Use regular function() instead of () => to access this.userData
    it("test case with beforeEach", function () {
      cy.get('#username').type(this.userData.username);
      cy.get('#password').type(this.userData.password, { log: false });
      cy.get('button[type="submit"]').click();
      cy.get('.button').should("contain.text", "Logout");
    });
  });
});
