# TDE 3 - Integracao com API, Upload e Seguranca

Projeto React que integra consumo de API REST, autenticacao com JWT e upload de imagens com preview.

## Como rodar

```bash
# Frontend
cd meuapp
npm install
npm start

# Backend (em outro terminal)
cd meuapp/backend
npm install
mkdir -p uploads
npm start
```

Frontend roda em `http://localhost:3000` e backend em `http://localhost:3001`.

## Credenciais de teste

- Email: `admin@email.com`
- Senha: `123456`

---

## Fluxo de Autenticacao

A autenticacao usa JWT (JSON Web Token) com o seguinte fluxo:

1. O usuario acessa `/login` e preenche email e senha
2. O frontend faz um POST para `http://localhost:3001/login` com as credenciais
3. O backend valida as credenciais e retorna um token JWT assinado (expira em 1h)
4. O token e armazenado no localStorage e tambem no AuthContext (Context API do React)
5. O componente `PrivateRoute` verifica se existe um token valido antes de liberar acesso as rotas protegidas (`/usuarios` e `/upload`)
6. Nas requisicoes autenticadas (como o upload), o token e enviado no header `Authorization: Bearer <token>`
7. O backend verifica o token com `jwt.verify()` antes de processar a requisicao

O `AuthContext` centraliza o estado de autenticacao e expoe as funcoes `login()` e `logout()` para toda a aplicacao.

Rotas protegidas:
- `/usuarios` - lista de usuarios da API
- `/upload` - envio de imagens

---

## Integracao com API

O projeto consome a API publica [JSONPlaceholder](https://jsonplaceholder.typicode.com) para exibir dados dinamicos.

- Endpoint utilizado: `GET https://jsonplaceholder.typicode.com/users`
- A requisicao e feita com `fetch` dentro de um `useEffect`
- Os dados sao armazenados em estado local com `useState`
- Enquanto carrega, aparece um indicador de loading
- Cada usuario e exibido em um card com nome, email e cidade

---

## Upload de Imagem

O upload funciona da seguinte forma:

1. O usuario seleciona uma imagem (clicando ou arrastando)
2. O frontend valida tipo (JPG, PNG, GIF, WebP) e tamanho (max 5MB)
3. Um preview da imagem e exibido usando `URL.createObjectURL()`
4. Ao clicar em "Enviar", a imagem e enviada via `FormData` para `POST /upload`
5. O backend (Express + Multer) salva o arquivo na pasta `uploads/` e retorna a URL publica
6. A URL da imagem e exibida como link clicavel

---

## Tecnologias

- React 19
- React Router DOM
- Tailwind CSS
- Lucide React (icones)
- Express
- JWT (jsonwebtoken)
- Multer (upload)
