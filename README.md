# Cadastro e Login com React e Firebase

Aplicação web com cadastro de usuário, login e uma página restrita que mostra os dados de quem está logado. A autenticação usa o Firebase Authentication, e os dados do perfil ficam no Firestore.

Foi desenvolvida na disciplina de Tecnologias para Desenvolvimento Web, do curso de Análise e Desenvolvimento de Sistemas (PUCPR), como Atividade Somativa 2 da semana 8.

Demonstração: https://somativa2-danielcaciola.netlify.app

## Funcionalidades

| Rota | Tela | O que faz |
| --- | --- | --- |
| `/` | Cadastro | Cria o usuário com e-mail e senha e grava nome, sobrenome e data de nascimento no Firestore |
| `/login` | Login | Autentica o usuário e o leva para a página principal |
| `/principal` | Principal | Mostra os dados do usuário logado. Quem não está logado é enviado para o login |

## Tecnologias

- React 19 (componentes de classe) e Create React App
- React Router 5
- Firebase 8: Authentication e Firestore

## Como executar

Requisitos: Node.js e um projeto no [Firebase](https://console.firebase.google.com/).

1. Instale as dependências:

   ```bash
   npm install
   ```

2. Crie o arquivo `.env` a partir do exemplo e preencha com os dados do seu projeto Firebase (Configurações do projeto, Seus apps, Configuração do SDK):

   ```bash
   cp .env.example .env
   ```

3. Inicie o projeto:

   ```bash
   npm start
   ```

A aplicação abre em `http://localhost:3000`.

## Configuração do Firebase

1. Em **Authentication**, ative o método de login por **E-mail/senha**.
2. Crie um banco **Firestore**. Os dados ficam na coleção `usuario`, com um documento por usuário, cujo ID é o `uid` do Authentication. Cada documento tem `nome`, `sobrenome` e `dataNascimento`.
3. Como a configuração do Firebase de um site fica visível no navegador, quem protege os dados são as regras do Firestore. Uma regra que deixa cada usuário ler e gravar apenas o próprio documento:

   ```
   rules_version = '2';
   service cloud.firestore {
     match /databases/{database}/documents {
       match /usuario/{uid} {
         allow read, write: if request.auth != null && request.auth.uid == uid;
       }
     }
   }
   ```

## Publicação

O projeto foi publicado no Netlify com `npm run build`. Como o `.env` não vai para o Git, as variáveis `REACT_APP_FIREBASE_*` precisam ser cadastradas no painel do Netlify (Site configuration, Environment variables) antes de uma nova publicação.

## Estrutura

```
src/
    Firebase.js              inicialização do Firebase (lê as variáveis do .env)
    Rotas.js                 rotas da aplicação
    App.js
    paginas/
        Cadastro/index.js
        Login/index.js
        Principal/index.js
.env.example                 modelo das variáveis de ambiente
```

## O que mudou depois da entrega

O histórico começa na criação do projeto e traz a entrega no commit seguinte. A única diferença da entrega é que a configuração do Firebase, que estava escrita no código, passou a vir de variáveis de ambiente. Os commits seguintes trazem as melhorias:

- A página principal usa a sessão do Firebase (`onAuthStateChanged`). Antes, o `uid` era passado pelo estado da rota, e recarregar a página fazia os dados sumirem.
- O botão **Sair** agora encerra a sessão. Antes, era só um link para o login.
- O cadastro valida campos vazios e mostra em português os erros mais comuns do Firebase.
- Falhas na gravação ou na leitura do Firestore passam a ser tratadas, em vez de deixar a tela em "Carregando dados..." para sempre.
- Foi removido o teste do modelo do Create React App, que procurava um texto que não existe na aplicação.

## Limitações conhecidas

- Ainda não há testes automatizados.
- As telas usam estilos mínimos, sem layout responsivo.
