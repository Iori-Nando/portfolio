document.getElementById('ano').textContent = new Date().getFullYear();

// ===== Menu mobile =====
const menuBtn = document.querySelector('.menu-btn');
const menu = document.getElementById('menu');
function fecharMenu() {
  menu.classList.remove('aberto');
  menuBtn.setAttribute('aria-expanded', 'false');
  menuBtn.setAttribute('aria-label', 'Abrir menu');
}
menuBtn.addEventListener('click', function () {
  const aberto = menu.classList.toggle('aberto');
  menuBtn.setAttribute('aria-expanded', String(aberto));
  menuBtn.setAttribute('aria-label', aberto ? 'Fechar menu' : 'Abrir menu');
});
menu.querySelectorAll('a').forEach(function (l) { l.addEventListener('click', fecharMenu); });

/* =====================================================
   TRILHAS E SONS AMBIENTE GERADOS EM CÓDIGO (Web Audio API)
   Sem arquivos de áudio. Cada cena tem:
   1) música: melodia (flauta/pulso), harpa em arpejo, baixo e percussão
   2) ambiente: sons raros, suaves e limpos (nada de ruído contínuo)
   Tudo passa por um reverb curto, que dá espaço e suaviza o som.
   ===================================================== */
const NOTAS = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
function midi(nome) {
  const m = /^([A-G])(#|b)?(\d)$/.exec(nome);
  return 12 * (Number(m[3]) + 1) + NOTAS[m[1]] + (m[2] === '#' ? 1 : m[2] === 'b' ? -1 : 0);
}
function hz(m) { return 440 * Math.pow(2, (m - 69) / 12); }

// Melodia em texto: "nota:duração" em semicolcheias (16 = 1 compasso). "r" = pausa.
function lerMelodia(texto) {
  const eventos = {};
  let p = 0;
  texto.trim().split(/\s+/).forEach(function (tk) {
    const partes = tk.split(':'), len = Number(partes[1]);
    if (partes[0] !== 'r') eventos[p] = { m: midi(partes[0]), len: len };
    p += len;
  });
  return eventos;
}

// Cada cena: 8 compassos que se repetem. acordes = notas da harpa/pad; baixo = nota raiz de cada compasso
const CENAS = {
  taverna: {
    nome: 'Taverna', bpm: 116,
    eq: [1,1,1,1,0.9,0.8,1,1,1,1.3],
    melodia: lerMelodia('D5:4 G5:4 F#5:2 G5:2 A5:4  B5:4 G5:4 E5:4 G5:4  E5:4 G5:2 E5:2 C5:4 E5:4  D5:6 F#5:2 A5:4 F#5:4 ' +
                        'G5:4 B5:4 A5:2 G5:2 D5:4  E5:4 G5:4 B5:4 G5:4  C6:4 B5:2 A5:2 E5:4 A5:4  A5:4 F#5:4 D5:4 r:4'),
    acordes: [[55,59,62],[52,55,59],[48,52,55],[50,54,57],[55,59,62],[52,55,59],[57,60,64],[50,54,57]],
    baixo: [43,40,36,38,43,40,45,38],
    lead: { tipo: 'square', vol: 0.045, filtro: 2400, vib: 4, ataque: 0.012, wet: 0.25 }
  },
  floresta: {
    nome: 'Floresta', bpm: 84,
    eq: [0.6,0.7,0.9,0.7,0.7,0.7,1,3,1.8,3.5],
    melodia: lerMelodia('A4:6 D5:2 F#5:8  E5:4 D5:4 B4:8  B4:4 D5:4 G5:8  C#5:8 E5:4 A4:4  ' +
                        'F#5:6 A5:2 D6:8  C#6:4 A5:4 F#5:8  G5:6 F#5:2 E5:4 D5:4  C#5:8 E5:6 r:2'),
    acordes: [[50,54,57],[47,50,54],[55,59,62],[57,61,64],[50,54,57],[54,57,61],[55,59,62],[57,61,64]],
    baixo: [38,35,43,45,38,42,43,45],
    lead: { tipo: 'sine', vol: 0.11, filtro: 0, vib: 10, ataque: 0.08, wet: 0.5, sopro: true }
  },
  masmorra: {
    nome: 'Masmorra', bpm: 64,
    eq: [0.45,0.6,0.9,0.8,0.6,2.2,1.4,1.8,3,6],
    melodia: lerMelodia('r:4 A4:4 D5:4 C5:4  Bb4:8 D5:4 F5:4  G5:6 F5:2 D5:8  C#5:8 E5:4 r:4  ' +
                        'D5:4 F5:4 A5:8  G5:4 F5:4 D5:8  E5:4 C#5:4 A4:8  D5:12 r:4'),
    acordes: [[50,53,57],[46,50,53],[43,46,50],[45,49,52],[50,53,57],[46,50,53],[45,49,52],[50,53,57]],
    baixo: [38,34,31,33,38,34,33,38],
    lead: { tipo: 'triangle', vol: 0.1, filtro: 1800, vib: 8, ataque: 0.1, wet: 0.6 }
  },
  batalha: {
    nome: 'Batalha', bpm: 150,
    eq: [0.55,0.9,1.1,1.1,0.8,0.8,1.1,1,1,1.1],
    melodia: lerMelodia('E5:2 G5:2 B5:4 A5:2 G5:2 E5:4  C5:2 E5:2 G5:4 F5:2 E5:2 C5:4  D5:2 F#5:2 A5:4 G5:2 F#5:2 D5:4  B4:2 D#5:2 F#5:4 A5:2 F#5:2 B5:4  ' +
                        'E5:4 B5:4 A5:2 G5:2 F#5:2 E5:2  C6:4 B5:4 A5:2 G5:2 E5:4  F#5:4 A5:4 D6:4 A5:4  B5:6 A5:2 F#5:4 D#5:4'),
    acordes: [[52,55,59],[48,52,55],[50,54,57],[47,51,54],[52,55,59],[48,52,55],[50,54,57],[47,51,54]],
    baixo: [40,36,38,35,40,36,38,35],
    lead: { tipo: 'square', vol: 0.05, filtro: 3000, vib: 0, ataque: 0.008, wet: 0.15 }
  }
};

let ctx = null, bus = null, volume = null, reverb = null, analyser = null, dadosFreq = null, ruidoBuf = null;
let timer = null, tocando = false, cenaAtual = 'taverna', passo = 0, proximo = 0, ambiente = null;

function aleatorio(a, b) { return a + Math.random() * (b - a); }

// ----- Peças básicas de som -----
function ligar(no, wet, destino) {
  no.connect(destino || bus);
  if (wet && reverb) {
    const w = ctx.createGain();
    w.gain.value = wet;
    no.connect(w);
    w.connect(reverb);
  }
}

// Uma nota com envelope suave, vibrato e filtro opcionais
function voz(f, t, dur, tipo, vol, o) {
  o = o || {};
  const osc = ctx.createOscillator(), g = ctx.createGain();
  osc.type = tipo;
  osc.frequency.value = f;
  let saida = g;
  if (o.filtro) {
    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass'; lp.frequency.value = o.filtro;
    g.connect(lp); saida = lp;
  }
  const cauda = o.cauda || 0.12, ataque = o.ataque || 0.02;
  if (o.vib) {
    const l = ctx.createOscillator(), lg = ctx.createGain();
    l.frequency.value = 5.2; lg.gain.value = o.vib;
    l.connect(lg); lg.connect(osc.detune);
    l.start(t); l.stop(t + dur + cauda + 0.1);
  }
  g.gain.setValueAtTime(0.0001, t);
  g.gain.linearRampToValueAtTime(vol, t + ataque);
  if (!o.pluck) g.gain.setValueAtTime(vol, t + Math.max(ataque, dur * 0.7));
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur + cauda);
  osc.connect(g);
  ligar(saida, o.wet, o.destino);
  osc.start(t);
  osc.stop(t + dur + cauda + 0.05);
}

