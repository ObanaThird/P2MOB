import * as SQLite from "expo-sqlite";

const bancoDeDados = SQLite.openDatabaseSync("gastos.db");

export const iniciarBanco = () => {
  bancoDeDados.execSync(
    "CREATE TABLE IF NOT EXISTS gastos (id INTEGER PRIMARY KEY AUTOINCREMENT, descricao TEXT, categoria TEXT, valor REAL, data TEXT);",
  );
};

export const adicionarGasto = (descricao, categoria, valor, data, sucesso) => {
  const resultado = bancoDeDados.runSync(
    "INSERT INTO gastos (descricao, categoria, valor, data) VALUES (?, ?, ?, ?)",
    descricao,
    categoria,
    valor,
    data,
  );
  sucesso(resultado);
};

export const listarGastos = (sucesso) => {
  const dados = bancoDeDados.getAllSync("SELECT * FROM gastos");
  sucesso(dados);
};

export const excluirGasto = (id, sucesso) => {
  const resultado = bancoDeDados.runSync("DELETE FROM gastos WHERE id = ?", id);
  sucesso(resultado);
};

export const editarGasto = (id, descricao, categoria, valor, data, sucesso) => {
  const resultado = bancoDeDados.runSync(
    "UPDATE gastos SET descricao = ?, categoria = ?, valor = ?, data = ? WHERE id = ?",
    descricao,
    categoria,
    valor,
    data,
    id,
  );
  sucesso(resultado);
};
