const M=require(((process.env.MATH||require('path').resolve(__dirname,'../..'))+'/problems.js'));let n=0,bad=0;const num=s=>s.replace(/\{(?:(\d+) )?(\d+)\/(\d+)\}/g,(_,w,a,b)=>' ('+(+w||0)+'+'+a+'/'+b+') ');
const ev=e=>{e=e.replace(/−/g,'-').replace(/×/g,'*').replace(/÷/g,'/').trim();return /^[\d.+\-*/() ]+$/.test(e)&&/\d/.test(e)?(()=>{try{return eval(e)}catch(x){return null}})():null};
let eqs=0;for(const id of Object.keys(M.INFO).filter(i=>M.step(i)===3||/전개도회전|가능성카드/.test(i)))for(let s=0;s<1500;s++){const p=M.make(id,s*104729+7),a=p.a;if(a.t=='pick')continue;const v=a.t=='frac'?a.n/a.d:a.v;n++;
let hit=0;const toks=num(p.s.at(-1)).match(/\([\d+/]+\)|\d+(\.\d+)?/g)||[];for(const x of toks)if(Math.abs(ev(x)-v)<1e-9)hit=1;if(!hit){bad++;if(bad<8)console.log('답',id,p.s,v)}
for(const l of p.s)for(const sent of num(l).split(/[가-힣]+|,|\. /)){const q=sent.split('=').map(t=>t.replace(/\((g|km|L|%)\)|cm³?|m³/g,''));for(let i=1;i<q.length;i++){const x=ev(q[i-1]),y=ev(q[i]);if(x==null||y==null)continue;eqs++;if(Math.abs(x-y)>1e-6){bad++;if(bad<8)console.log('식',id,l)}}}}
console.log(n,'문제',eqs,'식, 다른 것',bad)
