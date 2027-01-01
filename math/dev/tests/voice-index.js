// voice/index.json 다시 만들기: 이미 있는 줄은 그대로 두고, math/dev/voice.json 중 mp3가 생긴 말을 더한다. 쓰는 법: node voice-index.js
const fs=require('fs');const R=process.env.REPO||require('path').resolve(__dirname,'../../..'),V=R+'/math/voice/';const w=globalThis.window;globalThis.window=undefined;(0,eval)(fs.readFileSync(R+'/math/say.js','utf8'));globalThis.window=w;const Say=globalThis.Say;
const ix=JSON.parse(fs.readFileSync(V+'index.json')),n=Object.keys(ix).length;let miss=[],diff=0;
for(const [h,t] of JSON.parse(fs.readFileSync(R+'/math/dev/voice.json'))){const k=Say.key(t).replace(/,$/,'');if(!fs.existsSync(V+h+'.mp3'))miss.push(t);else if(!ix[k])ix[k]=h;else if(ix[k]!==h)diff++}
console.log('전',n,'후',Object.keys(ix).length,'mp3가 없는 말',miss.length,miss.slice(0,5),'이미 다른 파일을 쓰는 말',diff);if(process.env.WRITE)fs.writeFileSync(V+'index.json',JSON.stringify(ix));else console.log('WRITE=1 을 주면 저장해요');
