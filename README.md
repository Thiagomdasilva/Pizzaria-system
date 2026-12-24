# Pizzaria System — gestão de pedidos

[Ver os cinco projetos de Thiago Marinho da Silva](https://github.com/Thiagomdasilva/Thiagomdasilva-Trabalho_p2_transFlow/blob/main/PORTFOLIO.md)

Aplicação acadêmica de Thiago Marinho da Silva para cadastrar pedidos de pizza, consultar o histórico e corrigir ou excluir pedidos. Cada pedido reúne cliente, sabor e quantidade.

## Experimentar sem banco de dados

Com Node.js 22.12 ou superior, execute na raiz do projeto:

```sh
cd frontend
npm ci
npm run demo
```

Abra o endereço indicado pelo Vite. Cadastre um pedido, filtre por sabor, edite a quantidade e exclua o registro. A demonstração usa dados fictícios em memória e reinicia ao recarregar. O modo normal (`npm run dev`) continua usando a API.

![Tela da demonstração com pedidos fictícios](docs/pizza.png)

## Arquitetura

```mermaid
flowchart TD
  A["Interface React"] --> B{"Modo"}
  B -->|Demonstração| C["Pedidos em memória"]
  B -->|Normal| D["Axios e FastAPI"]
  D --> E["Casos de uso"]
  E --> F["Repositório SQLAlchemy"]
  F --> G["MySQL"]
```

[Verificação automática](.github/workflows/ci.yml) executa cinco testes com Pytest e compila o front-end em ambos os modos.

## Da interface ao banco de dados

- **Interface** — [React e Vite](frontend/src/App.jsx), com Bootstrap e Axios.
- **API** — as [rotas FastAPI](backend/api/routes/pedido_routes.py) recebem as requisições HTTP e acionam os casos de uso.
- **Domínio** — a [entidade Pedido](backend/domain/entities/pedido.py) e a interface do repositório separam as regras da aplicação do acesso ao banco.
- **Persistência** — o [repositório](backend/repositories/pedido_repository.py) usa SQLAlchemy com MySQL. Nos testes, uma implementação em memória substitui o banco.

## Executar localmente

Pré-requisitos: Docker com Compose, Node.js e npm. Para executar os testes separadamente, use Python em um ambiente virtual.

Na raiz do projeto, confira as configurações de desenvolvimento em [docker-compose.yml](docker-compose.yml). Use dados fictícios e credenciais locais descartáveis.

```sh
docker compose up -d --build
docker compose logs api
```

O Compose inicia o MySQL e a API. Aguarde o banco ficar disponível e abra [a documentação interativa](http://localhost:8000/docs). O MySQL usa a porta 3307 do host.

Em outro terminal, a partir da raiz, inicie a interface:

```sh
cd frontend
npm install
npm run dev
```

Acesse [a interface local](http://localhost:5173). Para encerrar, interrompa o Vite e execute `docker compose down` na raiz.

## Operações da API

| Método | Caminho | Operação |
| --- | --- | --- |
| POST | `/pedido` | Criar |
| GET | `/pedido` | Listar |
| GET | `/pedido/{id}` | Buscar por identificador |
| PUT | `/pedido/{id}` | Atualizar |
| DELETE | `/pedido/{id}` | Excluir |

## Testes dos casos de uso

A partir da raiz, com o ambiente virtual ativado:

```sh
cd backend
python -m pip install -r requirements.txt
python -m pytest -q tests/test_pedido.py
```

Os [cinco testes](backend/tests/test_pedido.py) cobrem criação, listagem, busca, atualização e exclusão. Eles usam um [repositório em memória](backend/tests/fakes/fake_pedido_repository.py). Os cinco testes passaram localmente com Pytest. No modo de demonstração, cadastro, filtro, edição e exclusão foram verificados no Chromium. A integração com MySQL requer validação separada.