function harpa(f, t, vol, wet) {
  voz(f, t, 0.35, 'triangle', vol, { ataque: 0.004, cauda: 0.7, pluck: true, wet: wet });
  voz(f * 2, t, 0.2, 'sine', vol * 0.3, { ataque: 0.004, cauda: 0.4, pluck: true, wet: wet });
}

function ruidoUmaVez(inicio, dur, tipoFiltro, freqFiltro, vol, destino) {
  const fonte = ctx.createBufferSource(), filtro = ctx.createBiquadFilter(), g = ctx.createGain();
  fonte.buffer = ruidoBuf;
  filtro.type = tipoFiltro; filtro.frequency.value = freqFiltro;
  g.gain.setValueAtTime(vol, inicio);
  g.gain.exponentialRampToValueAtTime(0.0001, inicio + dur);
  fonte.connect(filtro); filtro.connect(g); g.connect(destino || bus);
  fonte.start(inicio, Math.random());
  fonte.stop(inicio + dur + 0.05);
}

function bumbo(t, vol) {
  const o = ctx.createOscillator(), g = ctx.createGain();
  o.frequency.setValueAtTime(140, t);
  o.frequency.exponentialRampToValueAtTime(45, t + 0.12);
  g.gain.setValueAtTime(vol, t);
  g.gain.exponentialRampToValueAtTime(0.0001, t + 0.2);
  o.connect(g); ligar(g, 0.1); o.start(t); o.stop(t + 0.25);
}

