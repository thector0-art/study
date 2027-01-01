global.window=undefined;const fs=require('fs');const R=((process.env.MATH||require('path').resolve(__dirname,'../..'))+'/');
(0,eval)(fs.readFileSync(R+'say.js','utf8'));global.window=globalThis;(0,eval)(fs.readFileSync(R+'problems.js','utf8'));const M=globalThis.MathBook,Say=globalThis.Say;
const C=new Map(),ex=new Map();const add=(t,w)=>{for(const l of Say.parts(t))for(const c of l){const k=Say.key(c);if(!C.has(k)){C.set(k,c);ex.set(k,l.join(' | ')+'   ['+w+']')}}};
let prev=0;for(const id of Object.keys(M.INFO).filter(x=>!x.startsWith('siwoo')))for(const max of id.startsWith('rinwoo')?[5,10,20]:[0]){const b=C.size;for(let i=0;i<+process.argv[2];i++){const p=M.make(id,(i*2654435761+7)>>>0,max);add(p.say||p.q,id);add(p.hint,id+' h');add(p.s,id+' s')}console.log(id,max,C.size-b)}
for(const x of (process.argv[3]||'').split('|'))if(x)add(x,'extra');
console.log('total',C.size,[...C.values()].join('').length);fs.writeFileSync('/tmp/chunks.json',JSON.stringify([...C].map(([k,c])=>[k,c,ex.get(k)]),null,0));
