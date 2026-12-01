(() => {
'use strict';
const $ = s => document.querySelector(s);

/* ---------- Auxiliares de desenho SVG ---------- */
const attr = o => o ? ' ' + o : '';
const R = (x, y, w, h, f, o) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}"${attr(o)}/>`;
const C = (x, y, r, f, o) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"${attr(o)}/>`;
const E = (x, y, rx, ry, f, o) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}"${attr(o)}/>`;
const P = (d, f, o) => `<path d="${d}" fill="${f}"${attr(o)}/>`;
const L = (x1, y1, x2, y2, s, w, o) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${s}" stroke-width="${w || 3}"${o && o.includes('stroke-linecap') ? '' : ' stroke-linecap="round"'}${attr(o)}/>`;
const T = (x, y, t, f, sz, halo) => { const base = `<text x="${x}" y="${y}" font-size="${sz || 13}" font-family="Arial,Helvetica,sans-serif" font-weight="700" text-anchor="middle"`; return (halo ? `${base} fill="${halo}" stroke="${halo}" stroke-width="4" stroke-linejoin="round">${t}</text>` : '') + `${base} fill="${f}">${t}</text>`; };
const G = (inner, o) => `<g${attr(o)}>${inner}</g>`;
const S = (c, w) => `stroke="${c}" stroke-width="${w}"`;
const SR = (c, w) => `stroke="${c}" stroke-width="${w}" stroke-linecap="round"`;
const NOFILL = 'none';
const poly = (pts, f, o) => `<polygon points="${pts}" fill="${f}"${attr(o)}/>`;
const dots = (list, r, f) => list.map(([x, y]) => C(x, y, r, f)).join('');
const books = (x0, b, list, skip) => { let x = x0, out = ''; list.forEach(([w, h, c], i) => { if (i !== skip) out += R(x, b - h, w, h, c, S('#3b2a1a', 1.5)) + R(x + 3, b - h + 8, w - 6, 3, '#f8f1d8') + R(x + 3, b - h + 16, w - 6, 2, '#f8f1d8'); x += w + 2; }); return out; };

/* ---------- As 10 cenas ----------
   Cada cena chama D(n, versãoA, versãoB, [x, y, raio], descrição) exatamente 7 vezes.
   A versão A usa o primeiro argumento e a B o segundo; a descrição alimenta o gabarito. */
const mito = (x, y, rot) => G(E(0, 0, 38, 17, '#f6a35b', S('#c76a1f', 4)) + P('M-26 0q7-12 13 0t13 0t13 0', NOFILL, S('#c76a1f', 3)), `transform="translate(${x} ${y}) rotate(${rot})"`);
const cloud = (x, y, s) => G(E(0, 0, 34, 16, '#fff') + E(-18, -8, 18, 14, '#fff') + E(14, -14, 20, 16, '#fff'), `transform="translate(${x} ${y}) scale(${s})"`);
const mush = (x, y) => P(`M${x - 14} ${y} q14-22 28 0Z`, '#e63946') + C(x - 5, y - 7, 2.5, '#fff') + C(x + 5, y - 10, 2.5, '#fff') + R(x - 4, y, 8, 12, '#f1e4c8');
const palm = (x, y) => G(P('M0 0q6-30-2-62', NOFILL, S('#8a5a36', 7) + ' stroke-linecap="round"') + G(['M0 0q-30-6-44 14', 'M0 0q-20-22-46-14', 'M0 0q8-26 36-26', 'M0 0q26-4 42 14', 'M0 0q10-10 30-8'].map(d => P(d, NOFILL, SR('#2f9e57', 7))).join('') + C(-3, 6, 4, '#7a4a1f') + C(4, 8, 4, '#7a4a1f'), 'transform="translate(-2 -62)"'), `transform="translate(${x} ${y})"`);
const bird = (x, y) => G(P('M-10 0q5-8 10 0q5-8 10 0', NOFILL, SR('#5b3d12', 3)), `transform="translate(${x} ${y})"`);
const ball = (x, y) => C(x, y, 9, '#fff', S('#222', 2)) + P(`M${x - 4} ${y - 2}l4-4 4 4-2 5h-4Z`, '#222');
const cone = x => P(`M${x - 8} 314L${x} 292L${x + 8} 314Z`, '#ff6b1a', S('#8a3200', 1.5));
const netLines = x => G(L(x + 6, 142, x + 6, 190, '#666', 1.5) + L(x + 12, 142, x + 12, 190, '#666', 1.5) + L(x, 154, x + 18, 154, '#666', 1.5) + L(x, 166, x + 18, 166, '#666', 1.5) + L(x, 178, x + 18, 178, '#666', 1.5));
const winB = (x, y) => R(x, y, 16, 22, '#fff3b0', S('#7b8794', 1.5));
const petal = (a, cx, cy) => E(0, -9, 5, 8, '#ff7eb6', `transform="translate(${cx} ${cy}) rotate(${a})"`);
const apple = (x, y) => C(x, y, 7, '#e63946', S('#8e1b24', 1.5));
const tube = (x, c) => R(x, 116, 13, 34, c, S('#555', 1.5)) + R(x + 3, 110, 7, 7, '#999');
const star = (x, y) => C(x, y, 1.7, '#fff');

