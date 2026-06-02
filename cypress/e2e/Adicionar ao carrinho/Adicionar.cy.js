import cartPage from "../../pages/carrinho/cartPage"
import loginPage from "../../pages/Login/loginPage"

describe('Adicionar itens ao carrinho',()=>{
    beforeEach(()=>{
        
        loginPage.acessar()

    })
    describe('Dados válidos',()=>{
        it('Adicionar itens ao carrinho com sucesso',()=>{
            

            cy.fixture("usuario").then((dados)=>{

               loginPage.preencherDados(
                   dados.usuarios[0].user,
                   dados.usuarios[0].senha
                )
            })

            loginPage.realizarLogin()

            loginPage.validarUrl()
            cartPage.procurarItem()
            cartPage.clicarEmAddToCart()
            cartPage.validarQuantosItemsForamAdicionados()
            cartPage.irParaOCarrinho()
            cartPage.validarRedirecionamento()
            
        })
        it('Tentar adicionar um item ao carrinho com usuario com problema de performance',()=>{
        
            cy.fixture("usuario").then((dados)=>{
                loginPage.preencherDados(
                    dados.usuarios[4].user,
                    dados.usuarios[4].senha
                )
            })

            loginPage.realizarLogin()
            loginPage.validarUrl()
        
            cartPage.procurarItem()
            cartPage.clicarEmAddToCart()
            cartPage.validarQuantosItemsForamAdicionados()
            cartPage.irParaOCarrinho()
            cartPage.validarRedirecionamento()
        
        })
        it('Tentar adicionar um item ao carrinho com usuario com erro',()=>{
        
            cy.fixture("usuario").then((dados)=>{
                loginPage.preencherDados(
                    dados.usuarios[5].user,
                    dados.usuarios[5].senha
                )
            })

            loginPage.realizarLogin()
            loginPage.validarUrl()
        
            cartPage.procurarItem()
            cartPage.validarImage()
            cartPage.clicarEmAddToCart()
            cartPage.validarQuantosItemsForamAdicionados()
            cartPage.irParaOCarrinho()
            cartPage.validarRedirecionamento()
        
        })
        it('Tentar adicionar um item ao carrinho com usuario com problema',()=>{

            cy.fixture("usuario").then((dados)=>{
                loginPage.preencherDados(
                    dados.usuarios[3].user,
                    dados.usuarios[3].senha
                )
            })

            loginPage.realizarLogin()
            loginPage.validarUrl()

            cartPage.procurarItem()
            cartPage.clicarEmAddToCart()
            cartPage.validarQuantosItemsForamAdicionados()
            cartPage.irParaOCarrinho()
            cartPage.validarRedirecionamento()

        })
        it('Tentar adicionar um item ao carrinho com problemas visuais',()=>{

            cy.fixture("usuario").then((dados)=>{
                loginPage.preencherDados(
                    dados.usuarios[6].user,
                    dados.usuarios[6].senha
                )
            })
            
            loginPage.realizarLogin()
            loginPage.validarUrl()

            cartPage.procurarItem()
            cartPage.clicarEmAddToCart()
            cartPage.validarQuantosItemsForamAdicionados()
            cartPage.irParaOCarrinho()
            cartPage.validarRedirecionamento()
        })
    })
})