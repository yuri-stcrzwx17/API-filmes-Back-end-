/*****************************************************************************************************************************************************************************************************
 * Objetivo: Arquivo responsavel pela padronozação de todas as mensagens da API do projeto de filmes
 * Data: 01/09/2025
 * Autor: Yuri
 * Versão: 1.0
 ****************************************************************************************************************************************************************************************************/


const dataAtual = new Date()

/*******************************************************************************Mensagens de pradonização de projeto****************************************************************************** */
const HEADER = {
    development: 'Yuri Silva',
    api_description: 'API para manuipular dados da locadora de filmes',
    version: '1.0.10.25',
    // CORREÇÃO 1: Adicionar parênteses em toLocaleDateString()
    request_date: dataAtual.toLocaleDateString(),
    status: Boolean,
    status_code: Number,
    response: {}
}


/****************************************************************************Mensagens de erro de projeto****************************************************************************** */
const ERRO_NOT_FOUND = {status: false, status_code: 400, message: 'Não foram encontrados dados de retorno!!'}
const ERRO_INTERNAL_SERVER_MODEL = {status: false, status_code: 500, message: 'nao foi possivel processar a requisição devido a problemas na camada de MODELAGEM de dados'}
const ERRO_INTERNAL_SERVER_CONTROLE= {status: false, status_code: 500, message: 'nao foi possivel processar a requisição devido a problemas na camada de CONTROLE de dados'}

const ERRO_REQUEST_FIELDS = {status: false, status_code: 400, message: 'Não foi possivel realizar a requisição devido a atributos obrigatorios que não foram enviado corretamente, conforme a documentação da API'}
/*******************************************************************************Mensagens de sucesso de projeto****************************************************************************** */
const SUCCESS_REQUEST = {status: true,
    status_code: 200,
    message: 'Requisição bem sucedida'
}


module.exports = {
    // CORREÇÃO 2: HEADER não existe, deve ser MESSAGE_HEADER
    HEADER, 
    // CORREÇÃO 3: SUCESS_REQUEST não existe, deve ser MESSAGE_SUCESS_REQUEST
    SUCCESS_REQUEST,
    // CORREÇÃO 4: ERRO_INTERNAL_SERVER_MODE não existe, deve ser ERRO_INTERNAL_SERVER_MODEL
    ERRO_INTERNAL_SERVER_MODEL,
    // CORREÇÃO 5: ERRO_NOT_FOUND também é útil para exportar
    ERRO_NOT_FOUND, 
    ERRO_INTERNAL_SERVER_CONTROLE,

    ERRO_REQUEST_FIELDS 



}