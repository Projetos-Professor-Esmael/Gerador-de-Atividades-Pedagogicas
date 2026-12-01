'use strict';
/* Código compartilhado por todas as páginas: PDF, temas, acessibilidade e rodapé. */
const $ = s => document.querySelector(s);
const strip = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
const msg = t => { const el = $('#msg'); if (el) el.textContent = t; announce(t); };
const SITE = 'https://projetos-professor-esmael.github.io/Gerador-de-Atividades-Pedagogicas/';
const PAGE = { W: 210, H: 297, M: 12 };
const FIELDS = ['school', 'teacher', 'theme'];
const info = () => Object.fromEntries(FIELDS.map(k => [k, $('#' + k).value.trim().replace(/\s+/g, ' ')]));

/* ---------- Cabeçalho e rodapé do PDF ---------- */
/* Escreve o texto reduzindo a fonte até caber na largura; em último caso corta com reticências. */
function fit(d, t, x, y, maxW, fs) {
  d.setFontSize(fs);
  while (fs > 7 && d.getTextWidth(t) > maxW) d.setFontSize(fs -= .5);
  if (d.getTextWidth(t) > maxW) { while (t.length > 1 && d.getTextWidth(t + '...') > maxW) t = t.slice(0, -1); t += '...'; }
  d.text(t, x, y);
}

/* Quebra "SOBRE: tema" em até 3 linhas; a primeira é mais curta por causa do rótulo. */
function wrapTheme(d, text, maxW) {
  d.setFont('helvetica', 'bold').setFontSize(11);
  const lw = d.getTextWidth('SOBRE: ');
  d.setFont('helvetica', 'normal');
  const lines = []; let cur = '', avail = maxW - lw;
  text.split(/\s+/).forEach(w => {
    const t = cur ? cur + ' ' + w : w;
    if (!cur || d.getTextWidth(t) <= avail) cur = t; else { lines.push(cur); cur = w; avail = maxW; }
  });
  lines.push(cur);
  if (lines.length > 3) { lines.length = 3; lines[2] = lines[2].replace(/.{0,3}$/, '...'); }
  return { lines, lw };
}

function header(d, title, info = {}) {
  const M = PAGE.M, R = PAGE.W - M, line = (x1, x2, y) => d.setLineWidth(.2).setDrawColor(0).line(x1, y, x2, y);
  d.setFont('helvetica', 'normal').setFontSize(11).setTextColor(0);
  d.text('NOME:', M, 16); line(M + 15, 118, 16.5);
  const px = 123, plw = d.getTextWidth('PROFESSOR: ');
  d.text('PROFESSOR:', px, 16);
  if (info.teacher) fit(d, info.teacher, px + plw, 16, R - px - plw, 11); else line(px + plw, R, 16.5);
  d.setFont('helvetica', 'normal').setFontSize(11);
  const date = '_____ / _____ / _________';
  d.text('DATA:', M, 24); d.text(date, M + 15, 24);
  const sx = M + 15 + d.getTextWidth(date) + 7, slw = d.getTextWidth('ESCOLA: ');
  d.text('ESCOLA:', sx, 24);
  if (info.school) fit(d, info.school, sx + slw, 24, R - sx - slw, 11); else line(sx + slw, R, 24.5);
  d.setFont('helvetica', 'bold');
  let fs = 30; d.setFontSize(fs);
  const maxT = info.theme ? 105 : R - M;
  while (fs > 16 && d.getTextWidth(title) > maxT) d.setFontSize(fs -= 1);
  d.text(title, M, 42);
  if (info.theme) {
    const x0 = M + d.getTextWidth(title) + 6, { lines, lw } = wrapTheme(d, info.theme, R - x0);
    lines.forEach((t, i) => {
      const y = 42 - (lines.length - 1 - i) * 5, x = i ? x0 : x0 + lw;
      if (!i) d.setFont('helvetica', 'bold').setFontSize(11).text('SOBRE:', x0, y);
      d.setFont('helvetica', 'normal').setFontSize(11).text(t, x, y);
    });
  }
}
const footer = (d, t = 'Atividade pedagógica gerada em: ') => d.setFont('helvetica', 'normal').setFontSize(7).setTextColor(190).text(t + SITE, PAGE.W / 2, 291, { align: 'center' });


