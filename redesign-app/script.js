document.getElementById('ano').textContent = new Date().getFullYear();

// ===== Trocar de tela nos dois celulares ao mesmo tempo =====
const botoesTela = document.querySelectorAll('.seg button');

function irPara(nome) {
  document.querySelectorAll('.fone .tela').forEach(function (t) {
    t.classList.toggle('ativa', t.dataset.t === nome);
  });
  botoesTela.forEach(function (b) {
    b.setAttribute('aria-pressed', b.dataset.tela === nome);
  });
}

botoesTela.forEach(function (b) {
  b.addEventListener('click', function () { irPara(b.dataset.tela); });
});

// Atalhos dentro do app novo (ex.: "Reportar um problema")
document.querySelectorAll('[data-ir]').forEach(function (el) {
  el.addEventListener('click', function () { irPara(el.dataset.ir); });
});

// ===== Assistente de 3 passos: Reportar problema =====
const passos = document.querySelectorAll('.w-passo');
const barra = document.getElementById('w-barra');
const contador = document.getElementById('w-contador');
const proximo = document.getElementById('w-prox');
const voltar = document.getElementById('w-voltar');
const tipoResumo = document.getElementById('w-tipo');
const chips = document.querySelectorAll('.d-chips button');
let passoAtual = 1;
let tipoEscolhido = '';

function mostrarPasso(n) {
  passoAtual = n;
  passos.forEach(function (p) { p.hidden = Number(p.dataset.passo) !== n; });
  const concluido = n === 4;
  barra.style.width = (concluido ? 100 : n * 33.3) + '%';
  contador.textContent = concluido ? 'Tudo certo' : 'Passo ' + n + ' de 3';
  proximo.hidden = concluido;
  voltar.hidden = n === 1 || concluido;
  proximo.textContent = n === 3 ? 'Enviar pedido' : 'Continuar';
  proximo.disabled = n === 1 && tipoEscolhido === '';
}

chips.forEach(function (chip) {
  chip.addEventListener('click', function () {
    chips.forEach(function (c) { c.setAttribute('aria-pressed', c === chip); });
    tipoEscolhido = chip.textContent.replace(/^\S+\s/, '');
    tipoResumo.textContent = tipoEscolhido;
    proximo.disabled = false;
  });
});

proximo.addEventListener('click', function () { mostrarPasso(passoAtual + 1); });
voltar.addEventListener('click', function () { mostrarPasso(passoAtual - 1); });
mostrarPasso(1);
