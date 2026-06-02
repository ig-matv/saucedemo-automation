

class loginPage{
    acessar(){
        cy.visit('https://www.saucedemo.com/')
    }

    preencherDados(usuario, senha){
        if(usuario){
             cy.get('[data-test="username"]').type(usuario)
        }
        if(senha){
            cy.get('[data-test="password"]').type(senha)
        }
    }

    realizarLogin(){
        cy.get('[data-test="login-button"]').click()
    }

    validarUrl(){
        cy.url().should('eq','https://www.saucedemo.com/inventory.html')
    }

    loginCompleto(usuario, senha){

        if(usuario){
             cy.get('[data-test="username"]').type(usuario)
        }
        if(senha){
            cy.get('[data-test="password"]').type(senha)
        }
        cy.get('[data-test="login-button"]').click()

        cy.url().should('eq','https://www.saucedemo.com/inventory.html')
    }
}


export default new loginPage()