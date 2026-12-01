describe('Test login functionality',() =>{

    it('verify login with valid username and password',()=>{
        cy.visit('https://the-internet.herokuapp.com/login')
        cy.get('[name="username"]').type('tomsmith')
        cy.get('[name="password"]').type('SuperSecretPassword!')
        cy.get('.fa').click()
    })
    it('login with valid username and invalid password',()=>{
        cy.visit('https://the-internet.herokuapp.com/login')
        cy.get('[name="username"]').type('tomsmith')
        cy.get('[name="password"]').type('SuperSecretPasswor!')
        cy.get('.fa').click()
    })
    it('login with invalid username and valid password',()=>{
        cy.visit('https://the-internet.herokuapp.com/login')
        cy.get('[name="username"]').type('tomsmit')
        cy.get('[name="password"]').type('SuperSecretPassword!')
        cy.get('.fa').click()
    })
    it('login with invalid username and invalid password',()=>{
        cy.visit('https://the-internet.herokuapp.com/login')
        cy.get('[name="username"]').type('tomsmit')
        cy.get('[name="password"]').type('SuperSecretPasswor!')
        cy.get('.fa').click()
    })
    
        
    
})