function parsePairs(raw){const seen=new Set(),out=[];String(raw||'').split(/\r?\n/).forEach(line=>{const i=line.indexOf(':');const list=i>=0?[[line.slice(0,i),line.slice(i+1)]]:line.split(/[,;]+/).map(x=>[x,'']);list.forEach(([a,b])=>{const word=strip(a.trim().toLocaleUpperCase('pt-BR')).replace(/[^A-Z0-9]/g,'');if(word.length>1&&!seen.has(word)){seen.add(word);out.push({word,clue:(b||'').trim().replace(/\s+/g,' ')});}});});return out;}
/* ---------- Utilitários de interface, acessibilidade e persistência ---------- */
const escHtml = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const store = {
  get(k, d = '') { try { const v = localStorage.getItem(k); return v === null ? d : v; } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} },
  del(k) { try { localStorage.removeItem(k); } catch (e) {} }
};
/* Anuncia mensagens a leitores de tela pela região #status-announcer (aria-live polite). */
let announceTimer = 0;
function announce(text) {
  let el = document.getElementById('status-announcer');
  if (!el) {
    el = document.createElement('div');
    el.id = 'status-announcer'; el.className = 'sr-only';
    el.setAttribute('aria-live', 'polite'); el.setAttribute('aria-atomic', 'true');
    document.body.append(el);
  }
  clearTimeout(announceTimer);
  el.textContent = '';
  announceTimer = setTimeout(() => { el.textContent = String(text || ''); }, 60);
}
/* Marca ou limpa o estado de validação de um campo. */
function setInvalid(el, bad, message) {
  if (!el) return;
  if (bad) el.setAttribute('aria-invalid', 'true'); else el.removeAttribute('aria-invalid');
  const err = document.getElementById(el.id + '-err');
  if (err) { err.hidden = !bad; if (bad && message) err.textContent = message; }
}
/* Copia texto para a área de transferência, com alternativa para navegadores sem a API. */
async function copyText(text) {
  try { await navigator.clipboard.writeText(text); return true; } catch (e) {}
  try {
    const t = document.createElement('textarea');
    t.value = text; t.setAttribute('readonly', ''); t.style.cssText = 'position:fixed;opacity:0;top:0';
    document.body.append(t); t.select();
    const ok = document.execCommand('copy'); t.remove(); return ok;
  } catch (e) { return false; }
}
/* Entrega única de termos entre páginas (assistente do professor). Lida uma vez e apagada. */
function consumeHandoff() { const v = store.get('handoff:pairs'); if (v) store.del('handoff:pairs'); return v; }
/* Capitaliza rótulos de modelos de forma uniforme: "LÍNGUA PORTUGUESA" vira "Língua Portuguesa". */
const titleCase = s => String(s).toLocaleLowerCase('pt-BR').split(/\s+/).map((w, i) => (i && ['e', 'de', 'da', 'do', 'das', 'dos'].includes(w)) ? w : w.charAt(0).toLocaleUpperCase('pt-BR') + w.slice(1)).join(' ');
/* Grade única de "Modelos prontos": remove rótulos repetidos e padroniza os botões em todas as atividades. */
function renderModels(host, models, onPick) {
  if (!host) return;
  const seen = new Set(), list = [];
  models.forEach(m => {
    const k = strip(String(m[0])).toLocaleLowerCase('pt-BR').replace(/\s+/g, ' ').trim();
    if (k && !seen.has(k)) { seen.add(k); list.push([titleCase(m[0]), m[1]]); }
  });
  host.setAttribute('role', 'group');
  if (!host.hasAttribute('aria-label')) host.setAttribute('aria-label', 'Modelos por área do conhecimento');
  host.innerHTML = list.map((m, i) => `<button type="button" data-model="${i}" aria-pressed="false">${escHtml(m[0])}</button>`).join('');
  host.onclick = e => {
    const b = e.target.closest('[data-model]'); if (!b) return;
    const m = list[+b.dataset.model];
    host.querySelectorAll('[data-model]').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
    onPick(m[1], m[0]);
  };
}

