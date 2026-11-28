# Documentação de Execução e Deploy — App Node.js 10 + Docker

Guia passo a passo para executar o ambiente de desenvolvimento com **Docker Compose** e **nodemon** (com *polling* `-L` para WSL), validar a aplicação na porta `3000` e publicar a imagem final no **Docker Hub** (`rudneymessias/app-node10`).

---

## Pré-requisitos

* Docker Engine e Docker Compose instalados e ativos no WSL/Linux.
* Estrutura mínima na pasta do projeto (`NODE`):
  * `docker-compose.yml`
  * `Dockerfile` e `.dockerignore`
  * `package.json` e `index.js`

---

## Parte 1: Executar em Ambiente de Desenvolvimento (Docker Compose)

Neste modo, o código local é espelhado no contêiner (`.:/app`), as dependências ficam isoladas no volume `node10_modules` e o servidor reinicia automaticamente ao salvar alterações no `index.js`.

### Passo 1 — Limpar contêineres antigos e iniciar os serviços
Na raiz da pasta do projeto, execute:

```bash
docker rm -f node10 2>/dev/null || true
docker compose up -d
```

*(Caso tenha modificado o `docker-compose.yml`, force a recriação com `docker compose up -d --force-recreate`).*

### Passo 2 — Verificar o status do contêiner
Confirme se o serviço `app` está em execução (`Up`) e mapeado na porta `3000`:

```bash
docker compose ps
```

### Passo 3 — Acompanhar os logs da aplicação
Verifique se o `npm install` concluiu e se o `nodemon` iniciou o servidor sem erros:

```bash
docker compose logs -f app
```

*(Pressione `Ctrl + C` para sair da visualização de logs sem parar o contêiner).*

### Passo 4 — Testar a resposta HTTP na porta 3000
Faça uma requisição para validar se o servidor Express está respondendo:

```bash
curl -i http://localhost:3000
```

### Passo 5 — Operações de manutenção no dia a dia

```bash
# Reiniciar apenas o serviço da aplicação
docker compose restart app

# Parar e remover os contêineres (mantém o volume node10_modules)
docker compose down
```

---

## Parte 2: Build e Publicação no Docker Hub

Siga estes passos quando quiser gerar uma imagem autônoma (sem dependência de volumes locais) e enviá-la para o repositório `rudneymessias/app-node10`.

### Passo 1 — Autenticar no Docker Hub
Inicie sessão com sua conta Docker Hub no terminal:

```bash
docker login
```

### Passo 2 — Construir a imagem a partir do Dockerfile
Gere a imagem definindo a tag da versão desejada (exemplo: `v20.11.28`):

```bash
docker build -t rudneymessias/app-node10:v20.11.28 .
```

### Passo 3 — Testar a imagem localmente antes de publicar
Suba um contêiner temporário para validar a imagem isolada e remova-o após o teste:

```bash
docker run --rm -d --name test-node10 -p 3000:3000 rudneymessias/app-node10:v20.11.28
curl -i http://localhost:3000
docker rm -f test-node10
```

### 1. Instalar uma nova dependência em desenvolvimento

Na pasta raiz do projeto, execute o comando abaixo substituindo `<nome-do-pacote>` pela biblioteca desejada (exemplo: `ejs`, `mysql2`):

```bash
docker compose exec app npm install <nome-do-pacote> --no-audit --no-fund
docker compose restart app
docker compose logs --tail 20 app

### Atualizar a imagem para o Docker Hub após novas dependências
docker build -t rudneymessias/app-node10:v20.11.28 .

### Passo 4 — Enviar a imagem (`push`) para o Docker Hub
Com o teste aprovado (`HTTP/1.1 200 OK`), publique a imagem no repositório remoto:

```bash
docker push rudneymessias/app-node10:v20.11.28
```

### Passo 5 — Retomar o ambiente de desenvolvimento (opcional)
Após concluir o `push`, caso queira voltar a editar o código com `nodemon`:

```bash
docker compose up -d --force-recreate
```

cat <<'EOF' >> README.md

## Gerenciamento de Dependências (NPM no Contêiner)

Como a pasta `/app/node_modules` dentro do contêiner é isolada no volume nomeado `node10_modules` (e o código local é montado via `.:/app`), **toda nova biblioteca do projeto deve ser instalada executando o `npm install` dentro do contêiner**.

