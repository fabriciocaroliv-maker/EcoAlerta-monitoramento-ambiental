const mongoose = require('mongoose');

const ocorrenciaSchema = new mongoose.Schema({
  local: { type: String, required: true, trim: true },
  categoria: { type: String, required: true, trim: true },
  descricao: { type: String, required: true, trim: true },
  prioridade: {
    type: String,
    enum: ['Baixa', 'Média', 'Alta'],
    required: true
  },
  dataRegistro: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Ocorrencia', ocorrenciaSchema);