const SCENES = [
{
  chip: 'Ciências', theme: 'Ciências: célula animal', title: 'Célula animal',
  alt: 'Célula animal com núcleo, mitocôndrias, complexo de Golgi, lisossomo, centríolos e vacúolo',
  draw: D => [
    R(0, 0, 520, 330, '#fff6e8'),
    E(255, 168, 225, 143, '#ffd9d6', S('#d9696f', 7)), E(255, 168, 206, 126, '#ffe9e5'),
    P('M205 112q-34 18-18 46q14 22-8 44q-10 12 4 30', NOFILL, SR('#d98ab0', 6)),
    P('M217 104q-44 24-26 58q12 24-8 46', NOFILL, SR('#d98ab0', 4)),
    C(268, 160, 54, '#cbbdf3', S('#6f5bb3', 5)),
    P('M240 150q14-14 28 0t28 4M244 176q18 10 34-2t22 4', NOFILL, SR('#8a76cf', 3)),
    D(1, C(282, 148, 16, '#5b3fa3'), C(282, 148, 8, '#5b3fa3'), [282, 148, 28], 'O nucléolo (bolinha escura dentro do núcleo) é grande na Imagem A e pequeno na Imagem B.'),
    mito(150, 136, -25),
    D(2, mito(395, 205, 20), '', [395, 205, 48], 'A segunda mitocôndria (à direita, abaixo do Golgi) aparece na Imagem A e não existe na Imagem B.'),
    [95, 106, 117].map(y => P(`M335 ${y}q38-14 76 0`, NOFILL, SR('#2f9c8a', 8))).join(''),
    D(3, P('M335 128q38-14 76 0', NOFILL, SR('#2f9c8a', 8)), '', [373, 112, 40], 'O complexo de Golgi tem 4 camadas na Imagem A e só 3 na Imagem B.'),
    D(4, G(C(188, 236, 16, '#8bd07a', S('#3f8f33', 4)) + C(182, 232, 3, '#3f8f33') + C(194, 232, 3, '#3f8f33') + C(188, 242, 3, '#3f8f33')), C(188, 236, 16, '#8bd07a', S('#3f8f33', 4)), [188, 236, 26], 'O lisossomo (círculo verde, parte inferior esquerda) tem três pontinhos dentro na Imagem A e está vazio na Imagem B.'),
    D(5, G(R(-15, -4, 30, 8, '#7a5a2c') + R(-4, 6, 8, 26, '#7a5a2c'), 'transform="translate(222 82)"'), G(R(-15, -4, 30, 8, '#7a5a2c') + R(-15, 10, 30, 8, '#7a5a2c'), 'transform="translate(222 82)"'), [222, 92, 30], 'Os centríolos (parte superior) formam um "T" na Imagem A e ficam paralelos, um sobre o outro, na Imagem B.'),
    D(6, C(332, 262, 22, '#c4e7f6', S('#4b9cc0', 4)), C(332, 262, 12, '#c4e7f6', S('#4b9cc0', 4)), [332, 262, 30], 'O vacúolo (círculo azul claro, parte inferior) é grande na Imagem A e pequeno na Imagem B.'),
    D(7, P('M480 170q16-24 28 0t0 24', NOFILL, SR('#d9696f', 6)), '', [494, 180, 20], 'O flagelo (cauda ondulada à direita da célula) aparece na Imagem A e não existe na Imagem B.'),
    dots([[140, 190], [160, 176], [300, 240], [318, 226], [225, 212], [425, 160], [440, 185], [120, 105], [300, 90]], 3.5, '#a2455b'),
    T(268, 234, 'Núcleo', '#4b3a8f'), T(140, 172, 'Mitocôndria', '#8a4a12', 12), T(373, 154, 'Golgi', '#1d6d5f', 12),
    T(188, 268, 'Lisossomo', '#2f6f25', 12), T(222, 66, 'Centríolos', '#5a4220', 12), T(332, 236, 'Vacúolo', '#2b6f8f', 12)
  ].join('')
},
{
  chip: 'Astronomia', theme: 'Astronomia: Sistema Solar', title: 'Sistema Solar',
  alt: 'Sistema Solar com o Sol, planetas de Mercúrio a Saturno, cinturão de asteroides e um cometa',
  draw: D => [
    R(0, 0, 520, 330, '#0e1a3d'),
    [[30, 30], [90, 62], [150, 36], [210, 82], [260, 30], [330, 46], [400, 28], [500, 110], [60, 292], [130, 302], [210, 292], [300, 308], [380, 296], [470, 302], [510, 240], [20, 236], [350, 262], [410, 240]].map(([x, y]) => star(x, y)).join(''),
    [80, 120, 175, 232, 335, 432].map(r => C(30, 165, r, NOFILL, 'stroke="#5b6a99" stroke-width="1.2" stroke-dasharray="5 5"')).join(''),
    D(5, G([0, 1, 2, 3, 4, 5, 6, 7].map(i => { const a = i * Math.PI / 4; return L((30 + 70 * Math.cos(a)).toFixed(1), (165 + 70 * Math.sin(a)).toFixed(1), (30 + 90 * Math.cos(a)).toFixed(1), (165 + 90 * Math.sin(a)).toFixed(1), '#ffb703', 6); }).join('')), '', [95, 165, 40], 'O Sol tem raios (traços laranja ao redor) na Imagem A e aparece sem raios na Imagem B.'),
    C(30, 165, 68, '#ffb703'), C(30, 165, 54, '#ffd166'),
    C(110, 165, 7, '#b0b0b0'), C(150, 165, 12, '#e8b86d'), C(205, 165, 13, '#3b82f6'),
    P('M198 160q6-6 10 0q2 6-4 8q-6 0-6-8Z', '#4caf50'),
    D(2, C(224, 146, 4, '#d9d9d9'), '', [224, 146, 16], 'A Lua (bolinha cinza ao lado da Terra) aparece na Imagem A e não existe na Imagem B.'),
    D(4, C(262, 165, 10, '#e2573b'), C(262, 165, 17, '#e2573b'), [262, 165, 24], 'Marte (planeta vermelho) é pequeno na Imagem A e maior na Imagem B.'),
    D(6, dots([[300, 104], [303, 120], [298, 136], [304, 152], [299, 176], [305, 192], [298, 208], [302, 226]], 3, '#c9b79c'), dots([[303, 120], [304, 152], [305, 192]], 3, '#c9b79c'), [301, 165, 66], 'O cinturão de asteroides (pontos entre Marte e Júpiter) tem 8 pedras na Imagem A e apenas 3 na Imagem B.'),
    C(365, 165, 34, '#d9a066'),
    L(333.2, 153, 396.8, 153, '#b97b45', 5, 'stroke-linecap="butt"'), L(332, 173, 398, 173, '#b97b45', 5, 'stroke-linecap="butt"'), L(339.1, 143, 390.9, 143, '#b97b45', 3, 'stroke-linecap="butt"'),
    D(3, E(380, 178, 9, 6, '#c0392b'), '', [380, 178, 18], 'A Grande Mancha Vermelha (oval vermelho em Júpiter) aparece na Imagem A e não existe na Imagem B.'),
    C(462, 165, 20, '#e5c07b'),
    D(1, E(462, 165, 40, 10, NOFILL, S('#c9a55c', 5) + ' transform="rotate(-20 462 165)"'), '', [462, 165, 46], 'Os anéis de Saturno aparecem na Imagem A e não existem na Imagem B.'),
    D(7, G(C(430, 60, 6, '#fff') + P('M430 60L492 30L472 68Z', '#bfe3ff', 'fill-opacity=".65"')), '', [455, 52, 40], 'O cometa com cauda (parte superior direita) aparece na Imagem A e não existe na Imagem B.'),
    T(110, 190, 'Mercúrio', '#dfe7ff', 10), T(150, 205, 'Vênus', '#dfe7ff', 10), T(205, 202, 'Terra', '#dfe7ff', 10),
    T(262, 205, 'Marte', '#dfe7ff', 10), T(365, 217, 'Júpiter', '#dfe7ff', 10), T(462, 205, 'Saturno', '#dfe7ff', 10), T(36, 258, 'Sol', '#ffd166', 12)
  ].join('')
},
{
  chip: 'Geografia', theme: 'Geografia: ciclo da água e relevo', title: 'Ciclo da água e relevo',
  alt: 'Paisagem com sol, nuvens, chuva, montanha com neve, rio, ponte, lago com barco e árvores',
  draw: D => [
    R(0, 0, 520, 330, '#cfeeff'),
    C(70, 60, 26, '#ffd34e'),
    D(1, G([0, 1, 2, 3, 4, 5, 6, 7].map(i => { const a = i * Math.PI / 4; return L((70 + 34 * Math.cos(a)).toFixed(1), (60 + 34 * Math.sin(a)).toFixed(1), (70 + 48 * Math.cos(a)).toFixed(1), (60 + 48 * Math.sin(a)).toFixed(1), '#ffb703', 5); }).join('')), '', [70, 60, 54], 'O sol tem raios ao redor na Imagem A e aparece sem raios na Imagem B.'),
    cloud(225, 62, 1),
    D(5, [203, 213, 223, 233, 243, 253].map(x => L(x, 92, x - 4, 114, '#3b82c4', 3)).join(''), [213, 233, 253].map(x => L(x, 92, x - 4, 114, '#3b82c4', 3)).join(''), [228, 103, 36], 'A chuva tem 6 pingos na Imagem A e apenas 3 na Imagem B.'),
    D(2, cloud(420, 92, .9), '', [420, 92, 44], 'A segunda nuvem (à direita, no alto) aparece na Imagem A e não existe na Imagem B.'),
    P('M-10 238L80 135L165 238Z', '#a7b4c6'),
    P('M170 242L310 72L452 242Z', '#7f8ca3'), P('M310 72L452 242L360 242Z', '#6f7c93'),
    D(3, P('M310 72L283 106L298 100L310 116L323 100L338 106Z', '#fff'), '', [310, 96, 34], 'O pico da montanha tem neve (cobertura branca) na Imagem A e aparece sem neve na Imagem B.'),
    P('M0 330V240Q130 222 260 242T520 230V330Z', '#8ed17a'),
    E(105, 292, 88, 32, '#5bb6ea', S('#3e92c7', 3)),
    P('M312 238q-34 26 6 48t-14 44', NOFILL, SR('#4aa3df', 16)),
    D(4, G(R(286, 277, 64, 11, '#8a5a36') + R(288, 266, 4, 12, '#6b3f17') + R(344, 266, 4, 12, '#6b3f17') + L(288, 268, 346, 268, '#6b3f17', 3)), '', [318, 280, 40], 'A ponte sobre o rio aparece na Imagem A e não existe na Imagem B.'),
    P('M70 296h70l-10 14H80Z', '#e76f51'), L(105, 296, 105, 252, '#6b3f17', 3),
    D(7, P('M105 254L105 292L142 292Z', '#fff', S('#999', 2)), '', [118, 274, 34], 'O barco no lago tem uma vela triangular na Imagem A e está sem vela na Imagem B.'),
    R(458, 206, 8, 36, '#8a5a36'), C(462, 192, 22, '#2f9e57'),
    D(6, G(R(493, 216, 7, 28, '#8a5a36') + C(496, 205, 18, '#37a862')), '', [496, 214, 28], 'Há uma segunda árvore (à direita) na Imagem A e só uma árvore na Imagem B.'),
    [70, 105, 140].map(x => L(x, 262, x, 230, '#e07a1f', 3) + P(`M${x - 7} 234L${x} 222L${x + 7} 234Z`, '#e07a1f')).join(''),
    T(105, 208, 'Evaporação', '#7a3b00', 13, '#ffffff'), T(228, 136, 'Precipitação', '#1d4f8a', 13, '#ffffff'), T(225, 28, 'Condensação', '#3b4a5a', 13, '#ffffff')
  ].join('')
},
{
  chip: 'Biologia', theme: 'Biologia: ecossistema florestal', title: 'Ecossistema florestal',
  alt: 'Floresta com árvores, pássaro, coelho, cogumelos, borboleta, flor e maçãs',
  draw: D => [
    R(0, 0, 520, 330, '#d9f2e6'), C(60, 55, 28, '#ffd54a'),
    P('M0 235Q130 190 260 232T520 212V330H0Z', '#7cc576'), P('M0 282Q130 256 260 282T520 270V330H0Z', '#5fae62'),
    R(94, 140, 22, 118, '#8a5a36'), C(105, 118, 50, '#2f8f4e'), C(78, 138, 30, '#3a9d57'), C(134, 136, 30, '#3a9d57'),
    R(258, 120, 26, 140, '#7d4f2e'), C(240, 112, 28, '#3a9d57'), C(302, 110, 28, '#3a9d57'),
    D(1, C(271, 90, 50, '#2f8f4e'), C(271, 98, 30, '#2f8f4e'), [271, 92, 56], 'A copa da árvore do meio é grande na Imagem A e bem menor na Imagem B.'),
    P('M284 152q24-8 48-24', NOFILL, SR('#7d4f2e', 6)),
    D(2, G(E(332, 120, 12, 8, '#e63946') + C(343, 115, 6, '#e63946') + P('M349 113l9 3-9 4Z', '#f4a300') + C(345, 114, 1.5, '#222') + P('M321 122l-14-6 3 10Z', '#b3202c')), '', [332, 120, 26], 'O pássaro vermelho no galho aparece na Imagem A e não existe na Imagem B.'),
    R(402, 150, 22, 110, '#8a5a36'), C(413, 124, 54, '#35994f'),
    D(7, [[388, 112], [436, 106], [412, 142], [440, 140]].map(([x, y]) => apple(x, y)).join(''), [[388, 112], [440, 140]].map(([x, y]) => apple(x, y)).join(''), [413, 126, 44], 'A macieira tem 4 maçãs na Imagem A e apenas 2 na Imagem B.'),
    mush(160, 302),
    D(3, mush(196, 306) + mush(232, 298), mush(196, 306), [214, 302, 34], 'Há 3 cogumelos no chão na Imagem A e apenas 2 na Imagem B.'),
    E(332, 292, 26, 15, '#e6e0d6', S('#8c8576', 2)), C(354, 278, 12, '#e6e0d6', S('#8c8576', 2)), C(306, 290, 6, '#fff', S('#8c8576', 1.5)), C(358, 276, 1.8, '#222'), E(350, 256, 5, 15, '#e6e0d6', S('#8c8576', 2)),
    D(4, E(362, 258, 5, 14, '#e6e0d6', S('#8c8576', 2)), '', [362, 258, 22], 'O coelho tem duas orelhas na Imagem A e só uma orelha na Imagem B.'),
    D(5, G(E(-8, -4, 9, 7, '#f4a300') + E(8, -4, 9, 7, '#f4a300') + E(-6, 6, 6, 5, '#f48fb1') + E(6, 6, 6, 5, '#f48fb1') + R(-1.5, -8, 3, 18, '#333'), 'transform="translate(198 150)"'), '', [198, 150, 22], 'A borboleta no ar (à esquerda do tronco do meio) aparece na Imagem A e não existe na Imagem B.'),
    L(470, 298, 470, 324, '#2e7d32', 4),
    D(6, G([0, 60, 120, 180, 240, 300].map(a => petal(a, 470, 296)).join('') + C(470, 296, 5, '#ffd54a')), G([0, 120, 240].map(a => petal(a, 470, 296)).join('') + C(470, 296, 5, '#ffd54a')), [470, 296, 20], 'A flor (canto inferior direito) tem 6 pétalas na Imagem A e só 3 na Imagem B.'),
    dots([[40, 300], [60, 310], [250, 312], [280, 305], [500, 250]], 2.5, '#ffeb3b')
  ].join('')
},
{
  chip: 'História', theme: 'História: Egito Antigo', title: 'Egito Antigo',
  alt: 'Paisagem do Egito Antigo com pirâmides, esfinge, obelisco, palmeiras, pássaros e sol',
  draw: D => [
    R(0, 0, 520, 330, '#ffe7b0'),
    D(1, G(C(430, 62, 36, '#ff8f1f') + C(430, 62, 25, '#ffb347')), G(C(430, 62, 22, '#ff8f1f') + C(430, 62, 14, '#ffb347')), [430, 62, 44], 'O sol é grande na Imagem A e pequeno na Imagem B.'),
    P('M0 250Q110 214 230 252T520 232V330H0Z', '#f2c670'), P('M0 292Q140 262 280 292T520 280V330H0Z', '#e8b45a'),
    D(2, G(P('M20 252L68 176L116 252Z', '#d9a441') + P('M68 176L116 252L88 252Z', '#c48b2b')), '', [68, 218, 46], 'A pirâmide pequena à esquerda aparece na Imagem A e não existe na Imagem B.'),
    P('M120 247L225 92L335 247Z', '#d9a441'), P('M225 92L335 247L255 247Z', '#c48b2b'),
    L(150, 205, 300, 205, '#b8862f', 2), L(170, 170, 285, 170, '#b8862f', 2), L(190, 135, 262, 135, '#b8862f', 2),
    D(7, R(215, 224, 22, 23, '#5b3d12'), '', [226, 234, 24], 'A entrada da pirâmide grande (porta escura na base) aparece na Imagem A e não existe na Imagem B.'),
    P('M342 252L346 152L356 152L360 252Z', '#c9a15a'), L(351, 175, 351, 235, '#8a6a2a', 2),
    D(5, P('M346 152L351 134L356 152Z', '#f5c518', S('#b8860b', 1.5)), '', [351, 142, 18], 'O obelisco tem uma ponta dourada na Imagem A e a ponta não aparece na Imagem B.'),
    E(410, 236, 58, 22, '#d9a441', S('#a8741a', 2)), R(448, 238, 40, 10, '#d9a441', S('#a8741a', 2)), C(462, 208, 18, '#d9a441', S('#a8741a', 2)),
    D(3, P('M444 208q18-26 36 0v30h-8v-22h-20v22h-8Z', '#2f6fb3', S('#1c4a82', 2)), '', [462, 218, 28], 'A esfinge usa um adorno de cabeça listrado (azul) na Imagem A e está sem adorno na Imagem B.'),
    C(456, 210, 2, '#222'), C(468, 210, 2, '#222'), L(462, 214, 462, 220, '#a8741a', 2),
    palm(168, 276),
    D(4, palm(292, 292), '', [290, 252, 44], 'A segunda palmeira (entre a pirâmide grande e o obelisco) aparece na Imagem A e não existe na Imagem B.'),
    D(6, bird(150, 60) + bird(185, 48) + bird(222, 66), bird(150, 60) + bird(185, 48), [215, 62, 28], 'Há 3 pássaros voando no céu na Imagem A e apenas 2 na Imagem B.')
  ].join('')
},
{
  chip: 'Matemática', theme: 'Matemática: formas geométricas e sólidos', title: 'Formas geométricas e sólidos',
  alt: 'Figuras e sólidos geométricos: triângulo, círculo, hexágono, cilindro, cubo, pirâmide, ângulo e sequência de formas',
  draw: D => {
    const gridLines = [...Array(14).keys()].map(i => L(i * 40, 0, i * 40, 330, '#dbe3f5', 1)).join('') + [...Array(9).keys()].map(i => L(0, i * 40, 520, i * 40, '#dbe3f5', 1)).join('');
    const sq = x => R(x - 13, 267, 26, 26, '#fca5a5', S('#b91c1c', 3));
    const tri = x => P(`M${x - 14} 293L${x} 267L${x + 14} 293Z`, '#fde68a', S('#a16207', 3));
    const circ = x => C(x, 280, 13, '#93c5fd', S('#1d4ed8', 3));
    const hexPts = '377,85 356,121.4 314,121.4 293,85 314,48.6 356,48.6';
    return [
      R(0, 0, 520, 330, '#f4f7ff'), gridLines,
      P('M40 170L40 56L150 170Z', '#ffd6a5', S('#c97a1e', 3)),
      D(1, R(40, 154, 16, 16, NOFILL, S('#c97a1e', 3)), '', [48, 162, 20], 'O triângulo tem a marca de ângulo reto (quadradinho no canto) na Imagem A e a marca não aparece na Imagem B.'),
      T(95, 192, 'Triângulo', '#7a4a0f', 12),
      D(3, C(225, 85, 40, '#a8dadc', S('#2a7f8e', 3)), C(225, 85, 26, '#a8dadc', S('#2a7f8e', 3)), [225, 85, 46], 'O círculo é grande na Imagem A e menor na Imagem B.'),
      T(225, 150, 'Círculo', '#1d5560', 12),
      poly(hexPts, '#d8c7f5', S('#6d28d9', 3)),
      D(2, dots([[377, 85], [356, 121.4], [314, 121.4], [293, 85], [314, 48.6], [356, 48.6]], 5, '#6d28d9'), dots([[356, 121.4], [314, 121.4], [293, 85], [314, 48.6], [356, 48.6]], 5, '#6d28d9'), [377, 85, 16], 'O hexágono tem 6 pontos nos vértices na Imagem A e só 5 na Imagem B (falta o ponto da direita).'),
      T(335, 150, 'Hexágono', '#4c1d95', 12),
      D(4, G(R(420, 48, 60, 80, '#c7d2fe', S('#4f46e5', 3)) + E(450, 128, 30, 10, '#c7d2fe', S('#4f46e5', 3)) + E(450, 48, 30, 10, '#a5b4fc', S('#4f46e5', 3))), G(R(420, 48, 60, 48, '#c7d2fe', S('#4f46e5', 3)) + E(450, 96, 30, 10, '#c7d2fe', S('#4f46e5', 3)) + E(450, 48, 30, 10, '#a5b4fc', S('#4f46e5', 3))), [450, 90, 52], 'O cilindro é alto na Imagem A e mais baixo (curto) na Imagem B.'),
      T(450, 162, 'Cilindro', '#312e81', 12),
      P('M100 210L140 228L100 246L60 228Z', '#ffe28a', S('#92400e', 2)), P('M60 228L100 246L100 292L60 274Z', '#f4b860', S('#92400e', 2)), P('M100 246L140 228L140 274L100 292Z', '#e0963c', S('#92400e', 2)),
      T(100, 314, 'Cubo', '#7c2d12', 12),
      P('M230 190L185 270L260 270Z', '#b8e0d2', S('#0f766e', 2)), P('M230 190L260 270L295 252Z', '#8fc9b5', S('#0f766e', 2)),
      D(5, G(L(230, 190, 230, 262, '#444', 2, 'stroke-dasharray="5 4"') + T(240, 232, 'h', '#444', 13)), '', [232, 228, 30], 'A pirâmide tem uma linha pontilhada de altura com a letra h na Imagem A e a linha não aparece na Imagem B.'),
      T(240, 292, 'Pirâmide', '#134e4a', 12),
      L(345, 232, 445, 232, '#444', 3),
      D(7, G(L(345, 232, 400, 137, '#444', 3) + P('M373 232A28 28 0 0 0 359 207.8', NOFILL, S('#dc2626', 3)) + T(392, 224, '60°', '#991b1b', 13)), G(L(345, 232, 345, 137, '#444', 3) + P('M373 232A28 28 0 0 0 345 204', NOFILL, S('#dc2626', 3)) + T(375, 214, '90°', '#991b1b', 13)), [365, 190, 50], 'O ângulo mede 60° (segunda semirreta inclinada) na Imagem A e 90° (semirreta vertical) na Imagem B.'),
      tri(330), sq(370), circ(410), tri(450),
      D(6, sq(490), circ(490), [490, 280, 22], 'Na sequência de formas, a última figura é um quadrado na Imagem A e um círculo na Imagem B.'),
      T(420, 318, 'Sequência de formas', '#334155', 11)
    ].join('');
  }
},
{
  chip: 'Arte', theme: 'Arte: ateliê de pintura', title: 'Ateliê de pintura',
  alt: 'Ateliê de pintura com cavalete, tela, paleta, pincéis, tintas, quadro na parede e luminária',
  draw: D => [
    R(0, 0, 520, 330, '#f6ead7'), R(0, 296, 520, 34, '#d8b68a'),
    R(34, 28, 92, 72, '#8b5a2b'), R(42, 36, 76, 56, '#fff'),
    D(4, G(P('M42 92L66 62L84 80L98 66L118 92Z', '#6aa84f') + C(100, 50, 7, '#ffd34e')), '', [80, 64, 48], 'O quadro pendurado na parede tem uma paisagem (montanhas e sol) na Imagem A e está em branco na Imagem B.'),
    R(20, 150, 112, 8, '#a9743f'),
    D(5, tube(30, '#e63946') + tube(48, '#2a9d8f') + tube(66, '#f4a300') + tube(84, '#6a4c93'), tube(30, '#e63946') + tube(48, '#2a9d8f') + tube(66, '#f4a300'), [84, 132, 24], 'Há 4 bisnagas de tinta na prateleira na Imagem A e apenas 3 na Imagem B.'),
    L(470, 0, 470, 40, '#555', 3), P('M440 72Q470 36 500 72Z', '#f4a300'), C(470, 74, 7, '#fff3b0'),
    D(7, P('M458 80L482 80L520 200L420 200Z', '#fff3b0', 'fill-opacity=".55"'), '', [466, 138, 48], 'A luminária (no alto, à direita) projeta um cone de luz na Imagem A e a luz não aparece na Imagem B.'),
    L(190, 196, 150, 300, '#7a4a1f', 7), L(320, 196, 360, 300, '#7a4a1f', 7), L(255, 196, 255, 296, '#7a4a1f', 7),
    R(170, 56, 170, 134, '#fff', S('#7a4a1f', 6)), R(177, 63, 156, 120, '#bfe6ff'), P('M177 183Q215 128 255 158T333 148V183Z', '#78c47c'),
    D(1, C(300, 95, 16, '#ffd34e'), '', [300, 95, 24], 'A pintura no cavalete tem um sol amarelo na Imagem A e o sol não aparece na Imagem B.'),
    R(160, 190, 190, 10, '#a9743f'),
    D(6, G(E(255, 50, 26, 9, '#c0392b') + R(252, 38, 6, 8, '#c0392b')), '', [255, 46, 32], 'Há uma boina vermelha sobre o cavalete na Imagem A e ela não aparece na Imagem B.'),
    E(80, 262, 28, 8, '#a9743f'), L(62, 266, 56, 300, '#7a4a1f', 5), L(98, 266, 104, 300, '#7a4a1f', 5),
    R(380, 254, 130, 10, '#a9743f'), R(390, 264, 8, 32, '#7a4a1f'), R(492, 264, 8, 32, '#7a4a1f'),
    E(425, 248, 38, 9, '#e0b27a', S('#9a6b34', 2)),
    D(2, C(400, 247, 4.5, '#e63946') + C(414, 244, 4.5, '#f4a300') + C(430, 244, 4.5, '#2a9d8f') + C(444, 246, 4.5, '#3b82f6') + C(452, 250, 4, '#9b5de5'), C(400, 247, 4.5, '#e63946') + C(414, 244, 4.5, '#f4a300') + C(430, 244, 4.5, '#2a9d8f'), [440, 247, 22], 'A paleta tem 5 manchas de tinta na Imagem A e apenas 3 na Imagem B.'),
    R(470, 222, 30, 34, '#9ecae1', S('#4a90b8', 2)),
    L(478, 222, 470, 176, '#7a4a1f', 4), L(486, 222, 486, 170, '#7a4a1f', 4), C(470, 174, 5, '#e63946'), C(486, 168, 5, '#2a9d8f'),
    D(3, G(L(494, 222, 502, 178, '#7a4a1f', 4) + C(503, 176, 5, '#f4a300')), '', [498, 198, 28], 'O pote tem 3 pincéis na Imagem A e apenas 2 na Imagem B.')
  ].join('')
},
{
  chip: 'Educação Física', theme: 'Educação Física: quadra poliesportiva', title: 'Quadra poliesportiva',
  alt: 'Quadra poliesportiva vista de cima com marcações, bola, jogadores, traves, cones e placar',
  draw: D => [
    R(0, 0, 520, 330, '#b98050'), R(30, 48, 460, 236, '#e0a35f'),
    R(30, 48, 460, 236, NOFILL, S('#fff', 4)), L(260, 48, 260, 284, '#fff', 4),
    D(1, C(260, 166, 42, NOFILL, S('#fff', 4)), C(260, 166, 24, NOFILL, S('#fff', 4)), [260, 166, 50], 'O círculo central da quadra é grande na Imagem A e menor na Imagem B.'),
    R(30, 116, 64, 100, NOFILL, S('#fff', 4)), R(426, 116, 64, 100, NOFILL, S('#fff', 4)),
    P('M94 134A36 36 0 0 1 94 198', NOFILL, S('#fff', 4)),
    D(7, P('M426 134A36 36 0 0 0 426 198', NOFILL, S('#fff', 4)), '', [398, 166, 40], 'A linha curva da área do lado direito aparece na Imagem A e não existe na Imagem B.'),
    R(12, 142, 18, 48, '#f5f5f5', S('#333', 2)),
    D(4, netLines(12), '', [24, 166, 24], 'A trave da esquerda tem rede (linhas cruzadas) na Imagem A e está sem rede na Imagem B.'),
    R(490, 142, 18, 48, '#f5f5f5', S('#333', 2)), netLines(490),
    R(205, 8, 110, 30, '#222', S('#888', 2)),
    D(3, T(260, 31, '3 x 2', '#ffd54a', 18), T(260, 31, '3 x 5', '#ffd54a', 18), [260, 22, 38], 'O placar marca 3 x 2 na Imagem A e 3 x 5 na Imagem B.'),
    C(150, 100, 13, '#e63946', S('#fff', 2)), T(150, 105, '7', '#fff', 12),
    C(360, 112, 13, '#3b82f6', S('#fff', 2)), T(360, 117, '10', '#fff', 12),
    C(400, 232, 13, '#3b82f6', S('#fff', 2)), T(400, 237, '9', '#fff', 12),
    D(5, G(C(200, 240, 13, '#e63946', S('#fff', 2)) + T(200, 245, '4', '#fff', 12)), '', [200, 240, 22], 'Há 3 jogadores vermelhos em quadra na Imagem A (inclui o número 4) e só 2 na Imagem B.'),
    D(2, ball(205, 196), ball(320, 238), [320, 238, 20], 'A bola está no lado esquerdo da quadra (perto do centro) na Imagem A e na parte inferior direita na Imagem B.'),
    D(6, [50, 76, 102, 128].map(cone).join(''), [50, 76].map(cone).join(''), [90, 303, 52], 'Há 4 cones laranja fora da quadra (embaixo, à esquerda) na Imagem A e apenas 2 na Imagem B.')
  ].join('')
},
{
  chip: 'Trânsito', theme: 'Cidadania: trânsito e cidade segura', title: 'Cidade segura',
  alt: 'Rua com semáforo, faixa de pedestres, placa de pare, carro, ônibus, prédios e sol',
  draw: D => [
    R(0, 0, 520, 330, '#cdeaff'),
    D(7, C(60, 48, 26, '#ffd23f'), C(60, 48, 15, '#ffd23f'), [60, 48, 34], 'O sol é grande na Imagem A e pequeno na Imagem B.'),
    cloud(210, 50, .8),
    R(10, 110, 70, 104, '#9aa5b8'), R(88, 76, 64, 138, '#b8a99a'), R(300, 96, 86, 118, '#a3b1c6'), R(396, 134, 110, 80, '#c2b4a0'),
    [[22, 124], [46, 124], [22, 156], [46, 156], [100, 92], [124, 92], [100, 128], [124, 128], [100, 164], [124, 164], [408, 148], [440, 148], [472, 148], [408, 180], [440, 180], [472, 180]].map(([x, y]) => winB(x, y)).join(''),
    D(6, [[312, 112], [338, 112], [364, 112], [312, 150], [338, 150], [364, 150]].map(([x, y]) => winB(x, y)).join(''), [[312, 112], [338, 112], [364, 112], [312, 150]].map(([x, y]) => winB(x, y)).join(''), [351, 161, 30], 'O prédio do meio tem 6 janelas na Imagem A e apenas 4 na Imagem B.'),
    R(0, 214, 520, 20, '#d9dce1'), R(0, 234, 520, 96, '#5b6472'), L(0, 300, 520, 300, '#fff', 4, 'stroke-dasharray="26 18" stroke-linecap="butt"'),
    D(4, [0, 1, 2, 3, 4, 5].map(i => R(215 + i * 16, 238, 10, 86, '#fff')).join(''), [0, 1, 2, 3].map(i => R(215 + i * 16, 238, 10, 86, '#fff')).join(''), [260, 282, 58], 'A faixa de pedestres tem 6 listras na Imagem A e apenas 4 na Imagem B.'),
    R(166, 112, 8, 104, '#444'), R(152, 60, 36, 88, '#2b2b2b', 'rx="6"'),
    D(1, C(170, 80, 10, '#ef4444') + C(170, 104, 10, '#5a4a1a') + C(170, 128, 10, '#1d3b25'), C(170, 80, 10, '#4a1d1d') + C(170, 104, 10, '#5a4a1a') + C(170, 128, 10, '#22c55e'), [170, 104, 46], 'O semáforo está com a luz vermelha (de cima) acesa na Imagem A e com a luz verde (de baixo) acesa na Imagem B.'),
    R(447, 134, 6, 82, '#888'),
    D(2, G(poly('470.3,120.4 458.4,132.3 441.6,132.3 429.7,120.4 429.7,103.6 441.6,91.7 458.4,91.7 470.3,103.6', '#d62828', S('#fff', 2)) + T(450, 116, 'PARE', '#fff', 10)), '', [450, 112, 30], 'A placa de PARE aparece na Imagem A e não existe na Imagem B.'),
    R(40, 262, 90, 30, '#e63946', 'rx="6"'), P('M58 262L72 242L106 242L118 262Z', '#e63946'), P('M64 260L76 247L90 247L90 260Z', '#cfe8ff'), P('M94 260L94 247L104 247L112 260Z', '#cfe8ff'),
    C(108, 296, 11, '#222') + C(108, 296, 5, '#aaa'),
    D(3, C(62, 296, 11, '#222') + C(62, 296, 5, '#aaa'), '', [62, 296, 22], 'O carro tem as duas rodas visíveis na Imagem A e só a roda da frente na Imagem B.'),
    R(340, 258, 120, 42, '#f4b400', S('#9a7000', 2)), [350, 376, 402, 428].map(x => R(x, 266, 22, 16, '#cfe8ff')).join(''), C(368, 302, 10, '#222'), C(432, 302, 10, '#222'),
    D(5, G(C(256, 244, 7, '#f2c29b') + R(250, 252, 12, 22, '#3b82f6') + L(253, 274, 251, 288, '#333', 3) + L(259, 274, 261, 288, '#333', 3)), '', [256, 262, 28], 'Há uma pessoa atravessando na faixa de pedestres na Imagem A e ela não aparece na Imagem B.')
  ].join('')
},
{
  chip: 'Língua Portuguesa', theme: 'Língua Portuguesa: biblioteca e leitura', title: 'Estante literária',
  alt: 'Estante de biblioteca com livros, relógio, globo, luminária, livro aberto e pilha de livros',
  draw: D => [
    R(0, 0, 520, 330, '#f2e6d3'), R(48, 18, 424, 296, '#7a4a1f'), R(62, 32, 396, 268, '#c68c53'),
    R(62, 118, 396, 10, '#6b3f17'), R(62, 208, 396, 10, '#6b3f17'),
    R(78, 106, 34, 12, '#444'), L(95, 106, 95, 70, '#444', 4), P('M72 74L118 74L108 48L82 48Z', '#f4a300'),
    D(3, P('M82 78L108 78L134 118L56 118Z', '#fff3b0', 'fill-opacity=".6"'), '', [95, 100, 38], 'A luminária (lado esquerdo, em cima) está acesa, com luz amarela, na Imagem A e sem luz na Imagem B.'),
    books(150, 118, [[22, 60, '#3b82f6'], [18, 74, '#e63946'], [24, 54, '#2a9d8f'], [20, 68, '#f4a300'], [18, 78, '#9b5de5'], [22, 58, '#e76f51'], [20, 70, '#264653'], [24, 62, '#c0392b']]),
    R(406, 100, 40, 18, '#6b3f17'), C(426, 72, 30, '#fff', S('#6b3f17', 5)), [[426, 46, 426, 52], [452, 72, 446, 72], [426, 98, 426, 92], [400, 72, 406, 72]].map(([a, b, c, d]) => L(a, b, c, d, '#6b3f17', 3)).join(''),
    D(1, G(L(426, 72, 442, 72, '#222', 4) + L(426, 72, 426, 50, '#222', 3)), G(L(426, 72, 410, 72, '#222', 4) + L(426, 72, 426, 94, '#222', 3)), [426, 72, 36], 'Os ponteiros do relógio marcam 3 horas (um para cima e outro para a direita) na Imagem A e estão em outra posição (para baixo e para a esquerda) na Imagem B.'),
    R(96, 198, 40, 10, '#444'), L(116, 198, 116, 190, '#444', 4), C(116, 166, 32, '#4cc9f0', S('#1d5b8f', 3)),
    P('M96 156q10-12 22-4q8 10-4 18q-10 6-18-2Z', '#6bbf59'), P('M122 176q14-6 20 6q-8 10-20 4Z', '#6bbf59'),
    D(2, E(116, 166, 38, 12, NOFILL, S('#c0392b', 3) + ' transform="rotate(-23 116 166)"'), '', [116, 166, 46], 'O globo tem um aro vermelho inclinado ao redor na Imagem A e aparece sem o aro na Imagem B.'),
    books(168, 208, [[22, 64, '#e76f51'], [26, 52, '#3b82f6'], [20, 70, '#9b5de5'], [24, 58, '#2a9d8f'], [22, 66, '#f4a300'], [26, 50, '#e63946'], [20, 62, '#264653'], [24, 72, '#c0392b']]),
    R(404, 196, 56, 12, '#e63946', S('#3b2a1a', 1.5)), R(408, 184, 50, 12, '#2a9d8f', S('#3b2a1a', 1.5)),
    D(5, R(402, 172, 56, 12, '#f4a300', S('#3b2a1a', 1.5)), '', [430, 178, 34], 'A pilha de livros deitados (lado direito, na prateleira do meio) tem 3 livros na Imagem A e só 2 na Imagem B.'),
    D(4, books(74, 298, [[24, 70, '#2a9d8f'], [20, 84, '#e63946'], [26, 64, '#f4a300'], [22, 78, '#3b82f6'], [24, 88, '#9b5de5'], [20, 70, '#e76f51'], [26, 80, '#264653'], [22, 66, '#c0392b']]), books(74, 298, [[24, 70, '#2a9d8f'], [20, 84, '#e63946'], [26, 64, '#f4a300'], [22, 78, '#3b82f6'], [24, 88, '#9b5de5'], [20, 70, '#e76f51'], [26, 80, '#264653'], [22, 66, '#c0392b']], 4), [186, 254, 34], 'A fileira de baixo tem 8 livros na Imagem A e só 7 na Imagem B (falta o livro alto, de capa roxa).'),
    D(7, G(R(310, 238, 22, 60, '#2a9d8f', S('#3b2a1a', 1.5)) + R(313, 246, 16, 3, '#f8f1d8') + R(313, 254, 16, 2, '#f8f1d8'), 'transform="rotate(18 310 298)"'), G(R(310, 238, 22, 60, '#2a9d8f', S('#3b2a1a', 1.5)) + R(313, 246, 16, 3, '#f8f1d8') + R(313, 254, 16, 2, '#f8f1d8')), [324, 266, 40], 'O livro verde da fileira de baixo está inclinado, apoiado de lado, na Imagem A e em pé, reto, na Imagem B.'),
    P('M360 298L405 290L405 266L360 274Z', '#fffaf0', S('#6b3f17', 2)), P('M405 290L450 298L450 274L405 266Z', '#fffaf0', S('#6b3f17', 2)),
    D(6, R(436, 286, 5, 24, '#e63946'), '', [438, 296, 22], 'O livro aberto (canto inferior direito) tem uma fita marcadora vermelha na Imagem A e não tem fita na Imagem B.')
  ].join('')
}
];