function caixa(t, vol) {
  ruidoUmaVez(t, 0.1, 'bandpass', 2200, vol);
  voz(200, t, 0.05, 'triangle', vol * 0.5, { ataque: 0.002, cauda: 0.05, pluck: true });
}

// Reverb curto, gerado em código
function criarReverb() {
  const seg = 1.8, n = Math.floor(ctx.sampleRate * seg);
  const buf = ctx.createBuffer(2, n, ctx.sampleRate);
  for (let c = 0; c < 2; c++) {
    const d = buf.getChannelData(c);
    for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, 2.8);
  }
  const cv = ctx.createConvolver(), saida = ctx.createGain();
  cv.buffer = buf; saida.gain.value = 0.5;
  cv.connect(saida); saida.connect(bus);
  return cv;
}

// ----- Música: agenda os sons um pouco antes da hora -----
function tocarPasso(c, p, t, dur16) {
  const compasso = Math.floor(p / 16), q = p % 16;
  const acorde = c.acordes[compasso], raiz = c.baixo[compasso];
  const ev = c.melodia[p];
  const L = c.lead;

  if (ev) {
    const d = ev.len * dur16;
    voz(hz(ev.m), t, d * 0.92, L.tipo, L.vol, { filtro: L.filtro, vib: L.vib, ataque: L.ataque, wet: L.wet, cauda: 0.18 });
    if (L.sopro) voz(hz(ev.m) * 2, t, d * 0.9, 'sine', L.vol * 0.22, { vib: L.vib, ataque: 0.1, wet: L.wet, cauda: 0.2 });
  }

  if (cenaAtual === 'taverna') {
    if (q % 2 === 0) harpa(hz(acorde[[0, 1, 2, 1, 0, 1, 2, 1][q / 2]] + 12), t, 0.05, 0.3);
    if (q === 0 || q === 8) voz(hz(raiz), t, dur16 * 5, 'triangle', 0.1, { filtro: 600, ataque: 0.01, cauda: 0.15 });
    if (q === 0 || q === 8) bumbo(t, 0.09);
  } else if (cenaAtual === 'floresta') {
    if (q % 2 === 0) harpa(hz(acorde[[0, 1, 2, 1, 2, 1, 0, 1][q / 2]] + 12), t, 0.045, 0.5);
    if (q === 0) voz(hz(raiz), t, dur16 * 15, 'sine', 0.09, { ataque: 0.3, cauda: 0.5, wet: 0.2 });
    if (q === 0) acorde.forEach(function (n) { voz(hz(n), t, dur16 * 15, 'sine', 0.025, { ataque: 0.6, cauda: 0.8, wet: 0.5 }); });
  } else if (cenaAtual === 'masmorra') {
    if (q % 4 === 0) harpa(hz(acorde[[0, 2, 1, 2][q / 4]]), t, 0.06, 0.6);
    if (q === 0) {
      voz(hz(raiz), t, dur16 * 15, 'sine', 0.11, { ataque: 0.4, cauda: 0.6, wet: 0.2 });
      acorde.forEach(function (n) { voz(hz(n), t, dur16 * 15, 'triangle', 0.02, { ataque: 0.8, cauda: 1, filtro: 900, wet: 0.5 }); });
    }
  } else if (cenaAtual === 'batalha') {
    if (q % 2 === 0) voz(hz(raiz), t, dur16 * 1.6, 'triangle', 0.1, { filtro: 700, ataque: 0.005, cauda: 0.06 });
    if (q % 4 === 0) harpa(hz(acorde[(q / 4) % 3] + 12), t, 0.035, 0.15);
    if (q === 0 || q === 8 || q === 10) bumbo(t, 0.16);
    if (q === 4 || q === 12) caixa(t, 0.09);
    if (q % 2 === 0) ruidoUmaVez(t, 0.04, 'highpass', 7000, 0.012);
  }
}

