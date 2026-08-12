# ControleEstoque.API

API REST desenvolvida em **C# com ASP.NET Core** para gerenciamento de produtos e controle de estoque.

O projeto foi desenvolvido com foco no aprendizado e aplicação prática de conceitos de desenvolvimento de APIs REST, persistência de dados com **Entity Framework Core**, integração com **SQL Server**, documentação através do **Swagger/OpenAPI** e disponibilização da API para acesso na rede local.

---

## 🚀 Tecnologias utilizadas

* **C#**
* **ASP.NET Core Web API**
* **.NET**
* **Entity Framework Core**
* **SQL Server**
* **Swagger / OpenAPI**
* **Git**
* **GitHub**

---

## 📋 Funcionalidades

A API possui operações CRUD para gerenciamento de produtos:

* **GET** — Consulta todos os produtos
* **GET /{id}** — Consulta um produto específico
* **POST** — Cadastra um novo produto
* **PUT /{id}** — Atualiza um produto existente
* **DELETE /{id}** — Exclui um produto

Os dados são armazenados em um banco de dados **SQL Server** utilizando o **Entity Framework Core**.

---

## 🏗️ Estrutura do projeto

```text
ControleEstoqueAPI/
│
├── .gitignore
├── README.md
├── ControleEstoque.API.slnx
│
└── ControleEstoque.API/
    │
    ├── Controllers/
    │   └── ProdutosController.cs
    │
    ├── Data/
    │   └── AppDbContext.cs
    │
    ├── DTOs/
    │   └── ...
    │
    ├── Models/
    │   └── Produto.cs
    │
    ├── Program.cs
    ├── appsettings.json
    └── ...
```

### Principais componentes

**Controllers**

Responsáveis por receber as requisições HTTP e disponibilizar os endpoints da API.

**Models**

Contêm as classes que representam as entidades utilizadas pela aplicação, como `Produto`.

**Data**

Contém o contexto do Entity Framework Core responsável pela comunicação entre a aplicação e o banco de dados.

**DTOs**

Utilizados para definir os dados que serão recebidos ou enviados pela API, evitando a necessidade de trabalhar diretamente com as entidades em todas as operações.

**Program.cs**

Responsável pelas configurações principais da aplicação, incluindo serviços, banco de dados, CORS, Swagger e configuração das URLs de acesso.

---

## 🗄️ Banco de dados

O projeto utiliza **SQL Server** como banco de dados e **Entity Framework Core** para realizar a comunicação entre a API e o banco.

A conexão é configurada através do arquivo `appsettings.json`.

Exemplo:

```json
{
  "ConnectionStrings": {
    "DefaultConnection": "Server=.\\SQLEXPRESS;Database=ControleEstoqueDB;Trusted_Connection=True;TrustServerCertificate=True;"
  }
}
```

### Banco utilizado

```text
Servidor: .\SQLEXPRESS
Banco: ControleEstoqueDB
```

A tabela principal da aplicação é:

```text
Produtos
```

---

## 🔌 Endpoints

A API disponibiliza os seguintes endpoints:

| Método | Endpoint             | Descrição                |
| ------ | -------------------- | ------------------------ |
| GET    | `/api/Produtos`      | Lista todos os produtos  |
| GET    | `/api/Produtos/{id}` | Busca um produto pelo ID |
| POST   | `/api/Produtos`      | Cadastra um novo produto |
| PUT    | `/api/Produtos/{id}` | Atualiza um produto      |
| DELETE | `/api/Produtos/{id}` | Exclui um produto        |

---

## 📦 Exemplo de produto

Um produto possui informações como:

```json
{
  "id": 1,
  "nome": "Notebook",
  "preco": 3500,
  "quantidade": 5
}
```

---

## 📝 Exemplo de cadastro

Para cadastrar um produto através do endpoint `POST`:

```http
POST /api/Produtos
Content-Type: application/json
```

```json
{
  "nome": "Mouse",
  "preco": 80,
  "quantidade": 10
}
```

---

## 🔄 Exemplo de atualização

Para atualizar um produto existente:

