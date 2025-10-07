/*****************************************************************************************************************************************************************************************************
 * Objetivo: Arquivo responsavel por realizar o GOUND de filme no banco de dados 
 * Data: 01/09/2025
 * Autor: Yuri
 * Versão: 1.0
 ****************************************************************************************************************************************************************************************************/

/**
 * Dependencias do node para Banco de Dados relacionais 
 * 
 *      sequelaze = biblioteca para banco de dados (ja foi muito utilizada, hj em dia nem tanto)
 * 
 *      Prisma = uma biblioteca atual para acesso e manipulação de dados, utilizando 
 *               SQL ou ORM (MySQL, PostgreSQL, SQLServer, Oracle)
 * 
 *      Knex = é uma biblioteca atual para o acesso a manipulação de dados, utilizando SQL (MySQL)
 * 
 * Dependencias do node para Banco de Dados NAO RELACIONAL
 * 
 *      Mongose = é uma biblioteca para acesso a banco de dados não relacional (MongoDB)
 *  
 * 
 * instalação Prisma: npm install prisma --save, = realiza a conexção com DB 
 *                    npm install @prisma/cliente --save = permite execultar scripts SQL no DB
 * 
 * 
 * $queryRaulUnsafe() = permite execultar apenas Scrpts SQL que retornam dados do DB  (SELECT), permite tambem execultar um script SQl atraves de uma variavel 
 * 
 * $execultRaulUnsafe() =  permite execultar Scrpts SQL que não retornam dados do DB (INSET, UPDADE, DELETE)
 * 
 * $queryRaw() =   permite execultar apenas Scrpts SQL que retornam dados do DB  (SELECT), permite apenas execultar um script SQL direto no metodo. Permite tbm aplicar segurança contra SQL ingection 
 * 
 * $execultRaulUnsafe() =   permite execultar Scrpts SQL que não retornam dados do DB (INSET, UPDADE, DELETE), permite apena sexecultar scripts SQL direto no metodo e Permite tbm aplicar segurança contra SQL ingection
 **/




//Inport da biblioteca do PrismaClient
const {prismaClient} = require('../../generated/prisma')

//Cria um objeto do prisma para manipular os scripts SQL
const prisma = new prismaClient()


//Retorna todos os filmes do banco de dados 
const getSelectAllFilms = async function () {
    try {

        //Script SQL
        let sql = `select * from tbl_filme order by id desc`

        //execulta no BD o Script SQL
        let result = await prisma.$queryRaulUnsafe(sql)

        if (result.length > 0)
            return result
        else
            return false

    } catch (error) {
        //console.error(error);
        return false
    }

}

//Retorna todos os IDs dos filmes do banco de dados 
const getSelectByIdFilms = async function (id) {

}

//Insere um filme no banco de dados  
const setInsertFilms = async function (filme) {

}

//Atualiza um filme existente no banco de dados filtrando pelo ID
const setUpdadeFilms = async function (filme) {

}

//Deleta um filme existente no banco de dados filtrando pelo ID
const setDeleteFilms = async function (filme) {

}

module.exports = {
    getSelectAllFilms,
}