/* ---------- Atalho com IA: copiar comando e aplicar a lista colada ---------- */
function initAiHelper(target, buildPrompt) {
  const copy = document.getElementById('copyPrompt'), apply = document.getElementById('useAiPaste'), paste = document.getElementById('aiPaste');
  if (!copy || !apply || !paste || copy.dataset.ready) return;
  copy.dataset.ready = '1';
  copy.addEventListener('click', async () => {
    const ok = await copyText(buildPrompt());
    const label = copy.textContent;
    if (ok) { copy.textContent = 'Comando copiado!'; announce('Comando copiado. Cole na sua ferramenta de IA.'); setTimeout(() => { copy.textContent = 'Copiar comando para IA'; }, 2500); }
    else { paste.value = buildPrompt(); announce('Não foi possível copiar automaticamente. O comando foi colocado na caixa ao lado para você copiar.'); }
    void label;
  });
  apply.addEventListener('click', () => {
    const v = paste.value.trim(), t = target();
    if (!v) { setInvalid(paste, true); announce('Cole primeiro a resposta da IA na caixa.'); paste.focus(); return; }
    setInvalid(paste, false);
    if (!t) return;
    t.value = v; t.dispatchEvent(new Event('input', { bubbles: true }));
    const n = v.split(/\r?\n/).filter(x => x.trim()).length;
    msg(`Lista aplicada com ${n} ${n === 1 ? 'linha' : 'linhas'}. Confira os termos e as definições antes de gerar.`);
    t.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth', block: 'center' });
  });
}

