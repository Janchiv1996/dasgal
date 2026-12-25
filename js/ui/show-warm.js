// Long video 1, the hand warmer: scenes 1 to 5. How parts work: js/ui/show.js
import { C, p, t, l, box, path, arrow, cross, ball, sub, packet, waves } from './show.js';

const snow = () => { let s = ''; for (let i = 0; i < 46; i++) s += `<circle cx="${(i * 211) % 990 + 5}" cy="${(i * 137) % 540 + 8}" r="${2 + (i * 7) % 4}" fill="#fff" opacity="${0.45 + (i % 5) * 0.12}"/>`; return s; };
const meter = (x, y) => { const v = d => y + (20 - d) * 5.2; let s = box(x - 17, y - 16, 34, 356, { r: 17, f: '#fff', c: C.ink }); for (let d = 20; d >= -40; d -= 10) s += l(x + 17, v(d), x + 32, v(d), { w: 3, c: '#fff' }) + t(x + 40, v(d) + 7, String(d).replace('-', '−'), { a: 'start', z: 20, f: '#fff' }); return s + `<rect x="${x - 7}" y="${v(-30)}" width="14" height="${y + 344 - v(-30)}" rx="7" fill="#1E7BFF"/><circle cx="${x}" cy="${y + 352}" r="27" fill="#1E7BFF" stroke="${C.ink}" stroke-width="3"/>`; };

// the 3D picture and its parts, cut out by the same camera
const at = (X, Y) => [(X - 239) * 0.92 + 150, (Y - 127) * 0.92 + 50];
const img = k => `<image href="assets/show/open${k ? '-' + k : ''}.webp" x="150" y="50" width="704.7" height="503.2"/>`;
const call = (k, name, tx, ty, X, Y, a = 'start') => { const [x, y] = at(X, Y), w = name.length * 12.2; const ex = a === 'middle' ? tx : tx > x ? tx - 8 : tx + w + 6; return p(k, img(k) + path(a === 'middle' ? `M${tx} ${ty - 24}L${x} ${y}` : `M${ex} ${ty - 6}L${x} ${y}`, { w: 2.5, c: C.ink }) + `<circle cx="${x}" cy="${y}" r="5" fill="${C.ink}"/>` + t(tx, ty, name, { a, z: 22 })); };

// a grain, its surface, its atoms: three circles, each a part of the one before
const zoom = (x, r, inner, id) => `<clipPath id="z-${id}"><circle cx="${x}" cy="262" r="${r}"/></clipPath><circle cx="${x}" cy="262" r="${r}" fill="#EAF3FF"/><g clip-path="url(#z-${id})">${inner}</g><circle cx="${x}" cy="262" r="${r}" fill="none" stroke="${C.ink}" stroke-width="4"/>`;
const rows = f => { let s = ''; for (let j = 0; j < 4; j++) for (let i = -6; i < 7; i++) s += f(806 + i * 36 + (j % 2) * 18, 316 + j * 31, i, j); return s; };
const o2 = (x, y, a = 0) => { const d = 11.5, c = Math.cos(a) * d, s = Math.sin(a) * d; return ball(x - c, y - s, 15, 'O') + ball(x + c, y + s, 15, 'O'); };

const pair = (x, y, a, b, gap, r = 27) => ball(x - gap, y, r, a, true) + ball(x + gap, y, r, b, true);
const ox = (x, y, r = 25) => ball(x - 44, y, r, 'O', true) + ball(x, y - 6, r, 'O', true) + ball(x + 44, y, r, 'O', true) + ball(x - 23, y - 36, r, 'Fe', true) + ball(x + 23, y - 36, r, 'Fe', true);

