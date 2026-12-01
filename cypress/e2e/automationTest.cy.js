describe("checkbox and radio button test suite", () => {
  it.skip("checkbox and radio test case", () => {
    cy.visit("https://rahulshettyacademy.com/AutomationPractice/");
    cy.get('[name="checkBoxOption2"]').check().should("be.checked");
    cy.get('[name="checkBoxOption2"]').uncheck();
    // also we can use atribute like inpute type and othercy.get('[value="option2"]').check().should("be.checked");
    // cy.get('[value="option2"]').uncheck();
    cy.get("input[type='checkbox']").check();

    // radio button
    cy.get('[for="radio2"] > [name="radioButton"]').check().should("be.checked");
  });

  it.skip("Drop downo test case", () => {
    cy.visit("https://rahulshettyacademy.com/AutomationPractice/");
    cy.get("#dropdown-class-example")
      .select(1)  // "Option1" for by visible text    "option1" for bay value
      .should("have.value", "option1");
  });
  it.skip("alert automate", () => {
    cy.visit("https://the-internet.herokuapp.com/javascript_alerts");
    cy.contains('button', "Click for JS Alert").click();
    cy.on('window:alert', (message) => {
      expect(message).to.equal('I am a JS Alert')
    })
    cy.get('#result').should("contain.text", "You successfully clicked an alert")

  })

  it.skip("modal dialog test case", () => {
    cy.visit("https://qaautomationlabs.com/testing/window-popup-modal.php");
    cy.get('[data-testid="modal-open-success-btn"]').click();
    // cy.get(".modal-body").should("contain.text", "Modal Popup Body")
    cy.get('[data-testid="modal-success-body"] > p').should("contain.text", "Modal Popup Body");
  });

  it.skip("hover test case", () => {
    cy.visit("https://rahulshettyacademy.com/AutomationPractice/");
    cy.get('.menu-item').trigger('mouseover');
    cy.get('.dropdown-menu').should('be.visible');
    cy.get('.menu-item').trigger('mouseout');
  });

  it.skip("hover test case", () => {
    cy.visit("https://rahulshettyacademy.com/AutomationPractice/");

    // Hover over the Mouse Hover button to reveal the dropdown
    cy.get("#mousehover").trigger("mouseover");

    // Click the "Top" option inside the hover menu
    cy.get(".mouse-hover-content").invoke("show");  // from inspect get container class
    // cy.contains("a", "Top").click();
    cy.get('[href="#top"]').click()
    // Verify the page scrolled to the top (URL includes #top)
    cy.url().should("include", "#top");
  });

it("new tab or window", () => {
    cy.visit("https://rahulshettyacademy.com/AutomationPractice/");
    cy.get('#opentab')
        .invoke('removeAttr', 'target')
        .click();

    cy.origin("https://www.qaclickacademy.com", () => {
        cy.get('[class="text-3xl font-normal leading-1.3 mb-4"]')
            .should("contain.text", "What happened?");
    });
});

});
