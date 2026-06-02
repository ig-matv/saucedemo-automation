
class cartPage{
  procurarItem(){
    cy.contains('Sauce Labs Backpack')
    .should('be.visible')
  }
  clicarEmAddToCart(){
    cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click()
  }
  validarQuantosItemsForamAdicionados(){
    cy.get('[data-test="shopping-cart-badge"]').should('have.text','1')
  }
  irParaOCarrinho(){
    cy.get('[data-test="shopping-cart-link"]').click()
  }
  validarRedirecionamento(){
    cy.url().should('eq', 'https://www.saucedemo.com/cart.html')
  }
  validarImage(){
    cy.get('[data-test="inventory-item-sauce-labs-backpack-img"]').first().should('have.attr','src').and('include','sauce-backpack')
  }

  adicionarAoCarrinho(){
    cy.contains('Sauce Labs Backpack')
    .should('be.visible')
    cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click()
  }
  removerDoCarrinho(){
    cy.get('[data-test="remove-sauce-labs-backpack"]').click()
    cy.get('[data-test="shopping-cart-badge"]').should('not.exist')
  }

}


export default new cartPage()