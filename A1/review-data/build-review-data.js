/* Sinh dữ liệu ôn luyện từ 3 trang nguồn. Chạy: node review-data/build-review-data.js (trong thư mục A1) */
const fs=require('fs'),vm=require('vm'),path=require('path'),D=path.join(__dirname,'..')+'/';
const ctx={window:{}};vm.createContext(ctx);
['vocab-data/master-cheat-sheet-ipa.js','vocab-ipa.js','vocab-data/master-vocabulary.js','vocab-data/advanced-vocabulary.js'].forEach(f=>vm.runInContext(fs.readFileSync(D+f,'utf8'),ctx));
const W=ctx.window,M=W.A1_MASTER_VOCAB,A=W.A1_ADV_VOCAB,ipa=W.A1_ipa;
const EXVI=JSON.parse(fs.readFileSync(D+'review-data/example-vi.json','utf8')); /* nghĩa tiếng Việt của câu ví dụ, khoá = câu tiếng Anh */
const strip=h=>h.replace(/<[^>]+>/g,'').replace(/&amp;/g,'&').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&quot;/g,'"').replace(/&nbsp;/g,' ').replace(/\s+/g,' ').trim();
function item(o){const r={id:o.id,k:o.k,w:o.w,vi:o.vi||''};const p=ipa(o.w);if(p)r.ipa=p;if(o.ex&&o.ex!==o.w){r.ex=o.ex;if(EXVI[o.ex])r.exvi=EXVI[o.ex];else console.warn('Thiếu nghĩa câu ví dụ:',o.ex)}if(o.g)r.g=o.g;return r}
function fixVi(f){if(EXVI[f.good])f.goodvi=EXVI[f.good];else console.warn('Thiếu nghĩa câu đúng:',f.good);return f}
function out(file,varName,data){
  const n=data.topics.reduce((a,t)=>a+t.items.length,0),f=data.topics.reduce((a,t)=>a+(t.fixes||[]).length,0);
  fs.writeFileSync(D+'review-data/'+file,`/* Dữ liệu trang ${data.meta.page} – ôn luyện từ vựng theo chủ đề.
   Sinh tự động từ ${data.meta.sourceFile}. Dạng JSON gán vào window để mở bằng file:// vẫn chạy.
   topics[]: {id, e (emoji), n (tên), g (nhóm), f (bài học), items[], fixes[]}
   items[]: {id, k (word | phrase | grammar | pattern | upgrade), w (tiếng Anh), vi (nghĩa), ipa, ex (câu ví dụ), exvi (nghĩa câu ví dụ), g (ghi chú ngữ pháp)}
   fixes[]: {bad (câu sai), good (câu đúng), goodvi (nghĩa câu đúng), why (lý do)} */
window.A1_REVIEW = ${JSON.stringify(data,null,1)};
`);console.log(file,'topics',data.topics.length,'items',n,'fixes',f);
}
const msid={};M.topics.forEach(t=>msid[t.sid]=t);

/* ---------- 1. Master Cheat Sheet ---------- */
(function(){
  const s=fs.readFileSync(D+'Master-Cheat-Sheet.html','utf8'),topics=[];
  const re=/<section class="ts" id="(t\d+)">([\s\S]*?)<\/section>/g;let m;
  while((m=re.exec(s))){
    const sid=m[1],body=m[2],mt=msid[sid]||{},gi=body.indexOf('<div class="gram">');
    const main=gi>=0?body.slice(0,gi):body,gram=gi>=0?body.slice(gi):'';
    const items=[],fixes=[];let n=0;
    const exOf={};(mt.blocks||[]).forEach(b=>(b.items||[]).forEach(it=>{const no=M.notes[it.id]||{};exOf[it.w]={e:no.e||'',g:no.g||''}}));
    for(const v of main.matchAll(/<div class="vc"><div class="ve">([\s\S]*?)<\/div><div class="vv">([\s\S]*?)<\/div><\/div>/g)){
      const w=strip(v[1]),x=exOf[w]||{};items.push(item({id:sid+'.w'+(n++),k:'word',w,vi:strip(v[2]),ex:x.e,g:x.g}))}
    n=0;for(const p of main.matchAll(/<span class="pe">([\s\S]*?)<\/span><span class="pv">([\s\S]*?)<\/span>/g)){
      const w=strip(p[1]),x=exOf[w]||{};items.push(item({id:sid+'.p'+(n++),k:'phrase',w,vi:strip(p[2]),g:x.g}))}
    n=0;for(const c of gram.matchAll(/<div class="gcard-h"><span class="gcard-n">([\s\S]*?)<\/span><span class="gcard-f">([\s\S]*?)<\/span><\/div>([\s\S]*?)(?=<div class="gcard-h">|<div class="sub-h">|$)/g)){
      const label=strip(c[1]).replace(/^ĐIỂM \d+ · /,''),f=strip(c[2]);
      const mean=(c[3].match(/<span class="gk-l">Nghĩa<\/span><span>([\s\S]*?)<\/span><\/div>/)||[])[1];
      for(const p of c[3].matchAll(/<span class="pe">([\s\S]*?)<\/span><span class="pv">([\s\S]*?)<\/span>/g))
        items.push(item({id:sid+'.g'+(n++),k:'grammar',w:strip(p[1]),vi:strip(p[2]),g:label.charAt(0)+label.slice(1).toLowerCase()+': '+f+(mean?' — '+strip(mean):'')}));
    }
    for(const c of gram.matchAll(/<div class="bad"><b>[^<]*<\/b><div>([\s\S]*?)<\/div><\/div><div class="good"><b>[^<]*<\/b><div>([\s\S]*?)<\/div><\/div><\/div>(?:<div class="cmp-why">([\s\S]*?)<\/div>)?/g))
      fixes.push(fixVi({bad:strip(c[1]),good:strip(c[2]),why:strip(c[3]||'').replace(/^Vì sao:\s*/,'')}));
    const title=strip((body.match(/topic-title">([\s\S]*?)<\/div>/)||[])[1]||sid),emo=strip((body.match(/topic-emoji">([\s\S]*?)<\/div>/)||[])[1]||'');
    topics.push({id:sid,e:emo||mt.e||'📌',n:title,g:mt.g||'',f:mt.f||'',items,fixes});
  }
  out('review-cheat-sheet.js','A1_REVIEW',{meta:{page:'Review-Cheat-Sheet.html',key:'a1-review-cheat-v1',icon:'🗂️',title:'Ôn luyện Master Cheat Sheet',sub:'Từ vựng, mẫu câu, câu ngữ pháp và lỗi hay gặp của 31 chủ đề',source:'Master-Cheat-Sheet.html',sourceName:'Master Cheat Sheet',sourceFile:'Master-Cheat-Sheet.html'},topics});
})();

