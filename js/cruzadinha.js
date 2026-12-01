'use strict';
const MAXW = 30, MAXLEN = 25;
const SAMPLES = [
[
  'DEMANDA: Quantidade de produtos que os clientes desejam comprar',
  'ESTOQUE: Mercadorias guardadas para uso ou venda futura',
  'GARGALO: Etapa mais lenta, que limita a produção inteira',
  'KANBAN: Sistema de cartões que sinaliza o que produzir',
  'LOTE: Quantidade de peças produzidas de uma só vez',
  'INSUMO: Material usado para fabricar um produto',
  'PRAZO: Tempo combinado para concluir ou entregar',
  'METAS: Resultados que se pretende alcançar',
  'MÁQUINA: Equipamento que realiza o trabalho na fábrica',
  'ENTREGA: Etapa final em que o produto chega ao cliente',
  'QUALIDADE: Conjunto de características que atendem ao cliente',
  'PROCESSO: Sequência de atividades que transforma insumos em produto',
  'CAPACIDADE: Máximo que um sistema consegue produzir',
  'CRONOGRAMA: Calendário que organiza as etapas de um trabalho',
  'DESPERDÍCIO: Perda de material, tempo ou recursos',
  'ROTEIRO: Sequência de operações que o produto percorre',
  'PREVISÃO: Estimativa do que será vendido no futuro',
  'MRP: Sigla do planejamento das necessidades de materiais'
],
['HARDWARE: Parte física do computador','SOFTWARE: Programas e sistemas','TECLADO: Periférico para digitar','MONITOR: Tela de exibição','PROCESSADOR: Executa instruções','MEMÓRIA: Armazena dados','INTERNET: Rede mundial','NAVEGADOR: Acessa sites','ROTEADOR: Distribui conexão','BACKUP: Cópia de segurança'],
['CÉLULA: Unidade básica da vida','ÁTOMO: Unidade da matéria','ÁGUA: Substância essencial','OXIGÊNIO: Gás da respiração','ENERGIA: Capacidade de realizar trabalho','FOTOSSÍNTESE: Produção de alimento vegetal','ECOSSISTEMA: Seres vivos e ambiente','CLIMA: Condições atmosféricas','SOLO: Camada superficial terrestre'],
['FRAÇÃO: Parte de um todo','PERÍMETRO: Soma dos lados','ÁREA: Medida de superfície','ÂNGULO: Abertura entre semirretas','POTÊNCIA: Fatores iguais multiplicados','EQUAÇÃO: Igualdade com incógnita','RAIZ: Solução de uma equação','MÉDIA: Soma dividida pela quantidade'],
['SUBSTANTIVO: Nomeia seres e coisas','VERBO: Expressa ação ou estado','ADJETIVO: Caracteriza um nome','PRONOME: Substitui ou acompanha o nome','SÍLABA: Grupo de sons','SINÔNIMO: Palavra de sentido semelhante','ANTÔNIMO: Palavra de sentido oposto','METÁFORA: Comparação implícita']
,
['RELEVO: Formas da superfície terrestre','BIOMA: Conjunto de ecossistemas','LATITUDE: Distância angular do Equador','MIGRAÇÃO: Deslocamento populacional','TERRITÓRIO: Espaço delimitado e organizado','PAISAGEM: Elementos percebidos em um lugar','CONTINENTE: Grande massa de terra','OCEANO: Grande extensão de água salgada'],
['SUBSTANTIVO: Palavra que nomeia seres e coisas','VERBO: Palavra que indica ação ou estado','ADJETIVO: Palavra que caracteriza','METÁFORA: Comparação implícita','SINÔNIMO: Palavra de sentido semelhante','ANTÔNIMO: Palavra de sentido oposto','NARRADOR: Voz que conta a história','CRÔNICA: Texto breve sobre o cotidiano'],
['PERSPECTIVA: Técnica que representa profundidade','RITMO: Organização dos sons no tempo','PALETA: Conjunto de cores','MELODIA: Sequência de notas musicais','HARMONIA: Combinação de sons','ESCULTURA: Arte de criar formas tridimensionais','PINTURA: Arte com pigmentos','TEATRO: Arte da representação'],
['AQUECIMENTO: Preparação para o exercício','RESISTÊNCIA: Capacidade de sustentar esforço','FLEXIBILIDADE: Amplitude dos movimentos','COORDENAÇÃO: Organização dos movimentos','HIDRATAÇÃO: Reposição de água','EQUILÍBRIO: Controle da estabilidade','AGILIDADE: Capacidade de mudar rapidamente','ESPORTE: Prática física com regras'],
['FOTOSSÍNTESE: Processo de produção de alimento vegetal','CÉLULA: Unidade básica dos seres vivos','ECOSSISTEMA: Relação entre seres vivos e ambiente','EVAPORAÇÃO: Passagem do líquido ao gasoso','OXIGÊNIO: Gás essencial à respiração','ÁTOMO: Unidade fundamental da matéria','ENERGIA: Capacidade de realizar trabalho','MATÉRIA: Aquilo que tem massa e ocupa espaço']

];
const MODELS = [
  ['Logística', SAMPLES[0]], ['Informática', SAMPLES[1]], ['Ciências', SAMPLES[2]], ['Matemática', SAMPLES[3]],
  ['Língua Portuguesa', SAMPLES[4]], ['Geografia', SAMPLES[5]], ['Arte e Música', SAMPLES[7]], ['Educação Física', SAMPLES[8]],
  ['História', ['REPÚBLICA: Forma de governo sem monarquia hereditária', 'COLÔNIA: Território subordinado a outro país', 'ABOLIÇÃO: Fim legal da escravidão', 'IMIGRAÇÃO: Entrada em outro país para viver', 'REVOLUÇÃO: Transformação política ou social', 'IMPÉRIO: Estado que domina vários territórios', 'DEMOCRACIA: Governo exercido pelo povo', 'TRATADO: Acordo formal entre países']]
];
const SAMPLE = SAMPLES[0].join('\n');

