# Template para aplicação back-end

## Pré-requisitos

- Instalar [Node.js](https://nodejs.org/en/download/package-manager) version 20.12.X ou superior

## Como iniciar

- Clone o repositório

```
git clone  https://github.com/ATGroup-Brasil/App-Templates.git <nome_do_projeto>
```

- Instalando dependências

```
cd <nome_do_projeto>
npm install
```

- Iniciando o servidor

```
npm run dev
```

## Testes

Para os testes é utilizado `Jest` e `Supertest` para testes de integração.

Para rodar os testes execute o comando abaixo:

```bash
npm run test
```

Todos os testes são localizados juntamente com o arquivo que será testado, e devem ser nomeados como `nome_arquivo.test.ts`

#### testes de integração

```typescript
import "./app";

import request from "supertest";
import { app } from "./http";

const api = request(app);

describe("Live check", () => {
  it("should return 200", async () => {
    const res = await api.get("/");
    expect(res.statusCode).toBe(200);
  });

  it('should return "alive!"', async () => {
    const res = await api.get("/");
    expect(res.body).toEqual({ message: "alive!" });
  });
});
```

#### testes unitários

```typescript
import chalk from "./colors";

describe("setColor", () => {
  it("Deve retornar o texto com a cor Preta", () => {
    const blackText = chalk.black("Hello, World!");
    expect(blackText).toEqual("\x1b[30mHello, World!\x1b[0m");
  });

  it("Deve retornar o texto com a cor Vermelha", () => {
    const redText = chalk.red("Hello, World!");
    expect(redText).toEqual("\x1b[31mHello, World!\x1b[0m");
  });
});
```

## Como buildar o projeto

### Para buildar certifique-se de ter o docker instalando e que ele esteja rodando, e também de estar autenticado no docker hub.

#### Caso não esteja autenticado, execute o comando abaixo:

#### Login no docker hub

```bash
docker login
```

#### Build do projeto

```bash
docker build -t atsoftware/<nome_do_projeto>:versão <diretorio_dockerfile>
```

#### Push para o docker hub

```bash
docker push atsoftware/<nome_do_projeto>:versão
```
