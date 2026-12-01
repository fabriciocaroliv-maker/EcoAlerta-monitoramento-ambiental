/* =========================================================
   EcoAlerta - servidor principal (Node.js + Express)
   Responsável por: arquivos estáticos, rotas, página 404
   e inicialização da conexão com o MongoDB.
   ========================================================= */

require('dotenv').config();

const path = require('path');
const express = require('express');

const conectarBanco = require('./config/db');
const rotasOcorrencias = require('./routes/ocorrencias');

const app = express();
const PORTA = process.env.PORT || 3000;

// ---------- Middlewares ----------
// Leitura dos dados enviados pelo formulário HTML (application/x-www-form-urlencoded)
app.use(express.urlencoded({ extended: true }));
// Leitura de JSON (útil para testar a API)
app.use(express.json());

// Disponibilização dos arquivos estáticos (HTML, CSS, JS, imagens)
app.use(express.static(path.join(__dirname, 'public')));

// ---------- Rotas ----------
// GET: acesso à interface principal (cadastro, consulta e dashboard)
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Rotas de ocorrências (GET /api/ocorrencias e POST /ocorrencias)
app.use(rotasOcorrencias);

// ---------- Página 404 (rotas inexistentes) ----------
app.use((req, res) => {
  res.status(404).sendFile(path.join(__dirname, 'public', '404.html'));
});

// ---------- Inicialização ----------
conectarBanco().then(() => {
  app.listen(PORTA, () => {
    console.log(`Servidor rodando em http://localhost:${PORTA}`);
  });
});