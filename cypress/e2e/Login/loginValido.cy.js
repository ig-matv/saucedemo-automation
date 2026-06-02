import loginPage from "../../pages/Login/loginPage"

describe('Realizar login',()=>{
    beforeEach(()=>{

        loginPage.acessar()

    })
    describe('Dados validos',()=>{

        it('Realizar login preenchendo credenciais validas',()=>{
            
           cy.fixture("usuario").then((dados)=>{
            loginPage.preencherDados(
                dados.usuarios[0].user,
                dados.usuarios[0].senha
            )
           })
            loginPage.realizarLogin()

            loginPage.validarUrl()
        })
        it('Realizar login com user com problema',()=>{
            
           cy.fixture("usuario").then((dados)=>{
            loginPage.preencherDados(
                dados.usuarios[3].user,
                dados.usuarios[3].senha
            )
           })
            loginPage.realizarLogin()

            loginPage.validarUrl()
        })
        it('Realizar login com usuário com falha de desempenho',()=>{
            
           cy.fixture("usuario").then((dados)=>{
            loginPage.preencherDados(
                dados.usuarios[4].user,
                dados.usuarios[4].senha
            )
           })
            loginPage.realizarLogin()

            loginPage.validarUrl()
        })
        it('Realizar login com usuario com erro',()=>{
            
           cy.fixture("usuario").then((dados)=>{
            loginPage.preencherDados(
                dados.usuarios[5].user,
                dados.usuarios[5].senha
            )
           })
            loginPage.realizarLogin()

            loginPage.validarUrl()
        })
        it('Realizar login com usuario com erros visuais',()=>{
            
           cy.fixture("usuario").then((dados)=>{
            loginPage.preencherDados(
                dados.usuarios[6].user,
                dados.usuarios[6].senha
            )
           })
            loginPage.realizarLogin()

            loginPage.validarUrl()
        })
    })
})

