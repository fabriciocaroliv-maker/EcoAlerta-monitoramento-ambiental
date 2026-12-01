const express = require('express');
const router = express.Router();
const Ocorrencia = require('../models/Ocorrencia');

// GET: consulta todos os registros
router.get('/api/ocorrencias', async (req, res) => {
  try {
    const ocorrencias = await Ocorrencia.find().sort({ dataRegistro: -1 });
    res.status(200).json(ocorrencias);
  } catch (erro) {
    res.status(500).json({ erro: 'Erro ao buscar ocorrências no banco.' });
  }
});

// POST: recebe o formulário, valida e salva no MongoDB
router.post('/ocorrencias', async (req, res) => {
  try {
    const { local, categoria, descricao, prioridade } = req.body;

    if (!local || !categoria || !descricao || !prioridade) {
      return res.status(400).json({ erro: 'Todos os campos são obrigatórios.' });
    }

    const novaOcorrencia = new Ocorrencia({
      local,
      categoria,
      descricao,
      prioridade
    });

    await novaOcorrencia.save();
    res.status(201).json({
      mensagem: 'Ocorrência registrada com sucesso!',
      ocorrencia: novaOcorrencia
    });
  } catch (erro) {
    res.status(500).json({ erro: 'Erro ao salvar ocorrência.' });
  }
});

module.exports = router;