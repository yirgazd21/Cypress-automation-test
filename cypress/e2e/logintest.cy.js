describe("Login to the Application", () => {
    it("Test login with valid credentials", () => {
        cy.visit("https://practicetestautomation.com/practice-test-login/")
        cy.get('#username').type('student')
        cy.get('#password').type('Password123')
        cy.get('#submit').click()
        cy.get('.post-title').should('have.text', 'Logged In Successfully')
    })
    it("Test login with  invalide  credentials", () => {
        cy.visit("https://practicetestautomation.com/practice-test-login/")
        cy.get('#username').type('wrongUser')
        cy.get('#password').type('Password123')
        cy.get('#submit').click()
        cy.get('#error').should('be.visible').and('contain.text', 'Your username is invalid!')
    })
})