export default {
  w1: () => box(4, 4, 992, 554, { f: 'url(#g-sky)', c: C.ink, r: 28 }) + snow() + p('cold', meter(96, 70) + t(96, 512, 'Гадаа', { f: '#fff', z: 24 }))
    + path('M268 556V250Q268 196 330 184L420 166H560L650 184Q712 196 712 250V556Z', { f: '#FF9A3D' }) + path('M490 170V556', { w: 4 }) + box(520, 372, 158, 150, { f: '#FFB66B', c: C.ink, r: 16 })
    + p('bag', packet(599, 352, 132, 84) + path('M520 388H678V506Q678 522 662 522H536Q520 522 520 506Z', { f: '#FFB66B' }) + path('M520 398H678', { w: 3, d: '9 8' })) + p('heat', waves(599, 292, 1.1) + t(430, 268, 'Дулаан', { f: '#fff', z: 28 }))
    + p('battery', box(782, 96, 150, 76, { r: 12, f: '#2ED158', c: C.ink }) + box(932, 118, 14, 32, { r: 5, f: C.ink, c: C.ink }) + t(857, 146, '+  −', { z: 34 }) + t(857, 212, 'Батарей', { f: '#fff' }) + cross(857, 134, 52), true)
    + p('fire', path('M857 428C790 428 780 366 820 332C824 352 836 354 842 346C836 312 852 288 876 270C872 304 926 330 926 376C926 408 898 428 857 428Z', { f: '#FF7A1A' }) + path('M857 426C828 426 826 394 850 376C856 392 884 392 882 408C880 420 870 426 857 426Z', { f: '#FFD23F', w: 0 }) + t(857, 468, 'Гал', { f: '#fff' }) + cross(857, 354, 52), true),

  w2: () => p('all', img('')) + call('top', 'Нүхтэй уут', 8, 150, 268, 266) + call('iron', 'Төмрийн нунтаг', 8, 306, 338, 388) + call('coal', 'Идэвхжүүлсэн нүүрс', 440, 452, 636, 424, 'middle')
    + call('verm', 'Вермикулит', 650, 494, 792, 444, 'middle') + call('water', 'Ус', 886, 244, 985, 382) + call('salt', 'Давс', 886, 402, 942, 484)
    + p('air', [330, 430, 530, 630].map(x => arrow(x, 12, x - 4, 128, C.blue, 7)).join('') + t(728, 48, 'Агаар', { f: C.blue, z: 28 }), true),

  w3: () => p('grain', zoom(150, 132, path('M60 262L82 196L126 168L170 176L214 200L240 250L228 306L186 344L130 348L84 322Z', { f: '#A9B2BE' }) + path('M82 196L132 232L170 176M132 232L128 300L84 322M128 300L186 344M132 232L240 250', { w: 1.5, c: '#5D6878' }), 'a') + t(150, 434, 'Нэг ширхэг нунтаг') + t(150, 462, '0.1 мм орчим', { z: 19, w: 700, f: C.grey }))
    + p('rough', path('M216 206L366 190M216 318L366 336', { w: 2, d: '6 7', c: C.line }) + zoom(454, 128, path('M320 300L346 262L362 284L384 236L404 268L424 250L444 290L468 240L488 262L506 228L530 276L552 254L590 290V410H320Z', { f: '#A9B2BE' }), 'b') + t(454, 434, 'Барзгар гадаргуу'), true)
    + p('fe', path('M524 214L652 186M524 306L652 346', { w: 2, d: '6 7', c: C.line }) + zoom(810, 176, rows((x, y) => ball(x, y, 18, 'Fe')), 'c') + t(810, 476, 'Төмрийн атомууд', { f: '#A04A10' }) + l(738, 494, 881, 494, { w: 5 }) + t(810, 520, '1 нанометр', { z: 18, w: 700, f: C.grey }), true)
    + p('o2', o2(738, 168, 0.5) + o2(812, 136, -0.4) + o2(888, 176, 0.9) + o2(850, 228, 0.1) + o2(766, 232, -0.8) + arrow(812, 160, 812, 196, C.red, 4) + arrow(738, 192, 744, 214, C.red, 4) + t(810, 66, 'Хүчилтөрөгчийн молекул', { f: C.red, z: 20 }), true)
    + p('rust', `<g clip-path="url(#z-c)">${rows((x, y, i, j) => (j < 2 ? ball(x, y - 2, 18, 'Fe') + ball(x + 18, y - 14, 13, 'O') : ''))}</g>` + path('M640 288H668M668 288V346M668 346H640', { c: C.red, w: 4 }) + path('M664 322L604 470', { c: C.red, w: 2.5 }) + t(560, 500, 'Зэв', { f: C.red, z: 30 }) + t(560, 528, 'төмрийн оксид', { f: C.red, z: 20 }), true),

  w4: () => p('old', pair(120, 76, 'Fe', 'Fe', 34) + path('M108 40L132 112', { c: '#FF2D3F', w: 7 }) + pair(290, 76, 'O', 'O', 34) + path('M278 40L302 112', { c: '#FF2D3F', w: 7 }) + t(205, 150, 'Хуучин холбоо тасарна')) + arrow(420, 78, 540, 78)
    + p('new', pair(690, 76, 'Fe', 'O', 25) + pair(850, 76, 'Fe', 'O', 25) + t(770, 150, 'Шинэ холбоо үүснэ'))
    + l(60, 520, 940, 520, { c: C.line }) + p('in', box(180, 362, 150, 158, { r: 10, f: '#5B9BF0', c: C.ink }) + arrow(255, 500, 255, 384, '#fff', 9) + t(255, 344, 'Шингэсэн', { f: C.blue }) + t(255, 548, 'холбоо тасрахад', { z: 18, w: 700 }), true)
    + p('out', box(470, 280, 150, 240, { r: 10, f: '#FF6B4A', c: C.ink }) + arrow(545, 300, 545, 492, '#fff', 9) + t(545, 262, 'Ялгарсан', { f: C.red }) + t(545, 548, 'холбоо үүсэхэд', { z: 18, w: 700 }), true)
    + p('more', l(330, 362, 700, 362, { d: '8 8', c: C.grey }) + l(620, 280, 700, 280, { d: '8 8', c: C.grey }) + path('M690 284V358', { c: C.heat, w: 8 }), true) + p('heat', box(716, 288, 190, 66, { r: 14, f: C.sun, c: C.heat }) + t(811, 331, 'Дулаан', { f: C.heat, z: 28 }) + waves(811, 276, 0.8), true)
    + p('exo', t(811, 412, 'Экзотермийн урвал', { z: 24 }) + t(811, 444, 'дулаан ялгаруулна', { z: 19, w: 700, f: C.grey }), true),

  w5: () => p('fe4', t(150, 74, '4Fe', { z: 54, f: '#A04A10' })) + t(268, 72, '+', { z: 48 }) + p('o3', t(384, 74, sub('3O_2'), { z: 54, f: C.red })) + arrow(482, 56, 562, 56) + p('ox2', t(740, 74, sub('2Fe_2O_3'), { z: 54 }))
    + p('left', box(28, 116, 440, 400, { f: '#F4F9FF', c: C.line }) + [0, 1, 2, 3].map(i => ball(92 + (i % 2) * 74, 190 + (i >> 1) * 78, 28, 'Fe', true)).join('') + [0, 1, 2].map(i => ball(306, 166 + i * 66, 24, 'O', true) + ball(344, 166 + i * 66, 24, 'O', true)).join('') + t(130, 412, 'Fe: 4', { z: 32, f: '#A04A10' }) + t(326, 412, 'O: 6', { z: 32, f: C.red }) + t(248, 476, 'Урвалын өмнө', { z: 20, w: 700, f: C.grey }))
    + p('right', box(532, 116, 440, 400, { f: '#F2FBF4', c: C.line }) + ox(648, 262) + ox(858, 262) + t(650, 412, 'Fe: 4', { z: 32, f: '#A04A10' }) + t(850, 412, 'O: 6', { z: 32, f: C.red }) + t(752, 476, 'Урвалын дараа', { z: 20, w: 700, f: C.grey }))
    + p('swap', arrow(130, 338, 640, 338, '#A04A10', 6) + arrow(326, 360, 850, 360, C.red, 6), true),
};