/* ---------- Montagem do SVG (variante A ou B) e registro das 7 diferenças ---------- */
function collect(sc, variant) {
  const found = [], B = variant === 'B';
  const D = (n, a, b, mark, text) => { found[n - 1] = { mark, text }; return B ? b : a; };
  return { body: sc.draw(D), found };
}
function svgFor(sc, variant, withMarks) {
  const { body, found } = collect(sc, variant);
  const id = 'sev' + variant + '-' + SCENES.indexOf(sc);
  const marks = withMarks ? found.map((f, i) => {
    const [x, y, r] = f.mark, bx = Math.max(13, Math.min(507, x + r * .72)), by = Math.max(13, Math.min(317, y - r * .72));
    return `<g><circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#d00000" stroke-width="4" stroke-dasharray="7 4"/><circle cx="${bx.toFixed(1)}" cy="${by.toFixed(1)}" r="12" fill="#d00000" stroke="#fff" stroke-width="2"/><text x="${bx.toFixed(1)}" y="${(by + 5).toFixed(1)}" fill="#fff" font-size="15" font-family="Arial,Helvetica,sans-serif" font-weight="700" text-anchor="middle">${i + 1}</text></g>`;
  }).join('') : '';
  const label = variant === 'A' ? 'Imagem A' : 'Imagem B';
  const desc = `${sc.alt}. Esta é a ${label}; ela tem sete diferenças em relação à outra imagem.`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 520 330" role="img" aria-labelledby="${id}-t ${id}-d"><title id="${id}-t">${label}: ${sc.title}</title><desc id="${id}-d">${desc}</desc>${body}${marks}</svg>`;
}
const diffsOf = sc => collect(sc, 'A').found.map(f => f.text);

