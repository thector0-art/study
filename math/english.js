/* 영어 문제 만들기. 수학(problems.js)과 같은 모양의 문제를 돌려준다.
   유형 이름의 가운데가 e로 시작하면 영어다(예: siwoo.e2.뜻). seed를 1000으로 나눈 나머지가 몇 번째 자료인지(english-data.js의 순서)이고,
   나머지는 보기 순서를 정한다. 이미 낸 유형을 고치거나 지우지 않는다(옛 기록의 문제가 달라진다) */
(root => {
'use strict';
const { READ, WORD, GRAM, CVC, ABC, SENT, WORD3 } = typeof module !== 'undefined' ? require('./english-data.js') : root.EnglishData;
let R = Math.random;
const rng = seed => { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
const shuf = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(R() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pick = (right, wrong, look, more) => { const o = shuf([right, ...wrong]); return { t: 'pick', opts: o, v: o.indexOf(right), look: look || 'text', ...more }; };
const word = (v, keys) => ({ t: 'word', v, keys });
const en = (t, rate) => ({ en: t, rate: rate || .85 }), blank = s => s.replace(/\[.+\]/, '_____'), full = s => s.replace(/[[\]]/g, '');
/* 그림은 기기에 들어 있는 그림 글자를 쓴다. <svg로 시작하면 화면이 그림 보기로 안다 */
const art = (e, w = 120) => `<svg viewBox="0 0 120 120" style="--w:${w}" role="img" aria-label="그림"><text x="60" y="94" font-size="92" style="font-weight:400">${e}</text></svg>`;
const big = t => `<div class="big en">${t}</div>`;
const abc = l => ABC.find(x => x[0] === l), U = s => s.toUpperCase();
/* 소리가 같거나 헷갈려서 함께 보기로 내지 않는 글자 */
const CLASH = { c: 'kqs', k: 'cq', q: 'ck', s: 'cz', z: 's', x: 'sz', g: 'j', j: 'g', i: 'ey', y: 'iu', e: 'i', u: 'yoa', o: 'ua', a: 'uoe', b: 'v', v: 'b', f: 'p', p: 'f', l: 'r', r: 'l' };
const others = (l, n, group) => shuf((group || ABC.map(x => x[0])).filter(x => x !== l && !(CLASH[l] || '').includes(x))).slice(0, n);
/* 보기 글자는 그 글자 둘레에서 먼저 고른다 (배운 글자끼리 견주게) */
const near = (i, n) => { const a = ABC.map(x => x[0]), lo = Math.floor(i / 4) * 4, l = a.slice(0, Math.max(8, lo + 4)).filter(x => x !== a[i]); return shuf(l).slice(0, n); };

const readQ = n => i => { const [t, text, qs] = READ[i], [q, a, w, why] = qs[n]; return { q, read: [t, text], a: pick(a, w, 'text', { lang: 'en' }), s: [why] }; };
const gloss = w => [`<b>${w[0]}</b>: ${w[1]}`, full(w[3])];
const same1 = (a, b) => a[1].split(/[, ]+/).some(x => b[1].split(/[, ]+/).includes(x)) || a[0] === b[4] || b[0] === a[4] || (a[4] && a[4] === b[4]);
const mates = (w, n) => { const l = shuf(WORD.filter(x => x !== w && x[2] === w[2] && !same1(x, w))); return (l.length >= n ? l : shuf(WORD.filter(x => x !== w && !same1(x, w)))).slice(0, n); };
const mates3 = (w, n) => shuf(WORD3.filter(x => x !== w && x[2] === w[2] && !same1(x, w))).slice(0, n);
const tiles = (w, n) => { const have = [...new Set(w)], more = shuf([...'abcdefghilmnoprstu'].filter(c => !have.includes(c))).slice(0, Math.max(0, n - have.length)); return shuf([...have, ...more]); };
/* 글자가 너무 많으면 한 줄에 안 들어가서 열 개까지만 */
const keys3 = w => tiles(w, Math.min(10, new Set(w).size + 3));
const sen = t => `<div class="sen en">${t}</div>`;
/* 시우 문장 규칙에서 이제 내지 않는 어려운 것(몇 번째 자료). 옛 기록에는 그대로 보인다 */
const HARDG = new Set([7, 24, 27, 29, 30, 33, 35, 36, 37, 38]), EASYG = GRAM.map((_, i) => i).filter(i => !HARDG.has(i));
const SYN = WORD.map((w, i) => w[4] ? i : -1).filter(i => i >= 0);

const BANK = {
  siwoo: {
    e1: { 중심생각: readQ(0), 자세히: readQ(1), 미루어알기: readQ(2), 글속낱말: readQ(3) },
    e2: {
      뜻: i => { const w = WORD[i]; return { q: '이 낱말의 뜻을 고르세요.', f: big(w[0]), hear: w[0], a: pick(w[1], mates(w, 3).map(x => x[1]), 'text', { lang: 'ko' }), s: gloss(w) }; },
      빈칸: i => { const w = WORD[i]; return { q: `빈칸에 들어갈 낱말을 고르세요.<br><span class="en">${blank(w[3])}</span><small class="mean">뜻: ${w[1]}</small>`, a: pick(w[0], mates(w, 3).map(x => x[0]), 'text', { lang: 'en' }), s: gloss(w) }; },
      철자: i => { const w = WORD[i]; return { q: `뜻에 맞는 낱말을 쓰세요: ${w[1]}<br><span class="en">${blank(w[3])}</span><small class="mean">${w[0][0]}로 시작하는 ${w[0].length}글자</small>`, a: word(w[0]), s: gloss(w) }; },
      비슷한말: i => { const w = WORD[i]; return { q: '뜻이 가장 비슷한 낱말을 고르세요.', f: big(w[0]), hear: w[0], a: pick(w[4] || w[0], mates(w, 3).map(x => x[0]), 'text', { lang: 'en' }), s: [`<b>${w[0]}</b>, <b>${w[4] || w[0]}</b>: ${w[1]}`, full(w[3])] }; },
      받아쓰기: i => { const w = WORD[i]; return { q: `문장을 듣고 빈칸의 낱말을 쓰세요.<br><span class="en">${blank(w[3])}</span>`, hear: full(w[3]), a: word(w[0]), s: gloss(w) }; }
    },
    e3: { 빈칸: i => { const [q, a, w, why] = GRAM[i]; return { q: `문장에 알맞은 말을 고르세요.<br><span class="en">${q.replace('___', '_____')}</span>`, a: pick(a, w, 'text', { lang: 'en' }), s: [q.replace('___', a), why] }; } },
    /* 2027-01-02: 글이 길고 어려워 힘들어해서 문장 하나씩만 낸다. e1과 e2(5학년 수준)는 옛 기록을 보여 줄 때만 쓴다 */
    e4: {
      문장뜻: i => { const [t, ko, x, y] = SENT[i]; return { q: '문장의 뜻을 고르세요.', f: sen(t), hear: t, a: pick(ko, [x, y], 'text', { lang: 'ko' }), s: [t, ko] }; },
      문장질문: i => { const [t, ko, , , q, a, x, y, z, why] = SENT[i]; return { q: `문장을 읽고 물음에 답하세요.<br><span class="en">${q}</span>`, f: sen(t), hear: t, a: pick(a, [x, y, z], 'text', { lang: 'en' }), s: [ko, why] }; }
    },
    e5: {
      뜻: i => { const w = WORD3[i]; return { q: '이 낱말의 뜻을 고르세요.', f: big(w[0]), hear: w[0], a: pick(w[1], mates3(w, 3).map(x => x[1]), 'text', { lang: 'ko' }), s: gloss(w) }; },
      영어로: i => { const w = WORD3[i]; return { q: `뜻에 맞는 낱말을 고르세요: ${w[1]}`, a: pick(w[0], mates3(w, 3).map(x => x[0]), 'text', { lang: 'en' }), s: gloss(w) }; },
      빈칸: i => { const w = WORD3[i]; return { q: `빈칸에 들어갈 낱말을 고르세요.<br><span class="en">${blank(w[3])}</span><small class="mean">뜻: ${w[1]}</small>`, a: pick(w[0], mates3(w, 3).map(x => x[0]), 'text', { lang: 'en' }), s: gloss(w) }; },
      듣고고르기: i => { const w = WORD3[i]; return { q: `문장을 듣고 빈칸의 낱말을 고르세요.<br><span class="en">${blank(w[3])}</span>`, hear: full(w[3]), a: pick(w[0], mates3(w, 3).map(x => x[0]), 'text', { lang: 'en' }), s: gloss(w) }; },
      글자맞추기: i => { const w = WORD3[i]; return { q: `글자를 눌러 낱말을 만드세요: ${w[1]}<br><span class="en">${blank(w[3])}</span><small class="mean">${w[0][0]}로 시작하는 ${w[0].length}글자</small>`, a: word(w[0], keys3(w[0])), s: gloss(w) }; }
    }
  },
  yeonwoo: {
    e1: {
      첫소리: i => { const [l, w, e, k] = ABC[i], end = l === 'x'; return { q: end ? '그림의 끝소리 글자를 골라 보세요.' : '그림의 첫소리 글자를 골라 보세요.', f: art(e) + `<p class="cap">${k}</p>`, hear: w, say: [end ? '그림의 끝소리 글자를 골라 보세요.' : '그림의 첫소리 글자를 골라 보세요.', en(w, .7)], a: pick(l, others(l, 2), 'num', { lang: 'en' }), s: [`${k}: <b>${w}</b>`], tell: ['이렇게 읽어요.', en(U(l)), en(w, .7)] }; },
      소리그림: i => { const [l, w, e] = ABC[i], end = l === 'x', o = others(l, 2).map(abc), m = new Map([[w, l], ...o.map(x => [x[1], x[0]])]), a = pick(w, o.map(x => x[1]), 'fig', { lang: 'en' }), q = end ? '위의 글자로 끝나는 그림을 골라 보세요.' : '위의 글자로 시작하는 그림을 골라 보세요.'; return { q, f: big(l), hear: U(l), say: [q, en(U(l))], a: { ...a, names: a.opts, opts: a.opts.map(x => art(abc(m.get(x))[2])) }, s: [`<b>${l}</b>: ${w}`], tell: ['이렇게 읽어요.', en(U(l)), en(w, .7)] }; }
    },
    e2: {
      그림낱말: i => { const [w, e, k, o] = CVC[i]; return { q: '그림에 맞는 낱말을 골라 보세요.', f: art(e) + `<p class="cap">${k}</p>`, a: pick(w, shuf(o).slice(0, 2), 'num', { lang: 'en' }), s: [`${k}: <b>${w}</b>`], tell: ['이렇게 읽어요.', en(w, .7)] }; },
      낱말그림: i => { const [w, , k] = CVC[i], o = shuf(CVC.filter(x => x[0] !== w)).slice(0, 2), a = pick(w, o.map(x => x[0]), 'fig', { lang: 'en' }); return { q: '낱말을 읽고 맞는 그림을 골라 보세요.', f: big(w), a: { ...a, names: a.opts, opts: a.opts.map(x => art(CVC.find(c => c[0] === x)[1])) }, s: [`<b>${w}</b>: ${k}`], tell: ['이렇게 읽어요.', en(w, .7)] }; },
      듣고고르기: i => { const [w, , k, o] = CVC[i]; return { q: '소리를 듣고 낱말을 골라 보세요.', hear: w, say: ['소리를 듣고 낱말을 골라 보세요.', en(w, .7)], a: pick(w, shuf(o).slice(0, 2), 'num', { lang: 'en' }), s: [`<b>${w}</b>: ${k}`], tell: ['이렇게 읽어요.', en(w, .7)] }; },
      가운데소리: i => { const [w, e, k] = CVC[i]; return { q: '가운데에 들어갈 글자를 골라 보세요.', f: `<div class="two">${art(e, 90)}${big(`${w[0]}_${w[2]}`)}</div>`, hear: w, say: ['가운데에 들어갈 글자를 골라 보세요.', en(w, .7)], a: pick(w[1], shuf([...'aeiou'].filter(x => x !== w[1])).slice(0, 2), 'num', { lang: 'en' }), s: [`${k}: <b>${w}</b>`], tell: ['이렇게 읽어요.', en(w, .7)] }; },
      낱말쓰기: i => { const [w, e, k] = CVC[i]; return { q: '그림에 맞는 낱말을 글자로 눌러 보세요.', f: art(e, 90) + `<p class="cap">${k}</p>`, hear: w, say: ['그림에 맞는 낱말을 글자로 눌러 보세요.', en(w, .7)], a: word(w, tiles(w, 8)), s: [`${k}: <b>${w}</b>`], tell: ['이렇게 읽어요.', en(w, .7)] }; }
    }
  },
  rinwoo: {
    e1: {
      듣기: i => { const l = U(ABC[i][0]); return { q: '소리를 듣고 글자를 골라 보세요.', hear: l, say: ['소리를 듣고 글자를 골라 보세요.', en(l)], a: pick(l, near(i, 2).map(U), 'num', { lang: 'en' }), s: [`<b>${l}</b>`], tell: ['이 글자예요.', en(l)] }; },
      같은글자: i => { const l = U(ABC[i][0]); return { q: '똑같은 글자를 찾아보세요.', f: big(l), hear: l, say: ['똑같은 글자를 찾아보세요.', en(l)], a: pick(l, near(i, 2).map(U), 'num', { lang: 'en' }), s: [`<b>${l}</b>`], tell: ['이 글자예요.', en(l)] }; },
      찾아누르기: i => { const l = U(ABC[i][0]); return { q: '위의 글자를 자판에서 찾아 눌러 보세요.', f: big(l), hear: l, say: ['위의 글자를 자판에서 찾아 눌러 보세요.', en(l)], a: word(l, shuf([l, ...near(i, 5).map(U)])), s: [`<b>${l}</b>`], tell: ['이 글자예요.', en(l)] }; }
    },
    e2: { 짝: i => { const l = ABC[i][0]; return { q: '작은 글자 짝을 찾아보세요.', f: big(U(l)), hear: U(l), say: ['작은 글자 짝을 찾아보세요.', en(U(l))], a: pick(l, near(i, 2), 'num', { lang: 'en' }), s: [`<b>${U(l)} ${l}</b>`], tell: ['이 글자예요.', en(U(l))] }; } },
    e3: { 첫글자: i => { const [l, w, e, k] = ABC[i], end = l === 'x', q = end ? '그림의 끝소리 글자를 골라 보세요.' : '그림의 첫소리 글자를 골라 보세요.'; return { q, f: art(e) + `<p class="cap">${k} ${w}</p>`, hear: w, say: [q, en(w, .7)], a: pick(U(l), others(l, 2).map(U), 'num', { lang: 'en' }), s: [`<b>${U(l)}</b>: ${w}`], tell: ['이 글자예요.', en(U(l)), en(w, .7)] }; } }
  }
};
const INFO = {
  'siwoo.e1.중심생각': ['글의 중심 생각', '글 전체가 무엇을 이야기하는지 생각해 보세요. 한 부분만 맞는 보기는 답이 아니에요.'],
  'siwoo.e1.자세히': ['자세한 내용 찾기', '물음에 나온 낱말을 글에서 찾고, 그 앞뒤 문장을 다시 읽어 보세요.'],
  'siwoo.e1.미루어알기': ['미루어 알기', '글에 바로 적혀 있지 않아요. 글에 나온 사실을 이어서 생각해 보세요.'],
  'siwoo.e1.글속낱말': ['글 속 낱말의 뜻', '낱말이 나온 문장과 바로 앞뒤 문장을 다시 읽어 보세요.'],
  'siwoo.e2.뜻': ['낱말 뜻', '이 낱말이 나왔던 문장이나 비슷한 낱말을 떠올려 보세요.'],
  'siwoo.e2.빈칸': ['문장에 맞는 낱말', '뜻을 보고, 보기를 하나씩 빈칸에 넣어 읽어 보세요.'],
  'siwoo.e2.철자': ['낱말 쓰기', '첫 글자와 글자 수를 보고 소리 내어 읽으면서 써 보세요.'],
  'siwoo.e2.비슷한말': ['비슷한 낱말', '낱말의 뜻을 먼저 떠올리고, 바꾸어 써도 뜻이 통하는 것을 찾아보세요.'],
  'siwoo.e2.받아쓰기': ['듣고 쓰기', '소리를 한 번 더 듣고, 글자를 나누어 써 보세요.'],
  'siwoo.e3.빈칸': ['문장 규칙', '누가 하는 일인지, 언제 일인지 먼저 보세요.'],
  'siwoo.e4.문장뜻': ['문장의 뜻', '누가, 무엇을 했는지 먼저 찾아보세요. 모르는 낱말은 앞뒤 낱말로 짐작해 보세요.'],
  'siwoo.e4.문장질문': ['문장 읽고 답하기', '물음에 나온 낱말을 문장에서 찾아보세요.'],
  'siwoo.e5.뜻': ['쉬운 낱말 뜻', '이 낱말이 나왔던 문장을 떠올려 보세요.'],
  'siwoo.e5.영어로': ['뜻 보고 낱말 찾기', '보기를 하나씩 소리 내어 읽어 보세요.'],
  'siwoo.e5.빈칸': ['문장에 맞는 쉬운 낱말', '뜻을 보고, 보기를 하나씩 빈칸에 넣어 읽어 보세요.'],
  'siwoo.e5.듣고고르기': ['듣고 낱말 고르기', '소리를 한 번 더 듣고, 보기의 첫소리를 견주어 보세요.'],
  'siwoo.e5.글자맞추기': ['글자로 낱말 만들기', '첫 글자부터 소리 내어 읽으면서 하나씩 눌러 보세요.'],
  'yeonwoo.e1.첫소리': ['첫소리 글자', '소리를 한 번 더 들어 보자.'],
  'yeonwoo.e1.소리그림': ['글자 소리와 그림', '그림을 하나씩 영어로 말해 보자.'],
  'yeonwoo.e2.그림낱말': ['그림에 맞는 낱말', '글자를 하나씩 소리 내어 읽어 보자.'],
  'yeonwoo.e2.낱말그림': ['낱말 읽고 그림 찾기', '글자를 하나씩 소리 내어 읽어 보자.'],
  'yeonwoo.e2.듣고고르기': ['듣고 낱말 찾기', '소리를 한 번 더 들어 보자.'],
  'yeonwoo.e2.가운데소리': ['가운데 소리', '소리를 한 번 더 들어 보자.'],
  'yeonwoo.e2.낱말쓰기': ['낱말 만들기', '글자를 하나씩 소리 내어 읽어 보자.'],
  'rinwoo.e1.듣기': ['듣고 대문자 찾기', '소리를 한 번 더 들어 보자.'],
  'rinwoo.e1.같은글자': ['같은 대문자 찾기', '위에 있는 글자랑 똑같이 생긴 것을 찾아보자.'],
  'rinwoo.e1.찾아누르기': ['자판에서 대문자 찾기', '위에 있는 글자랑 똑같이 생긴 것을 찾아보자.'],
  'rinwoo.e2.짝': ['대문자와 소문자 짝', '소리를 한 번 더 들어 보자.'],
  'rinwoo.e3.첫글자': ['그림의 첫소리 글자', '소리를 한 번 더 들어 보자.']
};
const KIDS = {
  /* old: 이제 내지 않는 단원. 옛 기록의 이름을 보여 주려고 남긴다 */
  siwoo: { level: '미국 3학년 읽기(AR 3.0쯤)', units: [['e4', '문장 읽기'], ['e5', '쉬운 낱말'], ['e3', '문장 규칙'], ['e1', '짧은 글 읽기'], ['e2', '어려운 낱말']], old: ['e1', 'e2'] },
  yeonwoo: { level: '글자 소리와 짧은 낱말', units: [['e1', '글자 소리'], ['e2', '짧은 낱말']] },
  rinwoo: { level: '알파벳', units: [['e1', '대문자'], ['e2', '대문자와 소문자'], ['e3', '글자와 그림']] }
};
const is = id => /^\w+\.e\d\./.test(id);
const count = id => { const [k, u, t] = id.split('.'); return k === 'siwoo' ? { e1: READ, e2: WORD, e3: GRAM, e4: SENT, e5: WORD3 }[u].length : k === 'yeonwoo' && u === 'e2' ? CVC.length : ABC.length; };
const old = id => { const [k, u] = id.split('.'); return (KIDS[k].old || []).includes(u); };
const usable = id => id === 'siwoo.e2.비슷한말' ? SYN : id === 'siwoo.e3.빈칸' ? EASYG : Array.from({ length: count(id) }, (_, i) => i);
const at = seed => seed % 1000;
function make(id, seed) {
  const [k, u, t] = id.split('.'); R = rng(Math.floor(seed / 1000) * 7919 + seed % 1000); const p = BANK[k][u][t](Math.min(at(seed), count(id) - 1)); R = Math.random;
  return Object.assign(p, { id, seed, unit: u, kind: INFO[id][0], hint: INFO[id][1], en: 1 });
}
const seedOf = i => Math.floor(Math.random() * 4000000) * 1000 + i;
/* 자료마다 마지막으로 푼 것이 몇 번째 기록인지, 그때 한 번에 맞혔는지. key는 유형을 묶는 이름(같은 낱말이면 유형이 달라도 하나로 본다) */
const seen = (log, pre) => { const m = new Map(); log.forEach((l, n) => { if (l[1].startsWith(pre)) m.set(at(l[2]), { n, d: l[0], bad: l[4] > 0 }); }); return m; };
/* 오늘이 아닌 날 틀린 것을 먼저(많아야 셋에 하나), 그다음 안 푼 것, 그다음 오래된 것 */
function choose(pool, log, pre, n, today) {
  const m = seen(log, pre), w = new Map(shuf(pool).map(i => [i, m.has(i) ? m.get(i).n : -1])), miss = pool.filter(i => m.has(i) && m.get(i).bad && m.get(i).d < today).sort((a, b) => m.get(a).n - m.get(b).n).slice(0, Math.ceil(n / 3));
  return [...miss, ...[...w].filter(([i]) => !miss.includes(i)).sort((a, b) => a[1] - b[1]).map(x => x[0])].slice(0, n);
}
const types = (k, u) => Object.keys(BANK[k][u]).map(t => `${k}.${u}.${t}`);
/* 린우: 네 글자씩. 한 글자를 최근 세 번 중 두 번 넘게 한 번에 맞히면 익힌 것으로 본다 */
function known(log, pre) { const m = {}; for (const l of log) if (l[1].startsWith(pre) && !l[6]) (m[at(l[2])] = m[at(l[2])] || []).push(l[4] === 0); return i => { const a = (m[i] || []).slice(-3); return a.length > 1 && a.filter(Boolean).length > 1; }; }
function letters(u, n, log, all) {
  const ok = known(log, `rinwoo.${u}.`); let g = 0; while (g < 24 && [0, 1, 2, 3].every(i => g + i > 25 || ok(g + i))) g += 4; if (g > 25) { const ts = types('rinwoo', u); return shuf(choose(usable(ts[0]), log, `rinwoo.${u}.`, n, all)).map((i, j) => ({ id: ts[j % ts.length], seed: seedOf(i) })); } /* 다 익혔으면 모든 글자에서 고루 */
  const now = [0, 1, 2, 3].map(i => g + i).filter(i => i < 26), todo = now.filter(i => !ok(i)), old = Array.from({ length: g }, (_, i) => i), back = Math.min(old.length, Math.floor(n * .3)), list = [...choose(old, log, `rinwoo.${u}.`, back, all)];
  for (const src of [shuf(todo.length ? todo : now), shuf(now)]) for (const i of src) if (list.length < n && !list.includes(i)) list.push(i);
  while (list.length < n) list.push(now[list.length % now.length]); const ts = types('rinwoo', u); const use = {}; /* 같은 글자는 다른 유형으로 */ return shuf(list).map((i, j) => { const c = use[i] === undefined ? j : use[i] + 1; use[i] = c; return { id: ts[c % ts.length], seed: seedOf(i) }; });
}
const done = (log, u) => { const ok = known(log, `rinwoo.${u}.`); return Array.from({ length: 26 }, (_, i) => i).every(ok); };
/* 하루 문제. units가 하나면 그 단원만 */
function list(k, units, n, log, today) {
  const one = units.length === 1, out = [];
  if (k === 'rinwoo') { const u = one ? units[0] : !done(log, 'e1') ? 'e1' : !done(log, 'e2') ? 'e2' : 'e3'; if (one || types(k, u).length > 1) return letters(u, n, log, today); /* 유형이 하나뿐인 단원은 배운 대문자 복습을 섞는다 */ const c = Math.round(n * .6); return shuf([...letters(u, c, log, today), ...letters('e1', n - c, log, today)]); }
  const take = (u, c) => { if (c <= 0) return; const ts = shuf(types(k, u)), pre = `${k}.${u}.`, free = new Set(); for (let j = 0; j < c; j++) { const id = ts[j % ts.length], pool = usable(id).filter(i => !free.has(i)), i = choose(pool, log, pre, 1, today)[0]; if (i === undefined) break; free.add(i); out.push({ id, seed: seedOf(i) }); } };
  if (k === 'yeonwoo') { if (one) take(units[0], n); else { const l = log.filter(x => x[1].startsWith('yeonwoo.e1.') && !x[6]).slice(-20), ok = l.length >= 20 && l.filter(x => x[4] === 0).length >= 16, a = Math.round(n * (ok ? .2 : .6)); take('e1', a); take('e2', n - a); } return shuf(out); }
  if (one) { take(units[0], n); return shuf(out); }
  /* 시우: 20문제면 문장 읽기 10, 문장 규칙 2, 낱말 8 */
  const g = n >= 10 ? Math.round(n / 10) : 0; take('e3', g); take('e4', Math.round(n / 2)); take('e5', n - out.length); return shuf(out);
}
/* 두 번 틀린 뒤: 같은 낱말이나 글자를 다른 유형으로. 유형이 하나뿐이면 다른 자료로. 긴 글은 다시 내지 않는다 */
function again(cur) {
  const [k, u] = cur.id.split('.'), i = at(cur.seed); if (k === 'siwoo' && u === 'e1') return null; const ts = types(k, u).filter(id => id !== cur.id && usable(id).includes(i));
  if (ts.length) return { id: shuf(ts)[0], seed: seedOf(i) }; const l = usable(cur.id).filter(x => x !== i); return { id: cur.id, seed: seedOf(shuf(l)[0]) };
}
const more = (id, n, log, today) => choose(usable(id), log, id, n, today).map(i => ({ id, seed: seedOf(i) }));
const same = (a, b) => a.t === 'pick' ? a.v === b.v : String(a.v).trim().toLowerCase() === b.v.toLowerCase();

/* ---------- 말로 한 답 맞추기 ---------- */
/* 글자 이름은 기기가 비슷한 낱말로 받아 적는 일이 많다 */
const NAME = { a: 'a ay eh hey', b: 'b be bee', c: 'c see sea si', d: 'd dee the', e: 'e he', f: 'f ef eff', g: 'g gee ji', h: 'h aitch age each', i: 'i eye', j: 'j jay', k: 'k kay okay', l: 'l el ell', m: 'm em am', n: 'n en and in', o: 'o oh owe', p: 'p pee pea', q: 'q queue cue kew', r: 'r are our ar', s: 's es ass yes', t: 't tea tee', u: 'u you yew', v: 'v vee we', w: 'w double-u doubleu double', x: 'x ex eggs', y: 'y why', z: 'z zee zed the' };
const clean = s => String(s).toLowerCase().replace(/<[^>]+>/g, ' ').replace(/['’]/g, '').replace(/[^a-z0-9가-힣]+/g, ' ').trim();
const ORD = [['1', 'one', 'first', '일번', '첫번째'], ['2', 'two', 'second', '이번', '두번째'], ['3', 'three', 'third', '삼번', '세번째'], ['4', 'four', 'fourth', '사번', '네번째']];
/* heard: 알아들은 말 후보들. 고르기면 {v: 몇 번째}, 쓰기면 {v: 낱말}, 모르겠으면 null */
function hear(a, heard) {
  for (const h0 of heard) {
    const h = clean(h0), w = h.split(' ').filter(Boolean); if (!w.length) continue;
    const names = a.t === 'pick' ? a.names || a.opts : a.v.length === 1 ? a.keys : null;
    if (names && names.every(n => n.length === 1)) { const i = names.findIndex(n => w.some(x => x === n.toLowerCase())), j = i >= 0 ? i : names.findIndex(n => NAME[n.toLowerCase()].split(' ').some(x => w.includes(x))); if (j >= 0) return { v: a.t === 'pick' ? j : names[j] }; continue; }
    if (a.t === 'word') { const t = w.includes(a.v.toLowerCase()) ? a.v.toLowerCase() : w.length > 1 && w.every(x => x.length === 1) ? w.join('') : w[w.length - 1]; if (/^[a-z]+$/.test(t)) return { v: t.slice(0, 16) }; continue; }
    const sc = names.map(n => { const o = clean(n).split(' ').filter(Boolean); const r = o.filter(x => w.includes(x) || (/[가-힣]/.test(x) && h.replace(/ /g, '').includes(x))).length / o.length; return r + (o.join(' ') === h ? 1 : r === 1 ? o.length / 100 : 0); }), top = Math.max(...sc), best = sc.indexOf(top); if (top >= .6 && sc.filter(x => x === top).length === 1) return { v: best };
    const bare = h.replace(/number |번호 | /g, ''), o = ORD.findIndex(l => l.includes(bare)); if (o >= 0 && o < names.length) return { v: o };
  }
  return null;
}
const API = { KIDS, INFO, is, make, list, again, more, same, hear, types, usable, seedOf, old };
if (typeof module !== 'undefined') module.exports = API; else root.English = API;
})(this);