function agendar() {
  const c = CENAS[cenaAtual];
  const dur16 = 60 / c.bpm / 4;
  while (proximo < ctx.currentTime + 0.25) {
    tocarPasso(c, passo % 128, proximo, dur16);
    proximo += dur16;
    passo++;
  }
}

// ----- Camada de ambiente: sons raros, suaves e limpos -----
function sorteio(amb, minMs, maxMs, fn) {
  (function agendarProximo() {
    amb.timers.push(setTimeout(function () {
      if (!amb.vivo) return;
      fn();
      agendarProximo();
    }, aleatorio(minMs, maxMs)));
  })();
}

function nota(f, t, dur, tipo, vol, amb) {
  voz(f, t, dur, tipo, vol, { ataque: 0.004, cauda: dur, pluck: true, wet: 0.4, destino: amb.g });
}

// Um sopro de vento: sobe e desce devagar, sem ficar o tempo todo
function rajada(amb, freqCentro, vol, dur) {
  const t = ctx.currentTime;
  const src = ctx.createBufferSource(), bp = ctx.createBiquadFilter(), g = ctx.createGain();
  src.buffer = ruidoBuf; src.loop = true;
  bp.type = 'bandpass'; bp.Q.value = 0.9;
  bp.frequency.setValueAtTime(freqCentro * 0.8, t);
  bp.frequency.linearRampToValueAtTime(freqCentro * 1.2, t + dur);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.linearRampToValueAtTime(vol, t + dur * 0.45);
  g.gain.linearRampToValueAtTime(0.0001, t + dur);
  src.connect(bp); bp.connect(g); g.connect(amb.g);
  src.start(t, Math.random()); src.stop(t + dur + 0.1);
}

function passaro(amb) {
  const t0 = ctx.currentTime + 0.02;
  const base = aleatorio(2400, 3800);
  const n = 2 + Math.floor(Math.random() * 3);
  const subindo = Math.random() < 0.5;
  for (let k = 0; k < n; k++) {
    const t = t0 + k * 0.13;
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = 'sine';
    o.frequency.setValueAtTime(base * (1 + k * 0.05), t);
    o.frequency.exponentialRampToValueAtTime(base * (subindo ? 1.3 : 0.8), t + 0.08);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(0.03, t + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.11);
    o.connect(g); ligar(g, 0.5, amb.g);
    o.start(t); o.stop(t + 0.13);
  }
}

const AMBIENTES = {
  taverna: function (amb) {
    // lareira: estalinhos bem baixos e espaçados
    sorteio(amb, 300, 1400, function () {
      ruidoUmaVez(ctx.currentTime, 0.012, 'highpass', 3500, aleatorio(0.004, 0.012), amb.g);
    });
    // canecas e copos, de vez em quando
    sorteio(amb, 3500, 8000, function () {
      const t = ctx.currentTime, f = aleatorio(2000, 3000);
      nota(f, t, 0.18, 'sine', 0.018, amb);
      nota(f * 1.5, t + 0.01, 0.12, 'sine', 0.01, amb);
    });
    // risadinha distante: duas notas curtas e suaves
    sorteio(amb, 9000, 18000, function () {
      const t = ctx.currentTime, f = aleatorio(420, 560);
      [0, 0.11, 0.22].forEach(function (d, i) { nota(f * (1 + i * 0.08), t + d, 0.08, 'triangle', 0.012, amb); });
    });
  },
  floresta: function (amb) {
    sorteio(amb, 2200, 5500, function () { passaro(amb); });
    sorteio(amb, 5000, 9000, function () { rajada(amb, 1800, 0.02, aleatorio(3, 5)); });
  },
  masmorra: function (amb) {
    // zumbido muito grave e limpo
    [55, 82.4].forEach(function (hzNota) {
      const o = ctx.createOscillator(), g = ctx.createGain();
      o.frequency.value = hzNota; g.gain.value = 0.016;
      o.connect(g); g.connect(amb.g); o.start(); amb.fontes.push(o);
    });
    // gotas com eco
    sorteio(amb, 2500, 6000, function () {
      const t = ctx.currentTime + 0.01;
      const o = ctx.createOscillator(), g = ctx.createGain();
      o.frequency.setValueAtTime(aleatorio(1300, 1900), t);
      o.frequency.exponentialRampToValueAtTime(520, t + 0.09);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(0.045, t + 0.005);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.12);
      o.connect(g); ligar(g, 1.2, amb.g);
      o.start(t); o.stop(t + 0.15);
    });
    sorteio(amb, 8000, 14000, function () { rajada(amb, 320, 0.03, aleatorio(4, 6)); });
  },
  batalha: function (amb) {
    // metal contra metal, distante
    sorteio(amb, 2500, 5000, function () {
      const t = ctx.currentTime, base = aleatorio(700, 1100);
      [1, 2.76, 5.4].forEach(function (m, i) { nota(base * m, t, 0.3 - i * 0.07, 'triangle', 0.012 / (i + 1), amb); });
    });
  }
};

