/*****************************************************************************************************************************************************************************************************
 * Objetivo: Arquivo responsavel pela manipulação de dados entre APP e a Model 
 *           (Validações, tratamento de dados, tratamento de erros...)
 * Data: 01/09/2025
 * Autor: Yuri
 * Versão: 1.0
 ****************************************************************************************************************************************************************************************************/
//import do arquivo DAO para manipular o CRUD no BD

const filmeDAO = require('../../model/DAO/filme.js')

const MESSAGE_DEFAULT = require('../../controller/modulo/config-mensagens.js')

//retorna uma lista de filmes
const listarFilmes = async function () {

    //Realizando uma copia do objeto MESSAGE_DEFAUT, permitindo que as alterações desta função não interfira em outras
    let MESSAGE = JSON.parse(JSON.stringify(MESSAGE_DEFAULT))

    try {
        let result = await filmeDAO.getSelectByIdFilms()

        if (result) {
            if (result.length > 0) {

                MESSAGE.HEADER.status = MESSAGE.SUCCESS_REQUEST.status
                MESSAGE.HEADER.status_code = MESSAGE.SUCCESS_REQUEST.status_code
                MESSAGE.HEADER.response.films = result

                return MESSAGE.HEADER

            } else {
                return MESSAGE.ERRO_NOT_FOUND
            }
        } else {
            return MESSAGE.ERRO_INTERNAL_SERVER_MODE
        }

    } catch (error) {
        return MESSAGE.ERRO_INTERNAL_SERVER_CONTROLER//500
    }
}

//retorna um filme filtrando pelo id
const buscarFilmeId = async function (id) {
    //Realizando uma copia do objeto MESSAGE_DEFAUT, permitindo que as alterações desta função não interfira em outras
    let MESSAGE = JSON.parse(JSON.stringify(MESSAGE_DEFAULT))

    try {
        //validação de campo obrigatorio
        console.log(id)
        if (id != '' && id != null && id != undefined && !isNaN(id) && id > 0) {
            console.log(8)
            let result = await filmeDAO.getSelectByIdFilms(parseInt(id))
            console.log(result)
            if (result) {
                if (result.length > 0) {
                    MESSAGE.HEADER.status = MESSAGE.SUCCESS_REQUEST.status
                    MESSAGE.HEADER.status_code = MESSAGE.SUCCESS_REQUEST.status_code
                    MESSAGE.HEADER.response.films = result

                    return MESSAGE.HEADER//200
                } else {
                    return MESSAGE.ERRO_NOT_FOUND
                }
            } else {
                return MESSAGE.ERRO_INTERNAL_SERVER_MODE
            }

        } else {
            return MESSAGE.ERRO_REQUIRED_FIELDS
        }
    } catch (error) {
        return MESSAGE.ERRO_INTERNAL_SERVER_CONTROLER
    }
}

//insere um novo filme
const inserirFilme = async function (filme) {

}

//atualiza um filme pelo Id
const atualiarFilme = async function (filme, id) {

}

//apaga um filme filtrando pelo id
const excluirFilme = async function (id) {

}

module.exports = {
    listarFilmes,
    buscarFilmeId
}
