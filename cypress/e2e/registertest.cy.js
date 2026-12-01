describe('Registration functionality test', () => {

    it('verify user can register with valid credentials', () => {
        cy.visit('https://rahulshettyacademy.com/angularpractice/')
        cy.get(':nth-child(1) > [name="name"]').type('abebe')
        cy.get('[name="email"]').type('abebe@gmail.com')
        cy.get('#exampleInputPassword1').type('12345678')
        cy.get('#exampleCheck1').check().should('be.checked')
        cy.get('#exampleFormControlSelect1').select('Female')
        cy.get(':nth-child(2) > [name="inlineRadioOptions"]').check().should('be.checked')
        cy.get('[name="bday"]').type('2026-10-23').should('have.value','2026-10-23')
        cy.get('.btn').click()
        cy.get('.alert').should('contain', 'Success')
    });
    
});