/* ---------- Temas: botão recolhível com popover 5x3, contraste calculado e persistência ---------- */
(function () {
const T=[
['Areia','#f4eee5','#fffaf2','#4d463f','#d9cdbd','#9b8060'],['Lavanda suave','#f0edf7','#faf8ff','#49445a','#d8d0e8','#8c78b5'],['Sálvia','#edf2ec','#f8fbf6','#414e43','#d0ddcf','#718c73'],['Azul névoa','#eaf1f5','#f8fbfd','#3d4c56','#cddce5','#668da5'],['Rosa chá','#f7edef','#fff9fa','#58464b','#e7d2d8','#ad7d8b'],
['Noite lavanda','#242331','#302e40','#eeeaf7','#48445d','#b4a3dc'],['Floresta suave','#202c29','#2c3a35','#e5eee8','#43574c','#9ab9a1'],['Oceano profundo','#202d36','#2c3d49','#e6f0f4','#425967','#8eb6c8'],['Carvão rosé','#30282c','#40343a','#f4e9ed','#5d4851','#d0a2b2'],['Chocolate','#302b25','#40392f','#f3eee4','#5c5142','#c8b18c'],
['Preto clássico','#090909','#171717','#f5f5f5','#414141','#d6d6d6'],['Rústico','#e8ddc9','#f4ead8','#493b2b','#c9b99e','#94704b'],['Branco puro','#ffffff','#ffffff','#242424','#dedede','#777777'],['Lilás','#eee4f7','#faf5ff','#493653','#d8c4e8','#956bb5'],['Rosa-choque','#fbe4f1','#fff5fa','#59203f','#edb8d5','#d63384']
];
const hex2rgb = h => { h = h.replace('#', ''); if (h.length === 3) h = h.replace(/./g, '$&$&'); const n = parseInt(h, 16); return [n >> 16 & 255, n >> 8 & 255, n & 255]; };
const rgb2hex = a => '#' + a.map(v => Math.round(Math.max(0, Math.min(255, v))).toString(16).padStart(2, '0')).join('');
const lum = h => { const [r, g, b] = hex2rgb(h).map(v => { v /= 255; return v <= .03928 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); }); return .2126 * r + .7152 * g + .0722 * b; };
const ratio = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + .05) / (Math.min(x, y) + .05); };
const mixHex = (a, b, t) => { const A = hex2rgb(a), B = hex2rgb(b); return rgb2hex(A.map((v, i) => v + (B[i] - v) * t)); };
/* Afasta a cor do fundo (para preto ou branco) até atingir a razão de contraste mínima. */
const ensure = (fg, bgs, min) => {
  bgs = [].concat(bgs);
  const ok = c => bgs.every(b => ratio(c, b) >= min);
  if (ok(fg)) return fg;
  const target = bgs.reduce((s, b) => s + lum(b), 0) / bgs.length > .4 ? '#000000' : '#ffffff';
  for (let t = .04; t <= 1.001; t += .04) { const c = mixHex(fg, target, t); if (ok(c)) return c; }
  return target;
};
/* Deriva todos os tokens de cor de um tema, garantindo AA (texto 4.5:1, componentes 3:1). */
function tokens(t) {
  const bg = t[1], paper = t[2], ink = ensure(t[3], [paper, bg], 7), line = t[4], accent = t[5];
  const onLight = '#111111', onDark = '#ffffff';
  let fill = accent, on = ratio(accent, onDark) >= ratio(accent, onLight) ? onDark : onLight;
  for (let k = 0; ratio(fill, on) < 4.5 && k < 30; k++) fill = mixHex(fill, on === onDark ? '#000000' : '#ffffff', .06);
  const inputBg = mixHex(paper, ink, .04);
  return {
    '--bg': bg, '--paper': paper, '--ink': ink, '--line': line,
    '--accent': fill, '--accent-ink': on, '--accent-text': ensure(accent, [paper, bg, inputBg], 4.5),
    '--mut': ensure(mixHex(ink, paper, .28), [paper, bg, inputBg], 4.5),
    '--input-bg': inputBg, '--input-text': ink,
    '--input-border': ensure(mixHex(ink, paper, .45), [inputBg, paper], 3),
    '--focus-ring': ensure(accent, [paper, bg, inputBg], 3),
    '--danger': ensure('#c0392b', [paper, bg, inputBg], 4.5), '--ok': ensure('#1e7a46', [paper, bg, inputBg], 4.5),
    '--hi': lum(paper) > .4 ? '#fff0a8' : mixHex(paper, '#ffd84a', .45)
  };
}
window.SiteThemes = { list: T, tokens, ratio };
let current = 0;
const clampIdx = n => { n = Number(n); return Number.isInteger(n) && n >= 0 && n < T.length ? n : 0; };
function apply(n, opts) {
  opts = opts || {};
  current = clampIdx(n);
  const t = T[current], r = document.documentElement, tk = tokens(t);
  Object.entries(tk).forEach(([k, v]) => r.style.setProperty(k, v));
  r.style.colorScheme = lum(t[2]) > .4 ? 'light' : 'dark';
  r.dataset.theme = String(current);
  store.set('siteTheme', String(current));
  const meta = document.querySelector('meta[name="theme-color"]'); if (meta) meta.setAttribute('content', t[1]);
  const name = document.getElementById('themeName'); if (name) name.textContent = t[0];
  const mini = document.getElementById('themeMini'); if (mini) mini.style.cssText = `--sw-bg:${t[1]};--sw-paper:${t[2]};--sw-accent:${t[5]};--sw-ink:${t[3]}`;
  document.querySelectorAll('#themeList [role="option"]').forEach((o, i) => { o.setAttribute('aria-selected', String(i === current)); o.tabIndex = i === current ? 0 : -1; });
  if (opts.announce) announce(`Tema alterado para ${t[0]}.`);
}
function buildMenu(slot) {
  slot.innerHTML = `<button type="button" class="theme-btn" id="themeBtn" aria-haspopup="true" aria-expanded="false" aria-controls="themePanel">
<svg class="theme-btn__icon" viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false"><path fill="currentColor" d="M12 3a9 9 0 0 0 0 18c1.2 0 2-.8 2-1.8 0-.5-.2-.9-.5-1.3-.3-.3-.5-.7-.5-1.2 0-1 .8-1.7 1.8-1.7H17a4 4 0 0 0 4-4c0-4.4-4-8-9-8Zm-5.5 9a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3Zm3-4a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3Zm5 0a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3Zm3.5 4a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3Z"/></svg>
<span class="theme-btn__text">Tema: <strong id="themeName"></strong></span><span class="theme-mini" id="themeMini" aria-hidden="true"><i></i><i></i><i></i></span></button>
<div class="theme-panel" id="themePanel" hidden><p class="theme-panel__title" id="themeTitle">Escolha um tema de cores</p>
<div class="theme-grid" id="themeList" role="listbox" aria-labelledby="themeTitle" aria-orientation="horizontal">${T.map((t, i) => `<div role="option" class="theme-opt" id="themeOpt${i}" data-theme="${i}" tabindex="-1" aria-selected="false" title="${escHtml(t[0])}" style="--sw-bg:${t[1]};--sw-paper:${t[2]};--sw-accent:${t[5]};--sw-line:${t[4]}"><span class="theme-opt__sw" aria-hidden="true"></span><span class="theme-opt__lbl">${escHtml(t[0])}</span></div>`).join('')}</div></div>`;
  const btn = slot.querySelector('#themeBtn'), panel = slot.querySelector('#themePanel'), list = slot.querySelector('#themeList');
  const opts = () => [...list.querySelectorAll('[role="option"]')];
  const isOpen = () => !panel.hidden;
  function open() { panel.hidden = false; btn.setAttribute('aria-expanded', 'true'); const o = opts()[current]; if (o) o.focus(); }
  function close(returnFocus) { if (!isOpen()) return; panel.hidden = true; btn.setAttribute('aria-expanded', 'false'); if (returnFocus) btn.focus(); }
  function choose(i) { apply(i, { announce: true }); close(true); }
  btn.addEventListener('click', () => isOpen() ? close(false) : open());
  btn.addEventListener('keydown', e => { if (e.key === 'ArrowDown' && !isOpen()) { e.preventDefault(); open(); } });
  list.addEventListener('click', e => { const o = e.target.closest('[role="option"]'); if (o) choose(+o.dataset.theme); });
  list.addEventListener('keydown', e => {
    const all = opts(), i = all.indexOf(document.activeElement), cols = 5;
    let n = i;
    if (e.key === 'ArrowRight') n = Math.min(all.length - 1, i + 1);
    else if (e.key === 'ArrowLeft') n = Math.max(0, i - 1);
    else if (e.key === 'ArrowDown') n = Math.min(all.length - 1, i + cols);
    else if (e.key === 'ArrowUp') n = Math.max(0, i - cols);
    else if (e.key === 'Home') n = 0;
    else if (e.key === 'End') n = all.length - 1;
    else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); if (i >= 0) choose(i); return; }
    else if (e.key === 'Tab') { close(false); return; }
    else return;
    e.preventDefault();
    all.forEach((o, k) => { o.tabIndex = k === n ? 0 : -1; });
    all[n].focus();
  });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && isOpen()) { e.preventDefault(); close(true); } });
  document.addEventListener('pointerdown', e => { if (isOpen() && !slot.contains(e.target)) close(false); });
}
const boot = () => {
  apply(store.get('siteTheme', '0'));
  const slot = document.getElementById('theme-slot');
  if (slot && !slot.querySelector('#themeBtn')) { buildMenu(slot); apply(current); }
};
apply(store.get('siteTheme', '0'));
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();

