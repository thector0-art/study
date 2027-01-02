// 영어 자료 검사: 모든 유형과 자료가 만들어지는지, 보기가 겹치지 않는지, 말로 한 답을 알아듣는지, 60일 흉내. 'its'가 null인 것은 it's와 소리가 같아서 정상
const E=require('../../english.js');let n=0;
for(const id in E.INFO)for(const i of E.usable(id))for(let r=0;r<4;r++){const s=E.seedOf(i),p=E.make(id,s),q=E.make(id,s);if(JSON.stringify(p)!==JSON.stringify(q))throw id;const a=p.a;if(a.t==='pick'){if(new Set(a.opts).size!==a.opts.length||a.v<0||a.opts.length<3)console.log('opts',id,i,a.opts)}else{if(a.keys&&![...a.v].every(c=>a.keys.includes(c)))console.log('keys',id,i);}
 const nm=a.names||a.opts;const sp=a.t==='word'?a.v:nm[a.v];const h=E.hear(a,[sp]);if(!h||(a.t==='pick'?h.v!==a.v:h.v.toLowerCase()!==a.v.toLowerCase()))console.log('hear',id,i,sp,h);n++}
console.log('문제',n);
// 여러 날 흉내
for(const [k,c] of [['siwoo',20],['yeonwoo',10],['rinwoo',10]]){const log=[];const out=[];for(let d=0;d<60;d++){const dt='2027-'+String(1+(d/28|0)).padStart(2,0)+'-'+String(d%28+1).padStart(2,0);const l=E.list(k,E.KIDS[k].units.map(u=>u[0]),c,log,dt);if(l.length!==c)console.log('len',k,d,l.length);if(d<3||d==30)out.push(l.map(x=>x.id.split('.').slice(1).join('.')+':'+x.seed%1000).join(' '));for(const x of l)log.push([dt,x.id,x.seed,10,Math.random()<.85?0:1,[],0,9,30])}console.log(k+'\n '+out.join('\n '),'\n 마지막',E.list(k,E.KIDS[k].units.map(u=>u[0]),c,log,'2027-09-01').map(x=>x.id+':'+x.seed%1000).join(' '))}

// 읽기 보기: 정답이 가장 긴 문제의 비율(우연이면 25%쯤, 절반을 넘으면 오답을 길게 고친다)과 풀이의 따온 말이 글에 있는지
{const {READ}=require('../../english-data.js');let g=0,a=0;for(const r of READ)for(const q of r[2]){a++;if(q[1].length>Math.max(...q[2].map(x=>x.length)))g++;for(const m of q[3].matchAll(/"([^"]+)"/g))if(/[a-z]{3}/i.test(m[1])&&!r[1].replace(/"/g,'').includes(m[1]))console.log('글에 없는 말',r[0],m[1])}console.log('정답이 가장 긴 읽기 문제',g+'/'+a);if(g>a/2)process.exit(1)}

// 시우 쉬운 문장: 정답이 혼자 가장 긴 보기인 비율(우연이면 셋에 하나)과 하루 문제에 그만 낸 단원이 섞이지 않는지
{const {SENT,WORD3}=require('../../english-data.js');const ko=SENT.filter(x=>x[1].length>Math.max(x[2].length,x[3].length)).length,en=SENT.filter(x=>x[5].length>Math.max(...x.slice(6,9).map(y=>y.length))).length;console.log('문장',SENT.length,'쉬운 낱말',WORD3.length,'정답이 가장 긴 뜻',ko,'물음',en);if(ko>SENT.length/2||en>SENT.length/2||SENT.some(x=>x.length!==10)||WORD3.some(x=>x.length!==5))process.exit(1);
for(let t=0;t<200;t++)for(const c of [5,8,10,15,20]){const l=E.list('siwoo',['e4','e5','e3'],c,[],'2027-01-02');if(l.length!==c||l.some(x=>E.old(x.id))){console.log('시우 하루 문제',c,l);process.exit(1)}}}
