const fs=require('fs');const M=require(((process.env.MATH||require('path').resolve(__dirname,'../..'))+'/problems.js'));const {INFO,make}=M,MathBook=M;let NOW='2027-01-02',LOG=[];
const s=fs.readFileSync(((process.env.MATH||require('path').resolve(__dirname,'../..'))+'/app.js'),'utf8');const a=s.indexOf('const REV = '),b=s.indexOf('function pickList(k');
const api=eval('(()=>{const all=()=>({log:LOG}),day=()=>NOW,newSeed=()=>(Math.random()*4294967296)>>>0;'+s.slice(a,b)+';return{siwooList,level,dueList,step,face1}})()');
const P=(id)=>[.97,.85,.8,.62][api.step(id)];const units=M.KIDS.siwoo.units.map(u=>u[0]);
let t0=Date.now();const seen=new Set();let w={},gapS={},last={};const rep=[0,0,0],tot=[0,0,0],lv=[],rev=[],cor=[];let dayDup=0,gaps=[];
for(let d=0;d<90;d++){NOW=new Date(Date.UTC(2027,0,2+d)).toISOString().slice(0,10);lv.push(api.level());const L=api.siwooList(units,20);if(L.length!==20||new Set(L.map(x=>x.id)).size!==20)dayDup++;rev.push(L.filter(x=>x.rv).length);let c=0;const m=d<7?0:d<30?1:2;
for(const q of L){const k=q.id+api.face1(q.id,q.seed);tot[m]++;if(seen.has(k)){rep[m]++;w[q.id]=(w[q.id]||0)+1}seen.add(k);if(!q.rv&&last[q.id]!=null)gaps.push(d-last[q.id]);last[q.id]=d;const ok=Math.random()<P(q.id);c+=ok;LOG.push([NOW,q.id,q.seed,10,ok?0:1,[],0,30,30])}cor.push(c/20)}
console.log('90일',Date.now()-t0,'ms, 하루 안에 같은 유형',dayDup);console.log('같은 문제 [1주,한 달,석 달]',rep.map((r,i)=>r+'/'+tot[i]),w);gaps.sort((x,y)=>x-y);console.log('같은 유형이 새로 나오는 간격(날) 최소',gaps[0],'5%',gaps[gaps.length*.05|0],'가운데',gaps[gaps.length>>1]);console.log('단계',lv.join(''),'복습',rev.join(''));console.log('정답률',(cor.reduce((x,y)=>x+y)/90).toFixed(2));
// 복습 간격 확인
const D=n=>new Date(Date.UTC(2027,0,1+n)).toISOString().slice(0,10),id='siwoo.v6.부피',e=(n,r)=>[D(n),id,1,10,r,[],0];
const when=log=>{const o=[];for(let n=0;n<20;n++)if(api.dueList(log.filter(l=>l[0]<=D(n)),D(n)).length)o.push(n);return o};
console.log('0일에 틀림, 안 풀면',when([e(0,2)]).slice(0,3),'| 1일에 맞힘',when([e(0,2),e(1,0)]).slice(0,3),'| 1,3일에 맞힘',when([e(0,2),e(1,0),e(3,0)]).slice(0,4),'| 1,3,7일 맞힘',when([e(0,2),e(1,0),e(3,0),e(7,0)]),'| 3일에 또 틀림',when([e(0,2),e(1,0),e(3,1)]).slice(0,4));
