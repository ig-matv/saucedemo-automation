import loginPage from "../../pages/Login/loginPage"
import { gerarUser } from "../../utils/gerador"
import { gerarSenha } from "../../utils/gerador"

describe('Realizar login',()=>{
    beforeEach(()=>{

        loginPage.acessar()

    })
    describe('dados invalidos',()=>{
        it('Realizar login com usuario bloqueado',()=>{
            
            cy.fixture("usuario").then((dados)=>{
                 loginPage.preencherDados(
                    dados.usuarios[1].user,
                    dados.usuarios[1].senha
                 )
            })
            loginPage.realizarLogin()
        })

        it('Realizar login com usuario invalido',()=>{

            cy.fixture("usuario").then((dados)=>{
                
                const usuarioInvalido = gerarUser()

                loginPage.preencherDados(
                    gerarUser(),
                    dados.usuarios[0].senha
                )
            })
            loginPage.realizarLogin()
        })
        it('Realizar login com senha invalida',()=>{
            cy.fixture("usuario").then((dados)=>{

                const senhaErrada00 = gerarSenha()

                loginPage.preencherDados(
                    dados.usuarios[0].user,
                    gerarSenha()
                )
            })
            loginPage.realizarLogin()
        })
        it('Realizar login com campos em branco',()=>{
            cy.fixture("usuario").then((dados)=>{
                loginPage.preencherDados(
                    dados.usuarios[2].user,
                    dados.usuarios[2].senha
                )
            })
            loginPage.realizarLogin()
        })
    })
})