/* ---------- Estrutura global: rodapé institucional, menu de atividades e ano dinâmico ---------- */
function footerHTML() {
  return `<div class="site-footer__grid">
<section class="site-footer__block" aria-labelledby="ft-projeto"><p class="site-footer__title" id="ft-projeto">Gerador de Atividades Pedagógicas</p><p>Atividades pedagógicas gratuitas em PDF A4, geradas no navegador, sem cadastro e prontas para imprimir.</p></section>
<nav class="site-footer__block" aria-label="Links institucionais"><p class="site-footer__title">Institucional</p><ul class="site-footer__links"><li><a href="atividades.html">Atividades</a></li><li><a href="direitos.html">Direitos Autorais</a></li><li><a href="sugestoes.html">Enviar sugestão</a></li><li><a href="privacidade.html">Política de Privacidade</a></li><li><a href="LICENSE">Licença MIT</a></li></ul></nav>
<section class="site-footer__block" aria-labelledby="ft-creditos"><p class="site-footer__title" id="ft-creditos">Créditos</p><p>Desenvolvido por <a href="https://github.com/Projetos-Professor-Esmael" target="_blank" rel="noopener noreferrer">Professor Esmael</a></p><p>© <span data-year>${new Date().getFullYear()}</span> Projetos pedagógicos.</p></section>
</div>`;
}
function initChrome() {
  let f = document.querySelector('footer');
  if (!f) { f = document.createElement('footer'); document.body.append(f); }
  f.className = 'site-footer'; f.id = 'site-footer'; f.innerHTML = footerHTML();
  if (!document.getElementById('status-announcer')) announce('');
  const nav = document.querySelector('nav[aria-label="Atividades"]'), cur = nav && nav.querySelector('[aria-current="page"]');
  if (cur) {
    const center = () => { nav.scrollLeft = Math.max(0, cur.offsetLeft - (nav.clientWidth - cur.offsetWidth) / 2); };
    center(); addEventListener('load', center); addEventListener('resize', center);
  }
  store.del('activityPairs'); store.del('cz');
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initChrome); else initChrome();


(function(){const s=document.createElement('script');s.src='js/feedback.js';s.defer=true;document.head.append(s);})();
if ('serviceWorker' in navigator) window.addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));

/* Assistente pedagógico local: orientação, leitura de materiais e extração de conceitos.
   O conteúdo permanece no navegador; não há envio automático para servidores. */
