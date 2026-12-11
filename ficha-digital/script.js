// ===== 1. Dados fixos =====
const ATRIBUTOS = [
  { id: 'for', nome: 'Força' },
  { id: 'des', nome: 'Destreza' },
  { id: 'con', nome: 'Constituição' },
  { id: 'int', nome: 'Inteligência' },
  { id: 'sab', nome: 'Sabedoria' },
  { id: 'car', nome: 'Carisma' }
];

// ===== 2. Elementos da página =====
const campos = {
  nome: document.getElementById('nome'),
  classe: document.getElementById('classe'),
  nivel: document.getElementById('nivel'),
  hp: document.getElementById('hp'),
  hpmax: document.getElementById('hpmax'),
  notas: document.getElementById('notas')
};
const hpBarra = document.getElementById('hpbarra');
const areaAtributos = document.getElementById('atributos');
const resultado = document.getElementById('resultado');
const historico = document.getElementById('historico');

// Valores iniciais de cada atributo (10 = valor médio)
let valores = { for: 10, des: 10, con: 10, int: 10, sab: 10, car: 10 };

// ===== 3. Funções de cálculo =====
// Regra do D&D: modificador = (valor - 10) / 2, arredondado para baixo
function modificador(valor) {
  return Math.floor((valor - 10) / 2);
}

function comSinal(n) {
  return n >= 0 ? '+' + n : String(n);
}

// Sorteia um número de 1 até "lados"
function rolarDado(lados) {
  return Math.floor(Math.random() * lados) + 1;
}

// ===== 4. Salvar e carregar =====
function salvar() {
  const dados = { valores: valores };
  Object.keys(campos).forEach(function (chave) {
    dados[chave] = campos[chave].value;
  });
  try {
    localStorage.setItem('ficha-rpg', JSON.stringify(dados));
  } catch (erro) { /* sem armazenamento: segue sem salvar */ }
}

function carregar() {
  try {
    const dados = JSON.parse(localStorage.getItem('ficha-rpg'));
    if (!dados) return;
    Object.keys(campos).forEach(function (chave) {
      if (dados[chave] !== undefined) campos[chave].value = dados[chave];
    });
    if (dados.valores) valores = dados.valores;
  } catch (erro) { /* dados corrompidos: começa do zero */ }
}

// ===== 5. Atributos =====
function criarAtributos() {
  areaAtributos.innerHTML = '';
  ATRIBUTOS.forEach(function (a) {
    const caixa = document.createElement('div');
    caixa.className = 'atributo';

    const nome = document.createElement('div');
    nome.className = 'nome';
    nome.textContent = a.nome;

    // O botão mostra o modificador e rola d20 quando clicado
    const botao = document.createElement('button');
    botao.type = 'button';
    botao.className = 'mod';
    botao.id = 'mod-' + a.id;
    botao.setAttribute('aria-label', 'Rolar teste de ' + a.nome);
    botao.addEventListener('click', function () {
      testeDeAtributo(a);
    });

    const campo = document.createElement('input');
    campo.type = 'number';
    campo.min = 1;
    campo.max = 30;
    campo.value = valores[a.id];
    campo.setAttribute('aria-label', 'Valor de ' + a.nome);
    campo.addEventListener('input', function () {
      valores[a.id] = Math.min(30, Math.max(1, Number(campo.value) || 10));
      atualizarModificadores();
      salvar();
    });

    caixa.append(nome, botao, campo);
    areaAtributos.appendChild(caixa);
  });
  atualizarModificadores();
}

function atualizarModificadores() {
  ATRIBUTOS.forEach(function (a) {
    document.getElementById('mod-' + a.id).textContent = comSinal(modificador(valores[a.id]));
  });
}

function testeDeAtributo(a) {
  animar(20, function () { executarRolagem('Teste de ' + a.nome, 1, 20, 0, a.id); });
}

