import loginPages from "../e2e/pages/loginPageTest";

const log = new loginPages();

describe("login test suite", () => {
  it("test case for login", () => {
    cy.fixture(loginTestData).then((users) => {
      users.forEach((user) => {
        log.visit()
        log.login(user.username, user.password)
      })
    })
  })
})