// Quanto cada ambiente aparece (ajustado ouvindo o nível de cada cena)
const AMB_GANHO = { taverna: 3, floresta: 2.5, masmorra: 0.7, batalha: 4 };

function criarAmbiente(nome) {
  const g = ctx.createGain();
  g.gain.setValueAtTime(0.0001, ctx.currentTime);
  g.gain.linearRampToValueAtTime(AMB_GANHO[nome], ctx.currentTime + 1.2);
  g.connect(bus);
  const amb = { g: g, fontes: [], timers: [], vivo: true };
  AMBIENTES[nome](amb);
  return amb;
}

function encerrarAmbiente(amb) {
  if (!amb) return;
  amb.vivo = false;
  amb.timers.forEach(clearTimeout);
  amb.g.gain.cancelScheduledValues(ctx.currentTime);
  amb.g.gain.setTargetAtTime(0, ctx.currentTime, 0.2);
  setTimeout(function () {
    amb.fontes.forEach(function (f) { try { f.stop(); } catch (e) {} });
    amb.g.disconnect();
  }, 1500);
}

// ----- Barras: cada uma escuta uma faixa de frequência, com jeito próprio -----
const barras = Array.prototype.slice.call(document.querySelectorAll('#eq span'));
const BORDAS = [1, 2, 3, 4, 6, 9, 13, 19, 28, 42, 70];
// a = velocidade de subida, s = velocidade de descida, g = ganho,
// d = degraus (0 = suave), o = balanço extra
const PERFIL = [
  { a: .25, s: .06, g: 1.4, d: 0, o: 0 },   { a: .70, s: .22, g: 1.4, d: 0, o: 0 },
  { a: .35, s: .10, g: 1.5, d: 5, o: 0 },   { a: .90, s: .30, g: 1.5, d: 0, o: 0 },
  { a: .20, s: .04, g: 1.6, d: 0, o: .06 }, { a: .50, s: .15, g: 1.7, d: 6, o: 0 },
  { a: .80, s: .12, g: 1.8, d: 0, o: .04 }, { a: .30, s: .08, g: 1.9, d: 4, o: 0 },
  { a: .60, s: .20, g: 2.0, d: 0, o: .05 }, { a: .40, s: .05, g: 2.2, d: 0, o: 0 }
];
const niveis = barras.map(function () { return 0.08; });
const reduzMovimento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
let rodandoBarras = false;

function quadro(t) {
  if (analyser) analyser.getByteFrequencyData(dadosFreq);
  let alguma = false;
  barras.forEach(function (b, i) {
    const p = PERFIL[i % PERFIL.length];
    let m = 0;
    for (let k = BORDAS[i]; k < BORDAS[i + 1]; k++) m = Math.max(m, dadosFreq ? dadosFreq[k] : 0);
    let alvo = tocando ? Math.min(1, Math.pow(m / 255, 1.5) * p.g * ((CENAS[cenaAtual].eq || [])[i] || 1)) : 0;
    if (tocando && p.o) alvo = Math.min(1, Math.max(0, alvo + Math.sin(t / 230 + i) * p.o));
    alvo = 0.08 + alvo * 0.9;
    niveis[i] += (alvo - niveis[i]) * (alvo > niveis[i] ? p.a : p.s);
    let v = niveis[i];
    if (p.d) v = Math.round(v * p.d) / p.d;
    b.style.height = Math.max(8, v * 100) + '%';
    if (niveis[i] > 0.1) alguma = true;
  });
  if (tocando || alguma) requestAnimationFrame(quadro); else rodandoBarras = false;
}

function iniciarBarras() {
  if (reduzMovimento) {
    barras.forEach(function (b, i) { b.style.height = (tocando ? [30, 55, 40, 70, 35, 60, 45, 75, 38, 50][i % 10] : 8) + '%'; });
    return;
  }
  if (!rodandoBarras) { rodandoBarras = true; requestAnimationFrame(quadro); }
}

