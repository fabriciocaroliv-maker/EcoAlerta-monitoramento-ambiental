// Elementos do DOM
const formOcorrencia = document.getElementById('form-ocorrencia');
const selectPrioridade = document.getElementById('prioridade');
const avisoPrioridadeAlta = document.getElementById('aviso-prioridade-alta');
const mensagemFeedback = document.getElementById('mensagem-feedback');
const listaOcorrencias = document.getElementById('lista-ocorrencias');
const filtroPrioridade = document.getElementById('filtro-prioridade');
const totalOcorrenciasEl = document.getElementById('total-ocorrencias');
const totalAltaEl = document.getElementById('total-alta');

// Armazena em memória os registros carregados do MongoDB para filtragem instantânea
let todasOcorrencias = [];

// 1. Evento: Exibe aviso visual quando a prioridade "Alta" é selecionada
selectPrioridade.addEventListener('change', () => {
  if (selectPrioridade.value === 'Alta') {
    avisoPrioridadeAlta.classList.remove('oculto');
  } else {
    avisoPrioridadeAlta.classList.add('oculto');
  }
});

// Função auxiliar para exibir mensagens de feedback na tela
function mostrarFeedback(texto, tipo) {
  mensagemFeedback.textContent = texto;
  mensagemFeedback.className = `feedback ${tipo}`;
}

// 2. Evento: Validação e envio do formulário via POST
formOcorrencia.addEventListener('submit', async (evento) => {
  evento.preventDefault();

  const local = document.getElementById('local').value.trim();
  const categoria = document.getElementById('categoria').value.trim();
  const prioridade = selectPrioridade.value.trim();
  const descricao = document.getElementById('descricao').value.trim();

  // Validação de campos obrigatórios no front-end
  if (!local || !categoria || !prioridade || !descricao) {
    mostrarFeedback('Por favor, preencha todos os campos obrigatórios antes de enviar.', 'erro');
    return;
  }

  try {
    const resposta = await fetch('/ocorrencias', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ local, categoria, prioridade, descricao })
    });

    const dados = await resposta.json();

    if (!resposta.ok) {
      mostrarFeedback(dados.erro || 'Erro ao cadastrar ocorrência.', 'erro');
      return;
    }

    // Sucesso: limpa o formulário, esconde o alerta de prioridade alta e recarrega a lista
    mostrarFeedback(dados.mensagem, 'sucesso');
    formOcorrencia.reset();
    avisoPrioridadeAlta.classList.add('oculto');
    carregarOcorrencias();
  } catch (erro) {
    mostrarFeedback('Falha de comunicação com o servidor.', 'erro');
  }
});

// 3. Consulta os registros salvos no MongoDB via GET
async function carregarOcorrencias() {
  try {
    const resposta = await fetch('/api/ocorrencias');
    todasOcorrencias = await resposta.json();

    atualizarDashboard();
    renderizarLista();
  } catch (erro) {
    listaOcorrencias.innerHTML = '<p class="texto-vazio">Erro ao carregar os registros do banco de dados.</p>';
  }
}

// 4. Atualiza os indicadores numéricos do Dashboard
function atualizarDashboard() {
  const total = todasOcorrencias.length;
  const totalAlta = todasOcorrencias.filter((item) => item.prioridade === 'Alta').length;

  totalOcorrenciasEl.textContent = total;
  totalAltaEl.textContent = totalAlta;
}

// 5. Renderiza os cards na tela aplicando o filtro selecionado
function renderizarLista() {
  const filtro = filtroPrioridade.value;

  const filtradas = filtro === 'Todas'
    ? todasOcorrencias
    : todasOcorrencias.filter((item) => item.prioridade === filtro);

  if (filtradas.length === 0) {
    listaOcorrencias.innerHTML = '<p class="texto-vazio">Nenhuma ocorrência encontrada para este filtro.</p>';
    return;
  }

  listaOcorrencias.innerHTML = filtradas.map((item) => {
    // Define classes de estilo de acordo com a prioridade
    let classeCard = 'prioridade-baixa';
    let classeBadge = 'badge-baixa';

    if (item.prioridade === 'Alta') {
      classeCard = 'prioridade-alta';
      classeBadge = 'badge-alta';
    } else if (item.prioridade === 'Média') {
      classeCard = 'prioridade-media';
      classeBadge = 'badge-media';
    }

    const dataFormatada = new Date(item.dataRegistro).toLocaleString('pt-BR');

    return `
      <article class="card-ocorrencia ${classeCard}">
        <div class="card-topo">
          <span class="card-categoria">${item.categoria}</span>
          <span class="badge-prioridade ${classeBadge}">${item.prioridade}</span>
        </div>
        <p class="card-local"><strong>Local:</strong> ${item.local}</p>
        <p class="card-descricao">${item.descricao}</p>
        <span class="card-data">Registrado em: ${dataFormatada}</span>
      </article>
    `;
  }).join('');
}

// Evento de filtro visual por prioridade
filtroPrioridade.addEventListener('change', renderizarLista);

// Carrega os dados assim que a página é aberta
carregarOcorrencias();