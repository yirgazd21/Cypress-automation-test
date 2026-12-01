describe("Automating Tables and Frames and Using Fixtures forParameterized Testing", () => {

    it.skip("Web table test case", () => {
        cy.visit("https://rahulshettyacademy.com/AutomationPractice/");
        cy.get('[name="courses"] tbody tr').should("have.length", 11);

        cy.get('[name="courses"] tbody tr')
            .not(":first")
            .eq(0)
            .find("td")
            .eq(1)
            .should(
                "have.text",
                "Selenium Webdriver with Java Basics + Advanced + Interview Guide"
            );

        // Iterate through table rows
        cy.get('[name="courses"] tbody tr')
            .not(":first")
            .each(($row) => {
                cy.wrap($row).find("td").should("have.length", 3);
            });
    });

    it("Iframe test case", () => {
        cy.visit("https://rahulshettyacademy.com/AutomationPractice/");
        cy.frameLoaded("#courses-iframe");
        cy.iframe("#courses-iframe")
            .find("a")
            .contains("Courses")
            .click();
            //.should("contain.text", "Courses");
    });


})