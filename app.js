/********************************************************************
 * Objetivo: Arquivo responsável por manipulação de dados entre o app e o model
 *           (validações, tratamento de dados, tratamento de erros)
 * Data: 07/10/2025
 * Autor: Yuri Silva 
 * Versão: 1.0
 *************************************************************************/

// request = dados da requisição da API; response = envia os dados na API

const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');


const PORT = process.env.PORT || 8080;

// Instância da classe do express
const app = express();


app.use(cors());

// Configuração do Middleware para receber dados no formato JSON (necessário para o bodyParser)
app.use(bodyParser.json());


app.use((request, response, next) => {
  response.header('Access-Control-Allow-Origin', '*');
  response.header('Access-Control-Allow-Methods', 'GET');

  next();
});

// Import do controller que manipula o Banco de Dados
const controllerFilme = require('./controller/filme/controller_filme.js');

// end-point para crud de filmes 
// O middleware 'cors()' foi removido daqui pois já está configurado globalmente.
app.get('/v1/locadoura/filme', async function (request, response) {


  let filme = await controllerFilme.getSelectAllFilms()


  response.status(filme.status_code).json(filme);
});

//retorna um filme filtrando pelo Id 
app.get('/v1/locadoura/filme/:id', cors(), async function (request, response) {

  let idFilme = request.params.id
  let filme = await controllerFilme.buscarFilmeId(idFilme)
  console.log(filme)
  response.status(filme.status_code)
  response.json(filme)


})


// Roda a API na porta definida
app.listen(PORT, function () {
  console.log('API está rodando');
});

