import express from "express";
import conexao from "../database/index.js";

class ContatoRepository {

    //Função para evitar repetição
    async executarQuery(sql, params = []) {
        try {
            const [rows] = await conexao.query(sql, params);
            return rows;
        } catch (erro) {
            console.error('Erro na query:', erro);
            throw erro;
        }
    }

    //Listar todos os contatos
    async findAll() {
        const sql = 'SELECT * FROM dbagendacontatos.agendacontatos';
        try {
            const resultado = await this.executarQuery(sql);
            return resultado;
        } catch (erro) {
            throw new Error(erro);
        }
    }

    //Listar contato específico (Id)
    async findById(id){
        const sql = 'SELECT * FROM dbagendacontatos.agendacontatos WHERE id = ?';
        try {
            const resultado = await this.executarQuery(sql, [params]);
            return resultado;
        } catch (erro) {
            console.log(erro);
            throw new Error(erro);
        }
    }

    //Criar um contato
    async createContato(params) {
        const sql = 'INSERT INTO dbagendacontatos.agendacontatos SET ?';
        try {
            const resultado = await this.executarQuery(sql, [params]);
            return resultado;
        } catch (erro) {
            console.log(erro);
            throw new Error(erro);
        }
    }

    //Atualizar um contato
    async updateContato(id, params){
        const sql = 'UPDATE dbagendacontatos.agendacontatos SET ? WHERE id = ?';
        try {
            const resultado = await this.executarQuery(sql, [params, id]);
            return resultado;
        } catch (erro) {
            console.log(erro);
            throw new Error(erro);
        }
    }

    //Excluir um contato
    async deleteContato(id){
        const sql = 'DELETE FROM dbagendacontatos.agendacontatos WHERE id = ?';
        try {
            const resultado = await this.executarQuery(sql, [id]);
            return resultado;
        } catch (erro) {
            console.log(erro);
            throw new Error(erro);
        }
    }
}

export default ContatoRepository;