/* Medidas da folha (mm). A grade e as dicas dividem a página; o gerador escolhe o layout que permite as maiores casas. */
const CZ = { X: PAGE.M, W: PAGE.W - 2 * PAGE.M, TOP: 50, BOTTOM: 285, GAP: 8, CAP: 10, MIN: 5, FS: [11, 10, 9, 8, 7.5], HEAD: 6, COLGAP: 8 };
CZ.COLW = (CZ.W - CZ.COLGAP) / 2;
let puzzle = null;

/* ---------- Leitura da lista: "PALAVRA: dica" por linha (dica opcional) ---------- */
function parseCz(text) {
  const seen = new Set(), out = [];
  const add = (raw, clue) => {
    const w = strip(raw.toLocaleUpperCase('pt-BR')).replace(/[^A-Z]/g, '');
    if (w.length > 1 && !seen.has(w)) { seen.add(w); out.push({ w, clue: (clue || '').trim().replace(/\s+/g, ' ') }); }
  };
  text.split(/\r?\n/).forEach(line => {
    const i = line.indexOf(':');
    if (i > -1) add(line.slice(0, i), line.slice(i + 1)); else line.split(/[,;]/).forEach(t => add(t, ''));
  });
  return out;
}

/* ---------- Geração do layout ---------- */
const key = (x, y) => (y + 150) * 400 + x + 150;

/* Devolve quantos cruzamentos a palavra teria nessa posição, ou -1 se for inválida
   (letra em conflito, palavra encostada em outra, ou sobreposta na mesma direção). */
function fits(cells, w, x, y, dx, dy) {
  if (cells.has(key(x - dx, y - dy)) || cells.has(key(x + dx * w.length, y + dy * w.length))) return -1;
  let cross = 0;
  for (let i = 0; i < w.length; i++) {
    const cx = x + dx * i, cy = y + dy * i, c = cells.get(key(cx, cy));
    if (c) { if (c.c !== w[i] || (dx ? c.a : c.d) >= 0) return -1; cross++; }
    else if (cells.has(key(cx + dy, cy + dx)) || cells.has(key(cx - dy, cy - dx))) return -1;
  }
  return cross;
}