/* ---------- Interface ---------- */
let current = 0, keyVisible = false;

function syncChips() {
  document.querySelectorAll('#exampleBank [data-model]').forEach((b, i) => b.setAttribute('aria-pressed', String(i === current)));
}
function render(i, how) {
  current = i;
  const sc = SCENES[i];
  $('#pictureA').innerHTML = svgFor(sc, 'A', false);
  $('#pictureB').innerHTML = svgFor(sc, 'B', keyVisible);
  $('#theme').value = sc.theme;
  $('#sevenSceneTitle').textContent = sc.title;
  $('#keyList').innerHTML = diffsOf(sc).map(t => `<li>${t.replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]))}</li>`).join('');
  syncChips();
  const text = `${how || 'Modelo carregado'}: ${sc.title}. Tema e gabarito preenchidos. Compare as imagens A e B e encontre as sete diferenças.`;
  if (how === 'Modelo inicial') $('#msg').textContent = text; else msg(text);
}
function setKey(show) {
  keyVisible = show;
  $('#answerKey').hidden = !show;
  const b = $('#showSeven');
  b.setAttribute('aria-pressed', String(show));
  b.textContent = show ? 'Ocultar gabarito' : 'Mostrar gabarito';
  $('#pictureB').innerHTML = svgFor(SCENES[current], 'B', show);
  msg(show ? 'Gabarito exibido para o professor. A Imagem B mostra as sete diferenças marcadas e numeradas.' : 'Gabarito ocultado.');
}

