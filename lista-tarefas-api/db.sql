// Database Manager
CREATE DATABASE lista_tarefas_db;

USE lista_tarefas_db;

CREATE TABLE tarefas(
	id INTEGER AUTO_INCREMENT,
	descricao TEXT,
	data DATE,
	concluida BOOLEAN,
	PRIMARY KEY (id)
);

// listagem de tarefas
SELECT * FROM tarefas;  

// Inserir os ddos na tabela
INSERT INTO 
	tarefas(descricao, DATA, concluida) 
VALUES 
	("Tarefa 1", "2026-01-16", FALSE); 

// Alterar a informação DO registo na tabela
UPDATE 
	tarefas 
SET 
	descricao="Tarefa alterada",
	DATA="2026-01-20",
	concluida=true
WHERE id=1;	

// Remover um registrar da tabela
DELETE FROM tarefas
WHERE id=2;

// CRIAR TABELA PARA USUÁRIO
CREATE TABLE usuarios (
	id INTEGER AUTO_INCREMENT,
	nome VARCHAR(255),
	email VARCHAR(255) UNIQUE,
	senha_hash  TEXT,

	PRIMARY KEY(id)
);