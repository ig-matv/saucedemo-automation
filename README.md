# Automação E2E - SauceDemo

Projeto de automação de testes End-to-End (E2E) desenvolvido para o site SauceDemo (https://www.saucedemo.com/) utilizando Cypress e o padrão Page Object Model (POM).

## Sobre o projeto

O objetivo desta automação é validar funcionalidades críticas da aplicação, garantindo que os principais fluxos de negócio estejam funcionando corretamente através de testes automatizados.

## Cenários automatizados

### Login

* Login com usuário válido
* Login com usuário bloqueado
* Login com credenciais inválidas
* Validação de mensagens de erro

### Carrinho de Compras

* Adicionar produtos ao carrinho
* Validar quantidade de itens adicionados
* Remover produtos do carrinho
* Validar remoção dos produtos

## Tecnologias utilizadas

* Cypress
* JavaScript
* Node.js
* Mochawesome
* Page Object Model (POM)

## Relatórios

Os relatórios são gerados utilizando o Mochawesome.

Após a execução dos testes, os arquivos são armazenados na pasta:

```text
cypress/reports
```

Os relatórios permitem visualizar:

* Cenários executados
* Cenários aprovados
* Cenários reprovados
* Tempo de execução
* Detalhes das falhas

## Evidências

Em caso de falha, o Cypress gera automaticamente screenshots que ficam disponíveis em:

```text
cypress/screenshots
```

