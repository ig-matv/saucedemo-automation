import cartPage from "../../pages/carrinho/cartPage"
import loginPage from "../../pages/Login/loginPage"

describe('Remover do carrinho',()=>{
    describe('Dados validos',()=>{
        beforeEach(()=>{
            loginPage.acessar()
        })
        it('Remover produto do carrinho com standard_user',()=>{

            cy.fixture("usuario").then((dados)=>{
                loginPage.loginCompleto(
                    dados.usuarios[0].user,
                    dados.usuarios[0].senha
                )
            })
            cartPage.adicionarAoCarrinho()
            cartPage.removerDoCarrinho()
        })
        it('Remover produto do carrinho com performance_glitch_user',()=>{
            cy.fixture("usuario").then((dados)=>{
                loginPage.loginCompleto(
                    dados.usuarios[4].user,
                    dados.usuarios[4].senha
                )
            })
            cartPage.adicionarAoCarrinho()
            cartPage.removerDoCarrinho()
        })
        it('Remover produto do carrinho com visual_user',()=>{
            cy.fixture("usuario").then((dados)=>{
                loginPage.loginCompleto(
                    dados.usuarios[6].user,
                    dados.usuarios[6].senha
                )
            })
            cartPage.adicionarAoCarrinho()
            cartPage.removerDoCarrinho()
        })

    })
})