renderModels($('#exampleBank'), SCENES.map((s, i) => [s.chip, i]), (i, label) => render(i, `Modelo de ${label}`));
$('#newSeven').onclick = () => { let n; do { n = Math.random() * SCENES.length | 0; } while (n === current); render(n, 'Novo modelo sorteado'); };
$('#showSeven').onclick = () => setKey(!keyVisible);

$('#sevenPdf').onclick = async () => {
  msg('Gerando o PDF. O download começará em instantes.');
  const sc = SCENES[current], { jsPDF } = window.jspdf, d = new jsPDF({ unit: 'mm', format: 'a4' });
  const school = $('#school').value, teacher = $('#teacher').value, theme = $('#theme').value;
  header(d, 'Jogo dos 7 erros', { school, teacher, theme });
  const svgToData = svg => new Promise((resolve, reject) => { const img = new Image(); img.onload = () => { const c = document.createElement('canvas'); c.width = 1040; c.height = 660; c.getContext('2d').drawImage(img, 0, 0, 1040, 660); resolve(c.toDataURL('image/png')); }; img.onerror = reject; img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg); });
  const svgs = [svgFor(sc, 'A', false), svgFor(sc, 'B', false)], imgs = await Promise.all(svgs.map(svgToData));
  d.setFont('helvetica', 'bold').setFontSize(11).text('ENCONTRE AS SETE DIFERENÇAS', 105, 55, { align: 'center' });
  d.addImage(imgs[0], 'PNG', 14, 65, 88, 56); d.addImage(imgs[1], 'PNG', 108, 65, 88, 56);
  d.setFont('helvetica', 'normal').setFontSize(9).text('Registre as sete diferenças encontradas:', 14, 135);
  let y = 145; for (let i = 1; i <= 7; i++) { d.text(i + '.', 15, y); d.setDrawColor(150); d.line(23, y + 1, 195, y + 1); y += 17; }
  if ($('#answers').value.trim()) { d.addPage(); header(d, 'Registro do estudante', { school, teacher, theme }); d.setFontSize(10).text(d.splitTextToSize($('#answers').value, 180), 15, 60); }
  if ($('#includeKey').checked) {
    d.addPage(); header(d, 'Gabarito do professor', { school, teacher, theme });
    const keyImg = await svgToData(svgFor(sc, 'B', true));
    d.setFont('helvetica', 'bold').setFontSize(11).text('IMAGEM B COM AS SETE DIFERENÇAS NUMERADAS', 105, 55, { align: 'center' });
    d.addImage(keyImg, 'PNG', 14, 62, 182, 115.5);
    let ky = 188; d.setFont('helvetica', 'normal').setFontSize(10);
    diffsOf(sc).forEach((t, i) => { const lines = d.splitTextToSize((i + 1) + '. ' + t, 182); d.text(lines, 14, ky); ky += lines.length * 5 + 2; });
  }
  d.save('jogo-dos-7-erros.pdf');window.askFeedback&&window.askFeedback();
  msg('PDF gerado. Verifique a pasta de downloads.');
};

try { const cp = JSON.parse(localStorage.getItem('cp') || '{}') || {}; $('#school').value = cp.school || ''; $('#teacher').value = cp.teacher || ''; } catch (e) {}
['school', 'teacher'].forEach(k => $('#' + k).addEventListener('input', () => { try { const cp = JSON.parse(localStorage.getItem('cp') || '{}') || {}; cp[k] = $('#' + k).value; delete cp.w; localStorage.setItem('cp', JSON.stringify(cp)); } catch (e) {} }));
render(0, 'Modelo inicial');
})();
