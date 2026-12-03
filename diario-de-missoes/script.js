// ===== 1. Elementos da página =====
const form = document.getElementById('form');
const entrada = document.getElementById('entrada');
const descricaoEl = document.getElementById('descricao');
const categoriaEl = document.getElementById('categoria');
const prazoEl = document.getElementById('prazo');
const novaCatBtn = document.getElementById('nova-cat-btn');
const novaCatBox = document.getElementById('nova-cat');
const novaCatNome = document.getElementById('nova-cat-nome');
const filtroCatEl = document.getElementById('filtro-categoria');
const lista = document.getElementById('lista');
const vazio = document.getElementById('vazio');
const contador = document.getElementById('contador');
const botaoLimpar = document.getElementById('limpar');
const botoesFiltro = document.querySelectorAll('.filtro');

const nivelEl = document.getElementById('nivel');
const patenteEl = document.getElementById('patente');
const patenteIcone = document.getElementById('patente-icone');
const avisoEl = document.getElementById('aviso');
const xpTexto = document.getElementById('xp-texto');
const barra = document.getElementById('barra');
const barraPreenchida = document.getElementById('barra-preenchida');

const XP_POR_NIVEL = 5;

// Patentes: uma para cada nível (do 10 em diante continua a última)
const PATENTES = [
  { nome: 'Recruta', icone: 'pergaminho' },
  { nome: 'Aprendiz', icone: 'pocao' },
  { nome: 'Escudeiro', icone: 'escudo' },
  { nome: 'Aventureiro', icone: 'espada' },
  { nome: 'Cavaleiro', icone: 'estrela' },
  { nome: 'Veterano', icone: 'chama' },
  { nome: 'Campeão', icone: 'cristal' },
  { nome: 'Herói', icone: 'coracao' },
  { nome: 'Lendário', icone: 'caveira' },
  { nome: 'Mestre da Guilda', icone: 'dado' }
];

// ===== 2. Estado do app =====
// Missão: { id, texto, descricao, categoria, prazo ('AAAA-MM-DD' ou ''), feita }
let missoes = [];
let categorias = ['Pessoal', 'Estudos', 'Trabalho', 'Casa'];
let xp = 0;
let filtroAtual = 'todas';
let filtroCategoria = '';

// ===== 3. Salvar e carregar =====
function salvar() {
  try {
    localStorage.setItem('diario-missoes', JSON.stringify({ missoes, xp, categorias }));
  } catch (erro) { /* sem armazenamento: o app continua funcionando */ }
}

function carregar() {
  try {
    const dados = JSON.parse(localStorage.getItem('diario-missoes'));
    if (dados) {
      missoes = dados.missoes || [];
      xp = dados.xp || 0;
      if (Array.isArray(dados.categorias) && dados.categorias.length) categorias = dados.categorias;
    }
  } catch (erro) {
    missoes = []; xp = 0;
  }
}

// ===== 4. Datas =====
function hojeTexto() {
  const d = new Date();
  return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
}

function dataBR(texto) {
  const p = texto.split('-');
  return p[2] + '/' + p[1] + '/' + p[0];
}

// Retorna o texto e o tipo do selo de prazo
function seloPrazo(m) {
  if (!m.prazo) return null;
  if (m.feita) return { texto: 'Prazo: ' + dataBR(m.prazo), tipo: '' };
  const hoje = hojeTexto();
  if (m.prazo < hoje) return { texto: 'Atrasada · ' + dataBR(m.prazo), tipo: 'atraso' };
  if (m.prazo === hoje) return { texto: 'Vence hoje', tipo: 'hoje' };
  return { texto: 'Prazo: ' + dataBR(m.prazo), tipo: '' };
}

// ===== 5. Categorias =====
function preencherCategorias() {
  const atualForm = categoriaEl.value;
  categoriaEl.innerHTML = '';
  categorias.forEach(function (c) {
    const o = document.createElement('option');
    o.value = c; o.textContent = c;
    categoriaEl.appendChild(o);
  });
  if (categorias.indexOf(atualForm) !== -1) categoriaEl.value = atualForm;

  const atualFiltro = filtroCategoria;
  filtroCatEl.innerHTML = '';
  const todas = document.createElement('option');
  todas.value = ''; todas.textContent = 'Todas as categorias';
  filtroCatEl.appendChild(todas);
  categorias.forEach(function (c) {
    const o = document.createElement('option');
    o.value = c; o.textContent = c;
    filtroCatEl.appendChild(o);
  });
  filtroCatEl.value = categorias.indexOf(atualFiltro) !== -1 ? atualFiltro : '';
}

function criarCategoria() {
  const nome = novaCatNome.value.trim();
  if (!nome) { novaCatNome.focus(); return; }
  const existente = categorias.find(function (c) { return c.toLowerCase() === nome.toLowerCase(); });
  if (!existente) categorias.push(nome);
  preencherCategorias();
  categoriaEl.value = existente || nome;
  novaCatNome.value = '';
  novaCatBox.hidden = true;
  novaCatBtn.setAttribute('aria-expanded', 'false');
  salvar();
}

novaCatBtn.addEventListener('click', function () {
  novaCatBox.hidden = !novaCatBox.hidden;
  novaCatBtn.setAttribute('aria-expanded', String(!novaCatBox.hidden));
  if (!novaCatBox.hidden) novaCatNome.focus();
});
document.getElementById('nova-cat-ok').addEventListener('click', criarCategoria);
novaCatNome.addEventListener('keydown', function (e) {
  if (e.key === 'Enter') { e.preventDefault(); criarCategoria(); }
});
filtroCatEl.addEventListener('change', function () {
  filtroCategoria = filtroCatEl.value;
  desenhar();
});