// ===== 6. Vida =====
function atualizarVida() {
  const max = Math.max(1, Number(campos.hpmax.value) || 1);
  let atual = Math.max(0, Number(campos.hp.value) || 0);
  if (atual > max) atual = max;
  campos.hp.value = atual;
  const pct = (atual / max) * 100;
  hpBarra.style.width = pct + '%';
  const barraVida = hpBarra.parentElement;
  barraVida.setAttribute('aria-valuemax', max);
  barraVida.setAttribute('aria-valuenow', atual);
  // verde com bastante vida, dourado no meio, rosa quando está crítico
  hpBarra.style.background = pct > 50 ? 'var(--teal)' : pct > 25 ? 'var(--gold)' : 'var(--magenta)';
}

function mudarVida(delta) {
  campos.hp.value = (Number(campos.hp.value) || 0) + delta;
  atualizarVida();
  salvar();
}

// ===== 7. Rolador de dados =====
// Mostra o resultado grande e guarda no histórico (as 6 últimas rolagens)
function mostrar(texto, total, titulo, conta) {
  resultado.textContent = texto;
  const item = document.createElement('li');
  const t = document.createElement('span');
  t.className = 'h-titulo';
  t.textContent = titulo || 'Rolagem livre';
  const c = document.createElement('span');
  c.className = 'h-conta';
  c.textContent = conta;
  const n = document.createElement('b');
  n.className = 'h-total';
  n.textContent = total;
  item.append(t, c, n);
  historico.prepend(item);
  while (historico.children.length > 6) historico.lastChild.remove();
  return total;
}

document.getElementById('limpar-hist').addEventListener('click', function () {
  historico.innerHTML = '';
  resultado.textContent = 'Pronto para rolar.';
});

const seletorAtributo = document.getElementById('atributo-dado');
ATRIBUTOS.forEach(function (a) {
  const o = document.createElement('option');
  o.value = a.id; o.textContent = a.nome;
  seletorAtributo.appendChild(o);
});

// Animação: números sorteados passam rápido antes do resultado final
let rolando = false;
function animar(lados, final) {
  if (rolando) return;
  rolando = true;
  const num = document.getElementById('dado-num');
  const visual = document.getElementById('dado-visual');
  const reduz = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const inicio = Date.now();
  visual.classList.add('rolando');
  const t = setInterval(function () {
    num.textContent = rolarDado(lados);
    if (Date.now() - inicio >= (reduz ? 0 : 800)) {
      clearInterval(t);
      visual.classList.remove('rolando');
      rolando = false;
      final();
    }
  }, 70);
}

// Faz a rolagem de verdade: dados + bônus + modificador do atributo (opcional)
function executarRolagem(titulo, qtd, lados, bonus, atributoId) {
  const rolagens = [];
  for (let i = 0; i < qtd; i++) rolagens.push(rolarDado(lados));
  const soma = rolagens.reduce(function (a, b) { return a + b; }, 0);
  let texto = (titulo ? titulo + ': ' : '') + qtd + 'd' + lados + ' [' + rolagens.join(', ') + ']';
  let mod = 0;
  const attr = ATRIBUTOS.find(function (a) { return a.id === atributoId; });
  if (attr) {
    mod = modificador(valores[attr.id]);
    texto += ' ' + comSinal(mod) + ' (' + attr.nome + ')';
  }
  if (bonus !== 0) texto += ' ' + comSinal(bonus);
  const total = soma + mod + bonus;
  texto += ' = ' + total;
  if (qtd === 1 && lados === 20) {
    if (rolagens[0] === 20) texto += ' · Sucesso crítico!';
    if (rolagens[0] === 1) texto += ' · Falha crítica!';
  }
  document.getElementById('dado-num').textContent = total;
  mostrar(texto, total, titulo, titulo ? texto.slice(titulo.length + 2) : texto);
}

document.getElementById('rolar').addEventListener('click', function () {
  const qtd = Math.min(20, Math.max(1, Number(document.getElementById('qtd').value) || 1));
  const lados = Number(document.getElementById('lados').value);
  const bonus = Number(document.getElementById('bonus').value) || 0;
  const atributoId = seletorAtributo.value;
  animar(lados, function () { executarRolagem('', qtd, lados, bonus, atributoId); });
});

