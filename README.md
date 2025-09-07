
# 🏆Projeto Liga das Nações Feminina de Vôlei🏆


## 📝Descrição

Este projeto é uma adaptação parcial do projeto original "Recriando a API da Champions League com Node.js e Express", criado e orientado pelo instrutor Felipão da DIO. O objetivo foi aplicar os conhecimentos adquiridos durante o curso para criar uma API RESTful, agora voltada para a Liga das Nações Feminina de Vôlei, com algumas modificações e melhorias próprias.

## 📲Implementação

O projeto foi implementado em [Node.js](https://nodejs.org/), utilizando [TypeScript](https://www.typescriptlang.org/) e o framework [Express](https://expressjs.com/). A estrutura segue o padrão MVC, com controllers, services, repositories e dados em arquivos JSON.


## 🖥️Tecnologias Utilizadas
- [Node.js](https://nodejs.org/): para a execução de JavaScript no lado do servidor.
- [TypeScript](https://www.typescriptlang.org/): para adicionar tipagem estática ao código.
- [Express](https://expressjs.com/): para a criação de APIs e aplicações web com Node.js. de forma ágil e flexível
- [tsup](https://tsup.egoist.dev/): para empacotar (bundling) projetos TypeScript, utilizado para gerar builds otimizados.
- [tsx](https://tsx.rs/): para executar arquivos TypeScript diretamente, facilitando o desenvolvimento sem build manual.
- [cors](https://www.npmjs.com/package/cors): para habilitar o compartilhamento de recursos entre diferentes origens (CORS) em APIs Express.

## 💾Funcionalidades
- Consulta;
- Cadastro;
- Atualização;
- Exclusão de detalhes de clubes e jogadoras


## 🔛Como Utilizar

1. Instale as dependências:
   ```bash
   npm install
   ```
2. Inicie o servidor em modo de desenvolvimento:
   ```bash
   npm run start:dev
   ```
3. Para build e execução em produção:
   ```bash
   npm run start:dist
   ```
4. Acesse as rotas da API via `http://localhost:3000` (ou porta definida no projeto).


## 🗃️Scripts Disponíveis

- `npm run start:dev` — Inicia o servidor em modo de desenvolvimento
- `npm run start:watch` — Inicia o servidor com hot reload
- `npm run dist` — Gera a versão de produção (build)
- `npm run start:dist` — Gera o build e executa o servidor em produção

## 💳Créditos

Projeto baseado no curso da DIO ministrado por Felipão, com adaptações e melhorias para a Liga das Nações Feminina de Vôlei.


## 🪪Licença

Este projeto está licenciado sob a licença ISC. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.

