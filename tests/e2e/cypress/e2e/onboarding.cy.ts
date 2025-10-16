/**
 * Cypress E2E Test - Onboarding Flow
 * Tests complete user journey: register → questionnaire → plan generation
 */

describe('Onboarding Flow', () => {
  const testUser = {
    email: `test${Date.now()}@example.com`,
    password: 'SecurePass123!',
    name: 'Test User',
  };

  beforeEach(() => {
    cy.visit('http://localhost:5173');
  });

  it('should complete full onboarding flow', () => {
    // 1. Registration
    cy.contains('Inscription').click();
    cy.get('input[type="text"]').type(testUser.name);
    cy.get('input[type="email"]').type(testUser.email);
    cy.get('input[type="password"]').type(testUser.password);
    cy.get('button[type="submit"]').click();

    // 2. Consent (onboarding)
    cy.url().should('include', '/onboarding');
    cy.contains('Consentement').should('be.visible');
    cy.get('input[type="checkbox"]').first().check();
    cy.contains('Suivant').click();

    // 3. PHQ-9 Questionnaire
    cy.contains('PHQ-9').should('be.visible');
    // Select answers (simplified)
    for (let i = 0; i < 9; i++) {
      cy.get(`input[name="phq9-${i}"]`).first().check();
    }
    cy.contains('Suivant').click();

    // 4. WHO-5 Questionnaire
    cy.contains('WHO-5').should('be.visible');
    for (let i = 0; i < 5; i++) {
      cy.get(`input[name="who5-${i}"]`).first().check();
    }
    cy.contains('Terminer').click();

    // 5. Plan Generation
    cy.url().should('include', '/dashboard', { timeout: 10000 });
    cy.contains('Tableau de bord').should('be.visible');

    // 6. Verify plan exists
    cy.contains('Mon plan').click();
    cy.url().should('include', '/nutrition');
    cy.contains('plan nutritionnel', { matchCase: false }).should('be.visible');
  });

  it('should show critical alert for high PHQ-9 score', () => {
    // Login first
    cy.visit('http://localhost:5173/login');
    cy.get('input[type="email"]').type('camille@example.test');
    cy.get('input[type="password"]').type('Password123!');
    cy.get('button[type="submit"]').click();

    // Navigate to mood check-in
    cy.contains('Check-in').click();

    // Fill PHQ-9 with high scores (all 3s = score of 27)
    for (let i = 0; i < 9; i++) {
      cy.get(`input[value="3"]`).eq(i).check();
    }
    cy.contains('Soumettre').click();

    // Verify critical alert
    cy.contains('alerte', { matchCase: false }).should('be.visible');
    cy.contains('professionnel', { matchCase: false }).should('be.visible');
    cy.contains('3114').should('be.visible'); // Crisis hotline
  });
});