function attempt(items, order, Wav, Hav) {
  const cells = new Map(), by = {}, placed = [];
  let x0 = 0, x1 = 0, y0 = 0, y1 = 0, first = true;
  const put = (idx, x, y, dx, dy) => {
    const w = items[idx].w;
    for (let i = 0; i < w.length; i++) {
      const cx = x + dx * i, cy = y + dy * i, k = key(cx, cy);
      let c = cells.get(k);
      if (!c) { c = { c: w[i], a: -1, d: -1, x: cx, y: cy }; cells.set(k, c); (by[w[i]] = by[w[i]] || []).push(c); }
      if (dx) c.a = idx; else c.d = idx;
    }
    const ex = x + dx * (w.length - 1), ey = y + dy * (w.length - 1);
    if (first) { x0 = x; x1 = ex; y0 = y; y1 = ey; first = false; }
    else { x0 = Math.min(x0, x); x1 = Math.max(x1, ex); y0 = Math.min(y0, y); y1 = Math.max(y1, ey); }
    placed.push({ idx, w, x, y, dir: dx ? 'A' : 'D' });
  };
  put(order[0], 0, 0, 1, 0);
  let rest = order.slice(1), moved = true;
  while (moved && rest.length) {
    moved = false;
    for (let r = 0; r < rest.length;) {
      const idx = rest[r], w = items[idx].w; let best = null, bs = -1e9;
      for (let i = 0; i < w.length; i++) for (const c of by[w[i]] || []) {
        const dx = c.a >= 0 && c.d < 0 ? 0 : c.d >= 0 && c.a < 0 ? 1 : -1;
        if (dx < 0) continue;
        const dy = 1 - dx, x = c.x - dx * i, y = c.y - dy * i, cr = fits(cells, w, x, y, dx, dy);
        if (cr < 1) continue;
        const bw = Math.max(x1, x + dx * (w.length - 1)) - Math.min(x0, x) + 1, bh = Math.max(y1, y + dy * (w.length - 1)) - Math.min(y0, y) + 1;
        const s = Math.min(Wav / bw, Hav / bh) * 2 + cr * 1.5 + Math.random() * 1.2;
        if (s > bs) { bs = s; best = { x, y, dx, dy }; }
      }
      if (best) { put(idx, best.x, best.y, best.dx, best.dy); rest.splice(r, 1); moved = true; } else r++;
    }
  }
  const letters = placed.reduce((n, p) => n + p.w.length, 0);
  return { placed, rest, x0, y0, cols: x1 - x0 + 1, rows: y1 - y0 + 1, cells, crossings: letters - cells.size };
}

/* Numeração padrão: leitura em linhas, de cima para baixo; horizontal e vertical que começam na mesma casa dividem o número. */
function number(r) {
  r.placed.forEach(p => { p.px = p.x - r.x0; p.py = p.y - r.y0; });
  const ks = [...new Set(r.placed.map(p => p.py * 1000 + p.px))].sort((a, b) => a - b), num = new Map(ks.map((k, i) => [k, i + 1]));
  r.placed.forEach(p => { p.n = num.get(p.py * 1000 + p.px); });
  r.across = r.placed.filter(p => p.dir === 'A').sort((a, b) => a.n - b.n);
  r.down = r.placed.filter(p => p.dir === 'D').sort((a, b) => a.n - b.n);
}

/* ---------- Dicas: medição, divisão em duas colunas e desenho ---------- */
const lh = fs => fs * .3528 * 1.28;
const clueText = it => it.clue ? `${it.clue} (${it.w.length})` : `(${it.w.length} letras)`;
const cache = new Map();
function wrapClue(d, it, fs) {
  const k = fs + '|' + it.w + '|' + it.clue;
  if (!cache.has(k)) {
    d.setFont('helvetica', 'bold').setFontSize(fs); const ind = d.getTextWidth('99. ');
    d.setFont('helvetica', 'normal').setFontSize(fs);
    cache.set(k, { ind, lines: d.splitTextToSize(clueText(it), CZ.COLW - ind) });
  }
  return cache.get(k);
}

/* Monta a lista (títulos + dicas ou respostas) e escolhe o ponto de corte que equilibra as duas colunas. */
function flow(d, r, items, fs, ans) {
  const list = [];
  const grp = (name, arr) => { if (arr.length) { list.push({ head: name, h: CZ.HEAD }); arr.forEach(p => list.push({ p, h: ans ? lh(fs) + 1.2 : wrapClue(d, items[p.idx], fs).lines.length * lh(fs) + 1.2 })); } };
  grp('HORIZONTAIS', r.across); grp('VERTICAIS', r.down);
  const tot = list.reduce((s, i) => s + i.h, 0);
  let best = { k: list.length, max: tot }, left = 0;
  for (let k = 1; k < list.length; k++) {
    left += list[k - 1].h;
    if (list[k - 1].head) continue;
    const m = Math.max(left, tot - left);
    if (m < best.max) best = { k, max: m };
  }
  return { cols: [list.slice(0, best.k), list.slice(best.k)], height: best.max };
}

/* Melhor combinação (tamanho da casa, fonte das dicas) para o layout. A casa é limitada à largura e à altura que sobra depois das dicas. */
function fitLayout(d, r, items) {
  let best = null;
  for (const fs of CZ.FS) {
    const ch = flow(d, r, items, fs, false).height;
    const cell = Math.min(CZ.CAP, CZ.W / r.cols, (CZ.BOTTOM - CZ.TOP - CZ.GAP - ch) / r.rows);
    if (cell < CZ.MIN) continue;
    const u = Math.min(cell, 8.5) * 2 + fs * .6;
    if (!best || u > best.u) best = { fs, cell: Math.floor(cell * 10) / 10, u, ch };
  }
  return best;
}

