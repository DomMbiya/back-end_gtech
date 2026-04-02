# API Geração Tech 3.0

Este é o backend da API para o projeto de E-commerce Final da Geração Tech 3.0. A API é construída com Node.js, Express.js e utiliza Sequelize como ORM para interagir com um banco de dados PostgreSQL. Inclui autenticação JWT, documentação Swagger e testes automatizados.

## Tecnologias Utilizadas

- **Node.js**: Ambiente de execução JavaScript no servidor.
- **Express.js**: Framework web para Node.js.
- **Sequelize**: ORM para Node.js que suporta PostgreSQL.
- **PostgreSQL**: Banco de dados relacional.
- **JWT (JSON Web Tokens)**: Para autenticação de usuários.
- **bcryptjs**: Para hash de senhas.
- **CORS**: Para permitir requisições de origens diferentes.
- **Swagger**: Para documentação da API.
- **Nodemon**: Para desenvolvimento, reinicia o servidor automaticamente.

## Estrutura do Projeto

```
project-root/
├── src/
│   ├── app.js                 # Configuração principal do Express
│   ├── server.js              # Ponto de entrada do servidor
│   ├── config/
│   │   └── database.js        # Configuração do banco de dados
│   ├── controllers/           # Controladores da API
│   │   ├── AuthController.js
│   │   ├── CategoryController.js
│   │   ├── ProductController.js
│   │   └── UserController.js
│   ├── database/
│   │   └── index.js           # Inicialização do Sequelize
│   ├── middleware/
│   │   └── auth.js            # Middleware de autenticação
│   ├── models/                # Modelos do Sequelize
│   │   ├── Category.js
│   │   ├── Product.js
│   │   ├── ProductImage.js
│   │   ├── ProductOption.js
│   │   └── User.js
│   ├── routes/                # Definições das rotas
│   │   ├── categoryRoutes.js
│   │   ├── productRoutes.js
│   │   └── userRoutes.js
│   └── services/              # Serviços de negócio
│       └── ProductService.js
├── tests/                     # Testes automatizados
│   ├── category.test.js
│   ├── product.test.js
│   └── user.test.js
├── .env                       # Variáveis de ambiente (não versionado)
├── .gitignore
├── package.json
└── README.md
```

## Pré-requisitos

- Node.js (versão 14 ou superior)
- PostgreSQL (versão 12 ou superior)
- npm ou yarn

## Instalação

1. Clone o repositório:
   ```
   git clone <url-do-repositorio>
   cd project-root
   ```

2. Instale as dependências:
   ```
   npm install
   ```

3. Configure as variáveis de ambiente:
   - Copie o arquivo `.env` de exemplo ou crie um novo com as seguintes variáveis:
     ```
     DB_DIALECT=postgres
     DB_HOST=localhost
     DB_PORT=5432
     DB_USER=seu_usuario
     DB_PASSWORD=sua_senha
     DB_NAME=nome_do_banco
     PORT=3001
     JWT_SECRET=sua_chave_secreta_jwt
     ```

4. Configure o banco de dados:
   - Certifique-se de que o PostgreSQL está rodando.
   - Crie um banco de dados com o nome especificado em `DB_NAME`.
   - Execute as migrações (se houver):
     ```
     npx sequelize-cli db:migrate
     ```

## Executando o Projeto

### Desenvolvimento
Para rodar o servidor em modo de desenvolvimento (com Nodemon):
```
npm run dev
```

### Produção
Para rodar o servidor em produção:
```
npm start
```

O servidor será iniciado na porta 3001 (ou a porta definida em `PORT`).

## Documentação da API

A documentação da API está disponível via Swagger. Após iniciar o servidor, acesse:
```
http://localhost:3001/api-docs
```

## Endpoints Principais

### Usuários
- `POST /usuario/token` - Autenticação (login)
- `POST /usuario` - Criar usuário
- `GET /usuario` - Listar usuários (autenticado)
- `PUT /usuario/:id` - Atualizar usuário
- `DELETE /usuario/:id` - Deletar usuário

### Categorias
- `GET /categoria` - Listar categorias
- `POST /categoria` - Criar categoria (autenticado)
- `PUT /categoria/:id` - Atualizar categoria
- `DELETE /categoria/:id` - Deletar categoria

### Produtos
- `GET /produto` - Listar produtos
- `POST /produto` - Criar produto (autenticado)
- `PUT /produto/:id` - Atualizar produto
- `DELETE /produto/:id` - Deletar produto
- `GET /produto/:id` - Obter produto por ID

## Testes

Para executar os testes automatizados:
```
npm test
```

Os testes estão localizados na pasta `tests/` e cobrem os controladores principais.

## Scripts Disponíveis

- `npm start`: Inicia o servidor em produção.
- `npm run dev`: Inicia o servidor em modo de desenvolvimento com Nodemon.

## Contribuição

1. Faça um fork do projeto.
2. Crie uma branch para sua feature (`git checkout -b feature/nova-feature`).
3. Commit suas mudanças (`git commit -am 'Adiciona nova feature'`).
4. Push para a branch (`git push origin feature/nova-feature`).
5. Abra um Pull Request.

## Licença

Este projeto está licenciado sob a licença ISC.