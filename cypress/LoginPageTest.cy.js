class loginPages {
  visit() {
    return cy.visit("https://the-internet.herokuapp.com/login");
  }

  getUserName() {
    return cy.get("#username");
  }

  getPassword() {
    return cy.get("#password");
  }

  getSubmit() {
    return cy.get(".radius");
  }

  login(username, password) {
    this.getUserName().type(username);
    this.getPassword().type(password);
    this.getSubmit().click();
  }
}

export default loginPages;
