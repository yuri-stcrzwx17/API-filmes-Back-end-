/*****************************************************************************************************************************************************************************************************
 * Objetivo: Arquivo responsavel por realizar o CRUD de filme no banco de dados 
 * Data: 01/09/2025
 * Autor: Yuri
 * Versão: 1.0
 ****************************************************************************************************************************************************************************************************/

/**
 * Dependencias do node para Banco de Dados relacionais 
 * *      sequelaze = biblioteca para banco de dados (ja foi muito utilizada, hj em dia nem tanto)
 * *      Prisma = uma biblioteca atual para acesso e manipulação de dados, utilizando 
 *               SQL ou ORM (MySQL, PostgreSQL, SQLServer, Oracle)
 * *      Knex = é uma biblioteca atual para o acesso a manipulação de dados, utilizando SQL (MySQL)
 * * Dependencias do node para Banco de Dados NAO RELACIONAL
 * *      Mongose = é uma biblioteca para acesso a banco de dados não relacional (MongoDB)
 *  
 * * instalação Prisma: npm install prisma --save, = realiza a conexção com DB 
 *                    npm install @prisma/client --save = permite execultar scripts SQL no DB
 *                    npx prisma init = inicializa o prisma no projeto 
 *                    npx prisma migrate dev = permite sincronizar o prisma com o DB, modelar o BD conforme sa configuraçoes do ORM 
 *                                             CUIDADO: Esse comando faz um reset no BD e pode perder tudo!!! 
 *                    
 *                    npx prisma generate = Realiza apenas o sincronismo com o BD
 * $queryRawUnsafe() = permite execultar apenas Scrpts SQL que retornam dados do DB  (SELECT), permite tambem execultar um script SQl atraves de uma variavel 
 * * $execultRawUnsafe() =  permite execultar Scrpts SQL que não retornam dados do DB (INSET, UPDADE, DELETE)
 * * $queryRaw() =   permite execultar apenas Scrpts SQL que retornam dados do DB  (SELECT), permite apenas execultar um script SQL direto no metodo. Permite tbm aplicar segurança contra SQL ingection 
 * * $execultRawUnsafe() =   permite execultar Scrpts SQL que não retornam dados do DB (INSET, UPDADE, DELETE), permite apena sexecultar scripts SQL direto no metodo e Permite tbm aplicar segurança contra SQL ingection
 *
 * * * * * * */


// Import da biblioteca do PrismaClient
// ERRO CORRIGIDO: A classe se chama 'PrismaClient' (com P e C maiúsculos)
const { PrismaClient } = require('../../generated/prisma');

// Cria um objeto do prisma para manipular os scripts SQL

const prisma = new PrismaClient();


// Retorna todos os filmes do banco de dados 
const getSelectAllFilms = async function () {
    try {

        //Script SQL
        let sql = `select * from tb_filme order by id desc`;

        // execulta no BD o Script SQL
        // O método $queryRawUnsafe está correto.
        let result = await prisma.$queryRawUnsafe(sql);


        //validação para identificar se a validação do BD é um Array (vazio ou com dados)
        if (Array.isArray(result))
            return result;
        else
            return false;

    } catch (error) {
        //console.error(error);
        return false;
    }
}


// Retorna todos os IDs dos filmes do banco de dados 
const getSelectByIdFilms = async function (id) {
    try {

        //Script SQL
        let sql = `select * from tb_filme where id=${id}`;

        // execulta no BD o Script SQL
        let result = await prisma.$queryRawUnsafe(sql);

        //validação para identificar se a validação do BD é um Array (vazio ou com dados)
        if (Array.isArray(result))
            return result;
        else
            return false;

    } catch (error) {
        //console.error(error);
        return false;
    }
}


// Insere um filme no banco de dados  
const setInsertFilms = async function (filme) {
    // Lógica a ser implementada
}

// Atualiza um filme existente no banco de dados filtrando pelo ID
const setUpdadeFilms = async function (filme) {
    // Lógica a ser implementada
}

// Deleta um filme existente no banco de dados filtrando pelo ID
const setDeleteFilms = async function (filme) {
    // Lógica a ser implementada
}

module.exports = {
    getSelectAllFilms,
    getSelectByIdFilms
}