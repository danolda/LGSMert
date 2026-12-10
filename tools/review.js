// Çıkmış (data/past) ve MEB (data/meb) sorularını denetler: cevap anahtarı ↔ çözümdeki "Cevap X", konu kimliği ve ders uyumu
const fs=require('fs'),path=require('path');const root=require("path").join(__dirname,"..");
global.window={};require(root+'/data/index.js');global.LGS=window.LGS;LGS.meb=LGS.meb||{};
for(const f of fs.readdirSync(root+'/data/past'))require(root+'/data/past/'+f);
for(const f of fs.readdirSync(root+'/data/meb'))require(root+'/data/meb/'+f);
for(const f of fs.readdirSync(root+'/data/topics'))require(root+'/data/topics/'+f);
const tids=new Set(LGS.subjects.flatMap(s=>s.topics.map(t=>t.id)));
const subj=id=>id.split('-')[0];
const out={noAns:[],mismatch:[],badTopic:[],crossSubj:[],noSol:[],badA:[]};
function chk(src,key,q){
  if(!/^[A-D]$/.test(q.a))out.badA.push(src+' '+key+' '+q.a);
  if(!tids.has(q.t))out.badTopic.push(src+' '+key+' '+q.t);
  const m=key.match(/-(mat|tr|fen|ink|din|ing)-/); if(m&&subj(q.t)!==m[1])out.crossSubj.push(src+' '+key+' → '+q.t);
  if(!q.s){out.noSol.push(src+' '+key);return;}
  const L=[...String(q.s).matchAll(/Cevap:?\s*<b>\s*([A-D])/g)].map(x=>x[1]);
  if(!L.length)out.noAns.push(src+' '+key);else if(L[L.length-1]!==q.a)out.mismatch.push(src+' '+key+' a='+q.a+' sol='+L.join(','));
}
const P=LGS.past||{},M=LGS.meb||{};
console.log('past',Object.keys(P).length,'meb',Object.keys(M).length);
for(const k in P)chk('past',k,P[k]);for(const k in M)chk('meb',k,M[k]);
for(const k in out)console.log(k,out[k].length,out[k].slice(0,15));
