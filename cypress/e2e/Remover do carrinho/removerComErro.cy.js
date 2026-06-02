import cartPage from "../../pages/carrinho/cartPage"
import loginPage from "../../pages/Login/loginPage"

describe('Remover do carrinho',()=>{
    describe('Dados invalidos',()=>{
        beforeEach(()=>{
            loginPage.acessar()
        })
        it('Remover produto do carrinho com problem_user',()=>{

            cy.fixture("usuario").then((dados)=>{
                loginPage.loginCompleto(
                    dados.usuarios[3].user,
                    dados.usuarios[3].senha
                )
            })
            cartPage.adicionarAoCarrinho()
            cartPage.removerDoCarrinho()
        })
        it('Remover produto do carrinho com error_user',()=>{
            cy.fixture("usuario").then((dados)=>{
                loginPage.loginCompleto(
                    dados.usuarios[5].user,
                    dados.usuarios[5].senha
                )
            })
            cartPage.adicionarAoCarrinho()
            cartPage.removerDoCarrinho()
        })
    })
})