function generate(d, items, ms = 1000) {
  const all = items.map((_, i) => i);
  const est = flow(d, { across: all.map(i => ({ idx: i })), down: [] }, items, 10, false).height / 2 + CZ.HEAD;
  const Wav = CZ.W, Hav = Math.max(60, CZ.BOTTOM - CZ.TOP - CZ.GAP - est);
  let best = null, n = 0; const t0 = performance.now();
  while (n < 30 || (n < 1500 && performance.now() - t0 < ms)) {
    n++;
    const k = items.map(it => it.w.length + Math.random() * 3), order = all.slice().sort((a, b) => k[b] - k[a]);
    const r = attempt(items, order, Wav, Hav);
    if (best && r.placed.length < best.placed.length) continue;
    number(r);
    const f = fitLayout(d, r, items);
    if (!f) continue;
    r.fit = f;
    if (!best || r.placed.length > best.placed.length || (r.placed.length === best.placed.length && (f.u > best.fit.u + 1e-9 || (Math.abs(f.u - best.fit.u) < 1e-9 && r.crossings > best.crossings)))) best = r;
  }
  if (!best) return null;
  const g = Array.from({ length: best.rows }, () => Array(best.cols).fill(''));
  best.cells.forEach(c => { g[c.y - best.y0][c.x - best.x0] = c.c; });
  return { g, placed: best.placed, across: best.across, down: best.down, rest: best.rest.map(i => items[i].w), cols: best.cols, rows: best.rows, cell: best.fit.cell, fs: best.fit.fs, ch: best.fit.ch, items };
}

/* ---------- Tela ---------- */
function render(p) {
  const nums = new Map(p.placed.map(w => [w.py * 1000 + w.px, w.n]));
  $('#xw').style.setProperty('--c', p.cols);
  $('#xw').innerHTML = p.g.map((row, y) => row.map((c, x) => c ? `<div class="k">${nums.has(y * 1000 + x) ? `<i>${nums.get(y * 1000 + x)}</i>` : ''}<b>${c}</b></div>` : '<div></div>').join('')).join('');
  $('#xw').classList.toggle('show', $('#show').checked);
  const li = arr => arr.map(w => `<li value="${w.n}">${p.items[w.idx].clue ? esc(p.items[w.idx].clue) : '<em>sem dica</em>'} <small>(${w.w.length})</small><span class="ans"> ${w.w}</span></li>`).join('');
  $('#cl').innerHTML = `<section><h3>Horizontais</h3><ol>${li(p.across)}</ol></section><section><h3>Verticais</h3><ol>${li(p.down)}</ol></section>`;
  $('#cl').classList.toggle('show', $('#show').checked);
  $('#out').hidden = false;
  $('#out').scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' });
}
const esc = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

/* ---------- PDF ---------- */
function pdfCz(p, withKey) {
  const d = new window.jspdf.jsPDF({ unit: 'mm', format: 'a4' }), { cell, cols, rows, fs, items } = p;
  const page = ans => {
    header(d, ans ? p.title + ' (gabarito)' : p.title, p);
    const f = flow(d, p, items, fs, ans), blockH = rows * cell + CZ.GAP + f.height;
    const gy = CZ.TOP + Math.min(10, Math.max(0, (CZ.BOTTOM - CZ.TOP - blockH) / 2)), gx = (PAGE.W - cols * cell) / 2;
    const nfs = Math.max(5, Math.min(8, cell * .8)), lfs = cell * 1.7;
    d.setLineWidth(.3).setDrawColor(0).setTextColor(0);
    p.g.forEach((row, y) => row.forEach((c, x) => {
      if (!c) return;
      const cx = gx + x * cell, cy = gy + y * cell;
      d.rect(cx, cy, cell, cell);
      if (ans) d.setFont('helvetica', 'bold').setFontSize(lfs).text(c, cx + cell / 2, cy + cell / 2 + lfs * .3528 * .36, { align: 'center' });
    }));
    d.setFont('helvetica', 'normal').setFontSize(nfs);
    p.placed.forEach(w => { if (w.dir === 'A' || !p.placed.some(o => o.dir === 'A' && o.n === w.n)) d.text(String(w.n), gx + w.px * cell + .7, gy + w.py * cell + nfs * .3528 * .85 + .5); });
    const yc = gy + rows * cell + CZ.GAP, b = fs * .3528 * .85;
    f.cols.forEach((col, ci) => {
      const x = CZ.X + ci * (CZ.COLW + CZ.COLGAP); let y = yc;
      col.forEach(it => {
        if (it.head) { d.setFont('helvetica', 'bold').setFontSize(11).text(it.head, x, y + 4); y += CZ.HEAD; return; }
        const w = it.p;
        if (ans) {
          d.setFont('helvetica', 'bold').setFontSize(fs).text(w.n + '.', x, y + b);
          d.setFont('helvetica', 'normal').text(w.w, x + wrapClue(d, items[w.idx], fs).ind, y + b);
        } else {
          const { ind, lines } = wrapClue(d, items[w.idx], fs);
          d.setFont('helvetica', 'bold').setFontSize(fs).text(w.n + '.', x, y + b);
          d.setFont('helvetica', 'normal'); lines.forEach((ln, i) => d.text(ln, x + ind, y + b + i * lh(fs)));
        }
        y += it.h;
      });
    });
    footer(d, 'Cruzadinha gerada no site: ');
  };
  page(false);
  if (withKey) { d.addPage(); page(true); }
  d.save('cruzadinha.pdf');window.askFeedback&&window.askFeedback();
}

