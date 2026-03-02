import { Given } from "@badeball/cypress-cucumber-preprocessor";

Given("I open the home page", () => {
  cy.visit("/");
});