// ===== 6. Herói (nível, patente e XP) =====
function dadosDoNivel(nivel) {
  return PATENTES[Math.min(nivel, PATENTES.length) - 1];
}

function atualizarHeroi() {
  const nivel = Math.floor(xp / XP_POR_NIVEL) + 1;
  const xpNoNivel = xp % XP_POR_NIVEL;
  const p = dadosDoNivel(nivel);
  nivelEl.textContent = nivel;
  patenteEl.textContent = p.nome;
  patenteIcone.innerHTML = '';
  patenteIcone.setAttribute('data-icone', p.icone);
  if (window.PixelIcons) PixelIcons.render(patenteIcone.parentNode);
  xpTexto.textContent = xpNoNivel + ' / ' + XP_POR_NIVEL + ' XP';
  barraPreenchida.style.width = (xpNoNivel / XP_POR_NIVEL) * 100 + '%';
  barra.setAttribute('aria-valuenow', xpNoNivel);
}

function nivelDe(valorXp) { return Math.floor(valorXp / XP_POR_NIVEL) + 1; }

function avisarNivel(nivel) {
  avisoEl.textContent = 'Subiu de nível! Você agora é ' + dadosDoNivel(nivel).nome + '.';
  avisoEl.classList.remove('piscar');
  void avisoEl.offsetWidth; // reinicia a animação
  avisoEl.classList.add('piscar');
}

// ===== 7. Desenhar a tela =====
function selo(texto, classe) {
  const s = document.createElement('span');
  s.className = 'selo ' + (classe || '');
  s.textContent = texto;
  return s;
}

function desenhar() {
  lista.innerHTML = '';

  const visiveis = missoes.filter(function (m) {
    if (filtroAtual === 'pendentes' && m.feita) return false;
    if (filtroAtual === 'concluidas' && !m.feita) return false;
    if (filtroCategoria && m.categoria !== filtroCategoria) return false;
    return true;
  });

  visiveis.forEach(function (m) {
    const li = document.createElement('li');
    li.className = 'item' + (m.feita ? ' feita' : '');

    const check = document.createElement('input');
    check.type = 'checkbox';
    check.checked = m.feita;
    check.setAttribute('aria-label', 'Concluir: ' + m.texto);
    check.addEventListener('change', function () { alternar(m.id); });

    const corpo = document.createElement('div');
    corpo.className = 'corpo';
    const titulo = document.createElement('span');
    titulo.className = 'texto';
    titulo.textContent = m.texto; // textContent evita código malicioso na tela
    corpo.appendChild(titulo);

    const selos = document.createElement('div');
    selos.className = 'selos';
    if (m.categoria) selos.appendChild(selo(m.categoria, 'cat'));
    const prazo = seloPrazo(m);
    if (prazo) selos.appendChild(selo(prazo.texto, prazo.tipo));
    if (selos.children.length) corpo.appendChild(selos);

    if (m.descricao) {
      const desc = document.createElement('p');
      desc.className = 'desc';
      desc.textContent = m.descricao;
      corpo.appendChild(desc);
    }

    const remover = document.createElement('button');
    remover.className = 'remover';
    remover.type = 'button';
    remover.textContent = '✕';
    remover.setAttribute('aria-label', 'Remover: ' + m.texto);
    remover.addEventListener('click', function () { remover_(m.id); });

    li.append(check, corpo, remover);
    lista.appendChild(li);
  });

  vazio.hidden = visiveis.length > 0;
  const pendentes = missoes.filter(function (m) { return !m.feita; }).length;
  contador.textContent = pendentes + (pendentes === 1 ? ' missão pendente' : ' missões pendentes');
  atualizarHeroi();
}

// ===== 8. Ações =====
function alternar(id) {
  const missao = missoes.find(function (m) { return m.id === id; });
  if (!missao) return;
  const nivelAntes = nivelDe(xp);
  missao.feita = !missao.feita;
  xp = missao.feita ? xp + 1 : Math.max(0, xp - 1);
  salvar();
  desenhar();
  if (nivelDe(xp) > nivelAntes) avisarNivel(nivelDe(xp));
}

function remover_(id) {
  missoes = missoes.filter(function (m) { return m.id !== id; });
  salvar();
  desenhar();
}

form.addEventListener('submit', function (evento) {
  evento.preventDefault();
  const texto = entrada.value.trim();
  if (texto === '') return;
  missoes.push({
    id: Date.now(),
    texto: texto,
    descricao: descricaoEl.value.trim(),
    categoria: categoriaEl.value,
    prazo: prazoEl.value,
    feita: false
  });
  salvar();
  desenhar();
  entrada.value = '';
  descricaoEl.value = '';
  prazoEl.value = '';
  entrada.focus();
});

botoesFiltro.forEach(function (botao) {
  botao.addEventListener('click', function () {
    filtroAtual = botao.dataset.filtro;
    botoesFiltro.forEach(function (b) {
      b.classList.toggle('ativo', b === botao);
      b.setAttribute('aria-pressed', b === botao);
    });
    desenhar();
  });
});

botaoLimpar.addEventListener('click', function () {
  missoes = missoes.filter(function (m) { return !m.feita; });
  salvar();
  desenhar();
});

// ===== 9. Começar =====
carregar();
preencherCategorias();
desenhar();