// ===== Habilidades (3 espaços) =====
const CHAVE_HAB = 'ficha-digital-habilidades';
let habilidades = [0, 1, 2].map(function () { return { nome: '', qtd: 1, lados: 20, atributo: '', bonus: 0 }; });
try {
  const guardadas = JSON.parse(localStorage.getItem(CHAVE_HAB));
  if (Array.isArray(guardadas) && guardadas.length === 3) habilidades = guardadas;
} catch (erro) { /* começa vazio */ }

function salvarHabilidades() {
  try { localStorage.setItem(CHAVE_HAB, JSON.stringify(habilidades)); } catch (erro) {}
}

function campoHab(rotulo, elemento) {
  const l = document.createElement('label');
  l.append(rotulo, elemento);
  return l;
}

function criarHabilidades() {
  const area = document.getElementById('habilidades');
  area.innerHTML = '';
  habilidades.forEach(function (h, i) {
    const cartao = document.createElement('div');
    cartao.className = 'habilidade';

    const nome = document.createElement('input');
    nome.type = 'text'; nome.maxLength = 30; nome.value = h.nome;
    nome.placeholder = 'Ex.: Canção de Cura';
    nome.addEventListener('input', function () { h.nome = nome.value; salvarHabilidades(); });

    const qtd = document.createElement('input');
    qtd.type = 'number'; qtd.min = 1; qtd.max = 20; qtd.value = h.qtd;
    qtd.addEventListener('input', function () { h.qtd = Math.min(20, Math.max(1, Number(qtd.value) || 1)); salvarHabilidades(); });

    const lados = document.createElement('select');
    [4, 6, 8, 10, 12, 20, 100].forEach(function (n) {
      const o = document.createElement('option');
      o.value = n; o.textContent = 'd' + n; lados.appendChild(o);
    });
    lados.value = h.lados;
    lados.addEventListener('change', function () { h.lados = Number(lados.value); salvarHabilidades(); });

    const atributo = document.createElement('select');
    const nenhum = document.createElement('option');
    nenhum.value = ''; nenhum.textContent = 'Nenhum'; atributo.appendChild(nenhum);
    ATRIBUTOS.forEach(function (a) {
      const o = document.createElement('option');
      o.value = a.id; o.textContent = a.nome; atributo.appendChild(o);
    });
    atributo.value = h.atributo;
    atributo.addEventListener('change', function () { h.atributo = atributo.value; salvarHabilidades(); });

    const bonus = document.createElement('input');
    bonus.type = 'number'; bonus.value = h.bonus;
    bonus.addEventListener('input', function () { h.bonus = Number(bonus.value) || 0; salvarHabilidades(); });

    const usar = document.createElement('button');
    usar.type = 'button'; usar.className = 'btn'; usar.textContent = 'Usar';
    usar.addEventListener('click', function () {
      animar(h.lados, function () {
        executarRolagem(h.nome.trim() || 'Habilidade ' + (i + 1), h.qtd, h.lados, h.bonus, h.atributo);
      });
    });

    const topo = campoHab('Habilidade ' + (i + 1), nome);
    topo.className = 'hab-nome';
    cartao.append(topo, campoHab('Qtd.', qtd), campoHab('Dado', lados), campoHab('Atributo', atributo), campoHab('Bônus', bonus), usar);
    area.appendChild(cartao);
  });
}

// ===== 8. Eventos gerais =====
document.getElementById('menos').addEventListener('click', function () { mudarVida(-1); });
document.getElementById('mais').addEventListener('click', function () { mudarVida(1); });

Object.keys(campos).forEach(function (chave) {
  campos[chave].addEventListener('input', function () {
    if (chave === 'hp' || chave === 'hpmax') atualizarVida();
    salvar();
  });
});

document.getElementById('resetar').addEventListener('click', function () {
  if (confirm('Apagar toda a ficha? Isso não pode ser desfeito.')) {
    try { localStorage.removeItem('ficha-rpg'); } catch (erro) {}
    location.reload();
  }
});

// ===== 9. Começar =====
carregar();
criarAtributos();
atualizarVida();
criarHabilidades();