/* ---------- Eventos ---------- */
const count = () => { const n = parseCz($('#w').value).length; $('#count').textContent = `${n}/${MAXW} palavras`; $('#count').style.color = n > MAXW ? '#c0392b' : ''; };
const save = () => {
  try {
    localStorage.setItem('draft:cruzadinha', $('#w').value);
    const o = JSON.parse(localStorage.getItem('cp') || '{}') || {}; delete o.w; Object.assign(o, info()); localStorage.setItem('cp', JSON.stringify(o));
  } catch (e) {}
};
$('#w').addEventListener('input', () => { count(); save(); });
FIELDS.forEach(k => $('#' + k).addEventListener('input', save));
renderModels($('#exampleBank'), MODELS.map(m => [m[0], m[1].join('\n')]), (text, label) => { $('#w').value = text; setInvalid($('#w'), false); count(); save(); msg(`Modelo de ${label} carregado. Você pode editar a lista.`); });
$('#show').onchange = e => { $('#xw').classList.toggle('show', e.target.checked); $('#cl').classList.toggle('show', e.target.checked); };
$('#again').onclick = () => $('#f').requestSubmit();
$('#dl').onclick = () => { if (!puzzle) return; msg('Gerando o PDF. O download começará em instantes.'); pdfCz(puzzle, $('#key').checked); };

$('#f').addEventListener('submit', e => {
  e.preventDefault();
  let items = parseCz($('#w').value), note = '';
  setInvalid($('#w'), false);
  if (items.length < 3) { setInvalid($('#w'), true); $('#w').focus(); }
  if (items.length < 3) return msg('Digite pelo menos 3 palavras, uma por linha. Exemplo: ESTOQUE: Mercadorias guardadas.');
  const big = items.find(i => i.w.length > MAXLEN);
  if (big) return msg(`A palavra ${big.w} tem mais de ${MAXLEN} letras e não cabe na folha.`);
  if (items.length > MAXW) { items = items.slice(0, MAXW); note = `Usamos as primeiras ${MAXW} palavras da lista. `; }
  msg('Montando a cruzadinha...');
  setTimeout(() => {
    const d = new window.jspdf.jsPDF({ unit: 'mm', format: 'a4' }), g = generate(d, items);
    if (!g) return msg('Não foi possível montar uma cruzadinha que caiba numa folha A4. Reduza o número de palavras ou encurte as dicas.');
    puzzle = { ...g, title: $('#title').value.trim() || 'Cruzadinha', ...info() };
    render(puzzle);
    if (g.rest.length) note += `Sem cruzamento possível: ${g.rest.join(', ')}. Clique em Embaralhar de novo ou troque essas palavras. `;
    const dens = Math.round(g.placed.reduce((n, w) => n + w.w.length, 0) / (g.cols * g.rows) * 100);
    msg(`${note}Grade ${g.cols} x ${g.rows} com ${g.placed.length} palavras, casas de ${g.cell.toFixed(1).replace('.', ',')} mm. Pronto para baixar o PDF.`);
  }, 30);
});

try {
  const o = JSON.parse(localStorage.getItem('cp') || '{}') || {};
  $('#w').value = consumeHandoff() || store.get('draft:cruzadinha', ''); FIELDS.forEach(k => { $('#' + k).value = o[k] || ''; });
} catch (e) {}
count();
