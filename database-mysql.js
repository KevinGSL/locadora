import { randomUUID } from "node:crypto";
import { sql } from "./db.js";

export class DatabaseMYSQL {

// Listagem de vídeos, com opção de busca por título usando o operador LIKE
    async list(search) {
        let locadora;

        if (search) {
            // No mysql2, usamos o caractere "?" como placeholder para evitar SQL Injection
            // O resultado vem como [videos, fields], por isso usamos a desestruturação [videos]
            [locadora] = await sql.execute(
                'SELECT * FROM locadora WHERE nome_loja LIKE ?', 
                [`%${search}%`]
            );
        } else {
            [locadora] = await sql.execute('SELECT * FROM locadora');
        }

        return locadora;
    }

// Criação de um novo vídeo, gerando um ID único usando randomUUID
    async create(locadora) {
        const locadoraId = randomUUID();
        const { nome_loja, periodo_aberto,  quant_filmes, funcionarios_atuais } = locadora;

        // No mysql2, passamos os valores em um array como segundo argumento
        await sql.execute(
            'INSERT INTO locadora (id, nome_loja, periodo_aberto, quant_filmes, funcionarios_atuais) VALUES (?, ?, ?, ?, ?)',
            [locadoraId, nome_loja, periodo_aberto, quant_filmes, funcionarios_atuais]
        );
    }

// Atualização de um vídeo específico usando o ID
    async update(id, locadora) {
        const { nome_loja, periodo_aberto, quant_filmes, funcionarios_atuais } = locadora;
        await sql.execute(
            'UPDATE locadora SET nome_loja = ?, periodo_aberto = ?, quant_filmes = ?, funcionarios_atuais WHERE id = ?',
            [nome_loja, periodo_aberto, quant_filmes, funcionarios_atuais, id]
        );
    }

// Exclusão de um vídeo específico usando o ID
    async delete(id) {
        await sql.execute('DELETE FROM locadora WHERE id = ?', [id]);
    }
}