(function teacherAssistant(){
  function add(){
    if(document.querySelector('.teacher-chat')) return;
    const listTarget=()=>document.querySelector('#pairs')||document.querySelector('#w');
    initAiHelper(listTarget,()=>`Crie pelo menos 10 palavras ou conceitos para uma atividade de ${document.querySelector('h1')?.textContent||'revisão'}. Tema: [INFORME O TEMA]. Turma: [INFORME A TURMA]. Retorne somente uma lista, uma por linha, exatamente neste formato: PALAVRA: definição ou dica curta. Use linguagem adequada aos estudantes e não numere os itens.`);
    const host=document.createElement('aside');host.className='teacher-chat';host.setAttribute('aria-label','Ajuda ao professor');host.innerHTML=`
      <button class="chat-toggle" type="button" aria-expanded="false" aria-controls="teacherPanel" aria-label="Ajuda ao professor" title="Ajuda ao professor"><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" focusable="false"><path fill="currentColor" d="M12 2 14.4 8.6 21 11l-6.6 2.4L12 20l-2.4-6.6L3 11l6.6-2.4L12 2Zm7 12 1 2.5 2.5 1-2.5 1L19 21l-1-2.5-2.5-1 2.5-1 1-2.5Z"/></svg><span class="chat-toggle__label">Ajuda ao professor</span></button>
      <section class="chat-panel" id="teacherPanel" aria-label="Assistente do professor">
        <h2>Assistente pedagógico</h2><p>Receba orientações ou transforme um material em uma lista de termos e definições. PDFs precisam ter texto selecionável; arquivos digitalizados como imagem não passam por OCR.</p>
        <div class="chat-log" id="teacherChatLog" role="log" aria-live="polite"><p><b>Assistente:</b> Olá! Posso explicar como usar o gerador, sugerir uma atividade ou extrair conceitos de um material que você enviar.</p></div>
        <label for="teacherQuestion">Faça uma pergunta ao assistente</label><input id="teacherQuestion" type="text" placeholder="Ex.: Qual atividade funciona melhor para revisão?"><div class="chat-actions"><button class="primary" id="askAssistant" type="button">Enviar pergunta</button></div>
        <label for="teacherFile">Enviar atividade/material (TXT, PDF, DOCX, HTML)</label><input id="teacherFile" type="file" accept=".txt,.md,.csv,.html,.htm,.pdf,.docx">
        <label for="teacherSource">Ou cole o texto da atividade</label><textarea id="teacherSource" placeholder="Cole aqui o texto da atividade, capítulo ou roteiro..."></textarea>
        <label for="teacherKind">Montar conteúdo para</label><select id="teacherKind"><option value="current">Atividade aberta nesta página</option><option value="bingo">Bingo</option><option value="associacao">Associação</option><option value="quiz">Quiz</option><option value="embaralhadas">Palavras embaralhadas</option><option value="criptograma">Criptograma</option><option value="memoria">Memória</option><option value="caca">Caça-palavras</option><option value="cruzadinha">Cruzadinha</option></select>
        <div class="chat-actions"><button class="primary" id="extractTerms" type="button">Extrair termos e dicas</button><button id="chatGuide" type="button">Como usar?</button><button id="chatClear" type="button">Limpar</button></div>
      </section>`;
    document.body.append(host);
    const panel=host.querySelector('.chat-panel'),toggle=host.querySelector('.chat-toggle'),log=host.querySelector('#teacherChatLog');let source='';
    const say=(who,msg)=>{const p=document.createElement('p');p.innerHTML=`<b>${who}:</b> ${String(msg).replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c])).replace(/\n/g,'<br>')}`;log.append(p);log.scrollTop=log.scrollHeight};
    toggle.onclick=()=>{const open=panel.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));announce(open?'Assistente do professor aberto.':'Assistente do professor fechado.')};document.addEventListener('keydown',e=>{if(e.key==='Escape'&&panel.classList.contains('open')){toggle.click();toggle.focus()}});
    async function loadScript(url){return new Promise((resolve,reject)=>{const s=document.createElement('script');s.src=url;s.onload=resolve;s.onerror=reject;document.head.append(s)})}
    async function extractFile(file){const ext=file.name.split('.').pop().toLowerCase();if(['txt','md','csv','html','htm'].includes(ext))return await file.text();if(ext==='pdf'){if(!window.pdfjsLib)await loadScript('https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js');window.pdfjsLib.GlobalWorkerOptions.workerSrc='https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';const buf=await file.arrayBuffer(),pdf=await window.pdfjsLib.getDocument({data:buf}).promise;let out='';for(let i=1;i<=pdf.numPages;i++){const page=await pdf.getPage(i),c=await page.getTextContent();out+=c.items.map(x=>x.str).join(' ')+'\n'}return out}if(ext==='docx'){if(!window.mammoth)await loadScript('https://cdnjs.cloudflare.com/ajax/libs/mammoth/1.8.0/mammoth.browser.min.js');const b=await file.arrayBuffer(),r=await window.mammoth.extractRawText({arrayBuffer:b});return r.value}throw new Error('Formato não reconhecido. Use TXT, PDF, DOCX, HTML ou cole o texto.');}
    host.querySelector('#teacherFile').onchange=async e=>{const f=e.target.files[0];if(!f)return;try{source=await extractFile(f);host.querySelector('#teacherSource').value=source;say('Assistente',`Material lido: ${f.name}. Agora clique em “Extrair termos e dicas”.`)}catch(err){say('Assistente',`Não consegui ler esse arquivo: ${err.message}`)}};
    host.querySelector('#teacherSource').oninput=e=>source=e.target.value;
    host.querySelector('#askAssistant').onclick=()=>{const q=host.querySelector('#teacherQuestion').value.trim();if(!q)return;say('Professor',q);const t=q.toLocaleLowerCase('pt-BR');let a='Escolha a atividade de acordo com o objetivo da aula. Cadastre termos e definições no formato PALAVRA: dica, confira a prévia e só então baixe o PDF.';if(t.includes('bingo'))a='Use o bingo para revisão coletiva e participação oral. Cadastre pelo menos 9 termos para cartelas 3×3 ou 25 para 5×5. Escolha se as casas mostram palavras ou dicas.';else if(t.includes('associa'))a='A Associação é indicada para relacionar conceitos e definições. Os termos e as definições aparecem em colunas embaralhadas; o gabarito fica em página separada.';else if(t.includes('quiz')||t.includes('prova'))a='O Quiz é indicado para verificar compreensão. Cada definição vira uma questão de múltipla escolha. Configure de 3 a 5 alternativas e revise se os distratores fazem sentido.';else if(t.includes('embaral'))a='Palavras embaralhadas funcionam bem para vocabulário e memorização. O estudante reorganiza as letras com ou sem dica.';else if(t.includes('cripto'))a='O Criptograma é uma atividade de decodificação. Cada número representa uma letra; a chave parcial ajuda o estudante a descobrir os termos.';else if(t.includes('mem'))a='O Jogo da memória trabalha associação e recuperação de conceitos. Cada par reúne um termo e sua definição; imprima, recorte e embaralhe as cartas.';else if(t.includes('pdf')||t.includes('imprim'))a='Gere a atividade, confira a prévia e use “Baixar PDF A4”. O PDF inclui cabeçalho e, nas atividades que exigem correção, uma página de gabarito.';else if(t.includes('ia')||t.includes('palavra')||t.includes('lista'))a='Copie o comando do bloco “Atalho com IA”, peça à IA pelo menos 10 termos e definições curtas no formato PALAVRA: definição ou dica. Cole a resposta na caixa e clique em Aplicar lista.';say('Assistente',a)};
    host.querySelector('#teacherQuestion').addEventListener('keydown',e=>{if(e.key==='Enter')host.querySelector('#askAssistant').click()});
    host.querySelector('#chatGuide').onclick=()=>say('Assistente','1. Envie seu arquivo ou cole o texto. 2. Escolha a atividade de destino. 3. Clique em “Extrair termos e dicas”. 4. Revise a lista gerada e complete ou ajuste as definições. 5. Gere a atividade e confira a prévia antes de baixar o PDF. Para melhores resultados, use um texto com conceitos e explicações claros.');
    host.querySelector('#chatClear').onclick=()=>{source='';host.querySelector('#teacherSource').value='';host.querySelector('#teacherFile').value='';log.innerHTML='<p><b>Assistente:</b> Área limpa. Envie outro material ou faça uma pergunta.</p>'};
    host.querySelector('#extractTerms').onclick=()=>{
      source=host.querySelector('#teacherSource').value.trim();if(!source){say('Assistente','Envie um arquivo ou cole primeiro o conteúdo da atividade.');return}
      const clean=source.replace(/https?:\/\/\S+/g,' ').replace(/\s+/g,' '),sentences=clean.split(/(?<=[.!?])\s+/).map(x=>x.trim()).filter(x=>x.length>35),stop=new Set('A AO AOS AS À ÀS O OS UM UMA UNS UMAS DE DO DA DOS DAS EM NO NA NOS NAS POR PARA COM SEM SOB SOBRE ENTRE ATÉ APÓS ANTES QUE QUEM COMO MAIS MUITO POUCO JÁ NÃO SIM SER TER FOI SÃO TEM SUA SEU SUAS SEUS ESTE ESTA ESSE ESSA ESTES ESTAS ESSES ESSAS ISSO ISTO ELE ELA ELES ELAS NÓS VOCÊ VOCÊS MEU MINHA MEUS MINHAS PELO PELA PELOS PELAS TAMBÉM QUANDO ONDE QUAL QUAIS OU MAS SEU SUA THE AND THIS THAT FROM WITH'.split(' ')),found=new Map();
      // Prioriza termos em caixa alta; complementa com expressões nominais recorrentes.
      const caps=clean.match(/\b[A-ZÁÉÍÓÚÂÊÔÃÕÇ][A-ZÁÉÍÓÚÂÊÔÃÕÇ0-9-]{2,}(?:\s+[A-ZÁÉÍÓÚÂÊÔÃÕÇ][A-ZÁÉÍÓÚÂÊÔÃÕÇ0-9-]{2,}){0,2}\b/g)||[];
      caps.forEach(w=>{const k=w.normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^A-Z0-9]/g,'');if(k.length>2&&!stop.has(k)&&!found.has(k))found.set(k,w)});
      if(found.size<5){const freq=new Map();clean.toLocaleUpperCase('pt-BR').match(/[A-ZÁÉÍÓÚÂÊÔÃÕÇ]{5,}/g)?.forEach(w=>{const k=w.normalize('NFD').replace(/[\u0300-\u036f]/g,'');if(!stop.has(k))freq.set(w,(freq.get(w)||0)+1)});[...freq].sort((a,b)=>b[1]-a[1]).forEach(([w])=>{const k=w.normalize('NFD').replace(/[\u0300-\u036f]/g,'');if(found.size<14&&!found.has(k))found.set(k,w)})}
      const entries=[...found.values()].slice(0,18);if(!entries.length){say('Assistente','Não identifiquei termos automaticamente. Tente colar o texto sem imagens ou títulos decorativos, ou digite os conceitos manualmente.');return}
      const result=entries.map((w,i)=>{const base=w.toLocaleUpperCase('pt-BR'),sentence=sentences.find(s=>s.toLocaleUpperCase('pt-BR').includes(base));let clue=sentence?sentence.replace(new RegExp(w.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'),'i'),'_____').slice(0,180):'Conceito identificado no material enviado; complete a definição.';return `${w}: ${clue}`}).join('\n');
      const dest=host.querySelector('#teacherKind').value;const activeHref=document.querySelector('.activity-nav a[aria-current="page"]')?.getAttribute('href');const currentKind=window.ACTIVITY_KIND||(activeHref==='cruzadinha.html'?'cruzadinha':'caca');const hasList=!!(document.querySelector('#w')||document.querySelector('#pairs')),targetKind=dest==='current'?(hasList?currentKind:'caca'):dest;
      const targetPage={caca:'index.html',cruzadinha:'cruzadinha.html',bingo:'bingo.html',associacao:'associacao.html',quiz:'quiz.html',embaralhadas:'embaralhadas.html',criptograma:'criptograma.html',memoria:'memoria.html'}[targetKind]||'index.html';
      if(targetKind!==currentKind||!hasList){store.set('handoff:pairs',result);say('Assistente',`${entries.length} termos extraídos. Abrindo a atividade escolhida; revise as definições antes de gerar.`);setTimeout(()=>{window.location.href=targetPage},450);return}
      const target=(targetKind==='caca'||targetKind==='cruzadinha')?document.querySelector('#w'):document.querySelector('#pairs');
      if(target){target.value=result;target.dispatchEvent(new Event('input',{bubbles:true}));target.scrollIntoView({behavior:'smooth',block:'center'});say('Assistente',`${entries.length} termos extraídos e inseridos no campo da atividade. Revise as definições: a extração automática é uma sugestão, não uma correção pedagógica.`)}else{say('Assistente','Não encontrei o campo de lista nesta página. Tente selecionar outra atividade.');}
    };
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',add);else add();
})();