// ----- Interface -----
const playerEl = document.getElementById('player');
const botaoTocar = document.getElementById('tocar');
const nomeCena = document.getElementById('cena-nome');
const statusEl = document.getElementById('status');
const volumeEl = document.getElementById('volume');
const botoesCena = document.querySelectorAll('.cena, .ouvir');
const cartoes = document.querySelectorAll('.cena-card');

function iniciarAudio() {
  if (!ctx) {
    ctx = new (window.AudioContext || window.webkitAudioContext)();
    bus = ctx.createGain();
    volume = ctx.createGain();
    volume.gain.value = volumeEl.value / 100 * 1.6;
    analyser = ctx.createAnalyser();
    analyser.fftSize = 512;
    analyser.smoothingTimeConstant = 0.55;
    analyser.minDecibels = -78;
    analyser.maxDecibels = -22;
    dadosFreq = new Uint8Array(analyser.frequencyBinCount);
    bus.connect(analyser);      // as barras escutam antes do volume
    bus.connect(volume);
    volume.connect(ctx.destination);
    reverb = criarReverb();
    ruidoBuf = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
    const d = ruidoBuf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  }
  return ctx.resume();
}

function mostrarEstado() {
  playerEl.classList.toggle('tocando', tocando);
  botaoTocar.textContent = tocando ? '❚❚ Pausar' : '▶ Tocar';
  statusEl.textContent = tocando ? 'Tocando: ' + CENAS[cenaAtual].nome : 'Pausado. Aperte Tocar para continuar.';
  botoesCena.forEach(function (b) {
    if (b.classList.contains('ouvir')) b.textContent = (tocando && b.dataset.cena === cenaAtual) ? 'Tocando…' : 'Ouvir';
  });
  iniciarBarras();
}

function comecar() {
  iniciarAudio().then(function () {
    if (tocando) return;
    tocando = true;
    proximo = ctx.currentTime + 0.05;
    ambiente = criarAmbiente(cenaAtual);
    timer = setInterval(agendar, 25);
    mostrarEstado();
  }).catch(function () {
    statusEl.textContent = 'O navegador bloqueou o áudio. Tente de novo.';
  });
}

function parar() {
  tocando = false;
  clearInterval(timer);
  encerrarAmbiente(ambiente);
  ambiente = null;
  mostrarEstado();
}

function escolherCena(nome) {
  cenaAtual = nome;
  passo = 0;
  document.querySelectorAll('.cena').forEach(function (b) {
    const ativo = b.dataset.cena === nome;
    b.classList.toggle('on', ativo);
    b.setAttribute('aria-pressed', ativo);
  });
  cartoes.forEach(function (c) {
    const ativo = c.dataset.cena === nome;
    c.classList.toggle('on', ativo);
    c.querySelector('.ouvir').setAttribute('aria-pressed', ativo);
  });
  playerEl.dataset.cena = nome;
  nomeCena.textContent = CENAS[nome].nome;
  if (!tocando) { comecar(); return; }
  encerrarAmbiente(ambiente);
  ambiente = criarAmbiente(nome);
  mostrarEstado();
}

botaoTocar.addEventListener('click', function () { if (tocando) parar(); else comecar(); });
botoesCena.forEach(function (b) { b.addEventListener('click', function () { escolherCena(b.dataset.cena); }); });
volumeEl.addEventListener('input', function () { if (volume) volume.gain.value = volumeEl.value / 100 * 1.6; });
document.addEventListener('visibilitychange', function () { if (document.hidden && tocando) parar(); });
document.querySelector('.cena-card[data-cena="taverna"]').classList.add('on');

// ===== Formulário da guilda (só estudo: não envia a lugar nenhum) =====
const form = document.getElementById('form');
const email = document.getElementById('email');
const msg = document.getElementById('msg');
form.addEventListener('submit', function (e) {
  e.preventDefault();
  const valor = email.value.trim();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(valor)) {
    email.classList.add('erro');
    msg.className = 'msg falha';
    msg.textContent = 'Esse e-mail parece incompleto. Tente algo como voce@exemplo.com.';
    email.focus();
    return;
  }
  email.classList.remove('erro');
  msg.className = 'msg ok';
  msg.textContent = 'Você está na guilda! (De mentirinha: este projeto é só um estudo.)';
  form.reset();
});
email.addEventListener('input', function () { email.classList.remove('erro'); });