```http
PUT /api/Produtos/1
Content-Type: application/json
```

```json
{
  "nome": "Notebook Dell",
  "preco": 4200,
  "quantidade": 8
}
```

---

## 🌐 Swagger / OpenAPI

O projeto utiliza **Swagger/OpenAPI** para documentação e testes dos endpoints.

Após iniciar a aplicação, o Swagger pode ser acessado através da interface disponibilizada pela aplicação.

Exemplo de acesso local:

```text
http://localhost:5286/swagger
```

O Swagger permite visualizar os endpoints disponíveis e realizar requisições diretamente pelo navegador.

---

## 🌐 Acesso pela rede local

A aplicação foi configurada para aceitar conexões externas na rede local.

No arquivo `Program.cs`:

```csharp
var builder = WebApplication.CreateBuilder(args);

builder.WebHost.UseUrls(
    "http://0.0.0.0:5286",
    "https://0.0.0.0:7191");
```

O endereço `0.0.0.0` faz com que a aplicação escute conexões em todas as interfaces de rede disponíveis no computador.

Dessa forma, outros dispositivos conectados à mesma rede podem acessar a API utilizando o endereço IP da máquina que está executando a aplicação.

### Acesso local

```text
http://localhost:5286
```

### Acesso pela rede

```text
http://IP_DO_COMPUTADOR:5286
```

Exemplo:

```text
http://192.168.0.100:5286
```

> O IP utilizado deve ser o endereço da máquina onde a API está sendo executada. O acesso pela rede também pode depender das configurações de firewall e da infraestrutura da rede.

---

## 🔐 CORS

A aplicação possui uma política de **CORS** configurada para permitir requisições externas.

A configuração é utilizada para possibilitar a comunicação da API com aplicações executadas em diferentes origens.

Durante o desenvolvimento, a política permite:

* Qualquer origem
* Qualquer método HTTP
* Qualquer cabeçalho

Essa configuração foi utilizada principalmente para testes e comunicação entre dispositivos na rede local.

---

## ⚙️ Como executar o projeto

### Pré-requisitos

Para executar o projeto, é necessário ter instalado:

* .NET SDK
* SQL Server / SQL Server Express
* Visual Studio ou Visual Studio Code

### 1. Clone o repositório

```bash
git clone URL_DO_REPOSITORIO
```

### 2. Entre na pasta do projeto

```bash
cd ControleEstoqueAPI
```

### 3. Configure o banco de dados

Verifique a string de conexão no arquivo:

```text
ControleEstoque.API/appsettings.json
```

Exemplo:

```json
"ConnectionStrings": {
  "DefaultConnection": "Server=.\\SQLEXPRESS;Database=ControleEstoqueDB;Trusted_Connection=True;TrustServerCertificate=True;"
}
```

### 4. Execute a aplicação

Pelo terminal:

```bash
dotnet run
```

Ou execute o projeto diretamente pelo Visual Studio.

### 5. Acesse o Swagger

Após iniciar a aplicação:

```text
http://localhost:5286/swagger
```

---

## 🛠️ Desenvolvimento

O projeto utiliza **Entity Framework Core** para realizar o mapeamento entre as classes C# e as tabelas do banco de dados SQL Server.

A aplicação também utiliza:

* Injeção de dependência
* Controllers
* DTOs
* CORS
* Swagger/OpenAPI
* HTTP verbs
* Comunicação com banco de dados através do Entity Framework Core

---

## 📌 Objetivo do projeto

O projeto tem como objetivo colocar em prática conceitos de desenvolvimento de **APIs REST com ASP.NET Core**, integração com banco de dados e operações CRUD.

Além do desenvolvimento da API, o projeto também busca aplicar conceitos de:

* Desenvolvimento backend
* Banco de dados relacionais
* APIs REST
* Git e GitHub
* Documentação de APIs
* Comunicação entre aplicações através de HTTP

---

## 👨‍💻 Autor

**Caio**

Projeto desenvolvido para estudo e aprimoramento de conhecimentos em desenvolvimento backend com **C#, ASP.NET Core, Entity Framework Core e SQL Server**.