/* ---------- 2. Master Vocabulary ---------- */
(function(){
  const topics=M.topics.map(t=>{const items=[];
    t.blocks.forEach(b=>{if(b.k==='plain')return;b.items.forEach(it=>{const no=M.notes[it.id]||{};
      if(b.k==='v')items.push(item({id:it.id,k:'word',w:it.w,vi:it.vi,ex:no.e,g:no.g}));
      else if(b.k==='p')items.push(item({id:it.id,k:'phrase',w:it.w,vi:it.vi,g:no.g}));
      else items.push(item({id:it.id,k:'pattern',w:it.w,vi:(it.viLabel&&it.viLabel!=='Nghĩa'?it.viLabel.toLowerCase()+': ':'')+it.vi,ex:it.ex,g:no.g}));
    })});
    return {id:t.sid,e:t.e,n:t.n,g:t.g,f:t.f,items,fixes:[]}});
  out('review-master-vocabulary.js','A1_REVIEW',{meta:{page:'Review-Master-Vocabulary.html',key:'a1-review-master-v1',icon:'📖',title:'Ôn luyện Từ vựng A1',sub:'Từ, mẫu câu và cấu trúc của 31 chủ đề trong trang Từ vựng A1',source:'Master-Vocabulary.html',sourceName:'Từ vựng A1 theo chủ đề',sourceFile:'vocab-data/master-vocabulary.js'},topics});
})();

/* ---------- 3. Advanced Vocabulary ---------- */
(function(){
  const topics=A.topics.map((t,ti)=>{const items=[];
    t.sub.forEach((s,si)=>{
      if(s.k==='table'){const up=s.h[0]==='Từ cơ bản',sent=s.h[0]==='Câu cơ bản';
        s.r.forEach((r,ri)=>{const id=ti+'.'+si+'.'+ri,g=A.notes[id]||'';
          if(sent)items.push(item({id,k:'upgrade',w:r[1],vi:r[2]+' (thay cho “'+r[0]+'”)',g}));
          else if(up)items.push(item({id,k:'upgrade',w:r[1],vi:'mạnh hơn “'+r[0]+'”',ex:r[2],g}));
          else items.push(item({id,k:'word',w:r[0],vi:r[1],ex:r[2],g}));})}
      else if(s.k==='phr')s.r.forEach((r,ri)=>items.push(item({id:ti+'.'+si+'.'+ri,k:'phrase',w:r[0],vi:r[1]})));
    });
    const fixes=t.bad&&t.good?[fixVi({bad:t.bad,good:t.good,why:(t.tip||'').replace(/^💡\s*Mẹo:\s*/,'')})]:[];
    return {id:'a'+ti,e:t.e,n:t.n,g:t.g,f:t.f,items,fixes}});
  out('review-advanced-vocabulary.js','A1_REVIEW',{meta:{page:'Review-Advanced-Vocabulary.html',key:'a1-review-adv-v1',icon:'🚀',title:'Ôn luyện Từ vựng nâng cao',sub:'Từ nâng cao, cụm giao tiếp và câu nâng cấp của 37 chủ đề',source:'Advanced-Vocabulary.html',sourceName:'Từ vựng nâng cao theo chủ đề',sourceFile:'vocab-data/advanced-vocabulary.js'},topics});
})();
