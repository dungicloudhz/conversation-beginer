/* Trang ôn luyện từ vựng theo chủ đề (Review-*.html).
   Dữ liệu: window.A1_REVIEW = {meta, topics[]} nạp từ review-data/*.js.
   Tiến độ lưu trong localStorage theo hộp Leitner: đúng → lên 1 hộp, sai → về hộp 0; hộp ≥ 3 = đã thuộc. */
(function(){
var R=window.A1_REVIEW,META=R.meta,TOPICS=R.topics;
var KEY=META.key,MASTER=3;
var $=function(id){return document.getElementById(id)};
function esc(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')}
function shuffle(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}
function rnd(a){return a[Math.floor(Math.random()*a.length)]}

/* ---------- lưu trữ ---------- */
var store={};try{store=JSON.parse(localStorage.getItem(KEY))||{}}catch(e){}
store.s=store.s||{};store.p=store.p||{};
function save(){try{localStorage.setItem(KEY,JSON.stringify(store))}catch(e){}}
function st(id){return store.s[id]||{b:0,c:0,w:0,t:0}}
function mark(id,ok){var s=st(id);if(ok){s.b=Math.min(5,s.b+1);s.c++}else{s.b=0;s.w++}s.t=Date.now();store.s[id]=s;save()}

/* ---------- dữ liệu ---------- */
var KINDS={word:'Từ vựng',phrase:'Mẫu câu',grammar:'Câu ngữ pháp',pattern:'Cấu trúc',upgrade:'Nâng cấp',fix:'Sửa lỗi'};
var all=[],byId={},kindCount={};
TOPICS.forEach(function(t){
  t.all=[];
  t.items.forEach(function(it){it.t=t;all.push(it);byId[it.id]=it;t.all.push(it);kindCount[it.k]=(kindCount[it.k]||0)+1});
  (t.fixes||[]).forEach(function(f,i){var it={id:t.id+'.f'+i,k:'fix',bad:f.bad,good:f.good,goodvi:f.goodvi,why:f.why,w:f.good,vi:f.why,t:t};byId[it.id]=it;t.all.push(it);all.push(it)});
});
var hasFix=all.some(function(x){return x.k==='fix'});
var isSent=function(s){return String(s).replace(/\s*\/\s*/g,'/').trim().split(/\s+/).length>=4};
var bad=function(s){return /\+|_{2,}|…|\.\.\./.test(s)};

/* chuẩn hoá để so đáp án */
var CONTR={"i'm":"i am","you're":"you are","we're":"we are","they're":"they are","it's":"it is","that's":"that is","what's":"what is","there's":"there is","he's":"he is","she's":"she is","don't":"do not","doesn't":"does not","didn't":"did not","can't":"cannot","won't":"will not","isn't":"is not","aren't":"are not","wasn't":"was not","i'll":"i will","i'd":"i would","i've":"i have","let's":"let us","you'll":"you will","haven't":"have not","shouldn't":"should not","couldn't":"could not","wouldn't":"would not"};
function norm(s){
  s=String(s).toLowerCase().replace(/[’‘`]/g,"'").replace(/\([^)]*\)/g,' ').replace(/[.,!?;:"“”…–—]/g,' ').replace(/\s+/g,' ').trim();
  return s.split(' ').map(function(w){return CONTR[w]||w}).join(' ');
}
function alts(w){var a=[w];String(w).split('/').forEach(function(x){x=x.trim();if(x&&a.indexOf(x)<0)a.push(x)});return a}
function lev(a,b){var m=a.length,n=b.length,d=[],i,j;for(i=0;i<=m;i++)d[i]=[i];for(j=1;j<=n;j++)d[0][j]=j;
  for(i=1;i<=m;i++)for(j=1;j<=n;j++)d[i][j]=Math.min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+(a[i-1]===b[j-1]?0:1));return d[m][n]}
/* trả về 2 = đúng, 1 = gần đúng (sai chính tả nhẹ), 0 = sai */
function grade(input,answers){
  var g=norm(input);if(!g)return 0;var best=0;
  answers.forEach(function(a){var n=norm(a);if(!n)return;if(n===g){best=2;return}
    var r=1-lev(n,g)/Math.max(n.length,g.length);if(r>=0.85&&n.length>=4)best=Math.max(best,1)});
  return best;
}

/* tìm phần cần điền trong câu */
var STOP={the:1,a:1,an:1,and:1,but:1,with:1,from:1,that:1,this:1,have:1,your:1,what:1,they:1,there:1,their:1,would:1,could:1,about:1,very:1,really:1,just:1,will:1,been:1,were:1,when:1,where:1,some:1,like:1,into:1,than:1,then:1,them:1,does:1,make:0};
function rx(s){return s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')}
function clozeOf(it){
  if(it._cz!==undefined)return it._cz;
  var cz=null;
  if(it.ex&&!bad(it.ex)){
    var a=alts(it.w).slice(1).length?alts(it.w).slice(1):[it.w];
    for(var i=0;i<a.length&&!cz;i++){
      var core=a[i].replace(/\([^)]*\)/g,'').replace(/[…?!.]/g,'').replace(/^(a|an|the|be|to)\s+/i,'').replace(/\s*(someone|sb|sth|something)\s*$/i,'').trim();
      if(core.length<2)continue;
      var m=new RegExp('(^|[^A-Za-z\'’])('+rx(core).replace(/\s+/g,'\\s+')+'[A-Za-z]*)','i').exec(it.ex);
      if(m){var s=m.index+m[1].length;cz={s:it.ex,a:s,b:s+m[2].length,ans:m[2]}}
    }
  }
  if(!cz){
    var sen=sentOf(it);
    if(sen){
      var re=/[A-Za-z][A-Za-z'’-]*/g,mm,c=[];
      while((mm=re.exec(sen))){var w=mm[0].toLowerCase();if(w.length>=4&&!STOP[w]&&!/['’]/.test(w))c.push({a:mm.index,b:mm.index+mm[0].length,w:mm[0]})}
      if(c.length){c.sort(function(x,y){return y.w.length-x.w.length});var pick=c[Math.floor(Math.random()*Math.min(3,c.length))];cz={s:sen,a:pick.a,b:pick.b,ans:pick.w,auto:1}}
    }
  }
  it._cz=cz;return cz;
}
function sentOf(it){
  if(it.k==='fix')return null;
  if(isSent(it.w)&&!bad(it.w)&&it.w.indexOf('/')<0)return it.w;
  if(it.ex&&isSent(it.ex)&&!bad(it.ex))return it.ex;
  return null;
}
function orderOf(it){var s=sentOf(it);if(!s)return null;var t=s.split(/\s+/);return t.length>=4&&t.length<=12?t:null}

/* ---------- dạng bài ---------- */
var MODES=[
  {id:'mix',i:'🎲',t:'Trộn ngẫu nhiên',d:'Mỗi câu một dạng bài khác nhau. Nên dùng hằng ngày.',ok:function(it){return true},grp:'a',rec:1},
  {id:'flash',i:'🃏',t:'Thẻ ghi nhớ',d:'Xem từ, tự nhớ nghĩa rồi lật thẻ để kiểm tra.',ok:function(it){return it.k!=='fix'}},
  {id:'mcvi',i:'🇻🇳',t:'Chọn nghĩa',d:'Nhìn tiếng Anh, chọn nghĩa tiếng Việt đúng.',ok:function(it){return it.k!=='fix'}},
  {id:'mcen',i:'🇬🇧',t:'Chọn tiếng Anh',d:'Đọc nghĩa tiếng Việt, chọn từ / câu tiếng Anh đúng.',ok:function(it){return it.k!=='fix'}},
  {id:'listen',i:'🎧',t:'Nghe và chọn nghĩa',d:'Chỉ nghe, không nhìn chữ, rồi chọn nghĩa đúng.',ok:function(it){return it.k!=='fix'}},
  {id:'type',i:'⌨️',t:'Gõ từ',d:'Đọc nghĩa tiếng Việt, gõ lại tiếng Anh.',ok:function(it){return it.k!=='fix'&&!bad(it.w)}},
  {id:'cloze',i:'✏️',t:'Điền vào câu',d:'Điền phần còn thiếu trong câu ví dụ.',ok:function(it){return it.k!=='fix'&&!!clozeOf(it)}},
  {id:'order',i:'🧩',t:'Sắp xếp câu',d:'Bấm các từ theo đúng thứ tự để tạo câu.',ok:function(it){return !!orderOf(it)}},
  {id:'match',i:'🔗',t:'Ghép cặp',d:'Ghép 5 cặp tiếng Anh – tiếng Việt mỗi lượt.',ok:function(it){return it.k!=='fix'}},
  {id:'fix',i:'🩹',t:'Sửa câu sai',d:'Chọn câu đúng / tự nhiên hơn và đọc lý do.',ok:function(it){return it.k==='fix'},fix:1},
];
['flash','mcvi','mcen','listen','match'].forEach(function(x){MODES.filter(function(m){return m.id===x})[0].grp='a'});
var MODE={};MODES.forEach(function(m){MODE[m.id]=m;m.grp=m.grp||'b'});
var MIXABLE=['mcvi','mcen','listen','type','cloze','order','fix'];

/* ---------- thiết lập ---------- */
var P=store.p;
P.topics=P.topics||TOPICS.map(function(t){return t.id});
P.kinds=P.kinds||Object.keys(kindCount);
P.mode=P.mode||'mix';if(P.n===undefined)P.n=10;if(P.weak===undefined)P.weak=true;P.auto=false;

function topicStat(t){var m=0,l=0;t.all.forEach(function(it){var s=store.s[it.id];if(!s)return;if(s.b>=MASTER)m++;else l++});return {m:m,l:l,n:t.all.length}}
function pct(t){var s=topicStat(t);return Math.round(s.m*100/s.n)}

function renderHero(){
  document.title=META.title+' – Ôn luyện từ vựng A1';
  $('heroIcon').textContent=META.icon;$('sbIcon').textContent=META.icon;
  $('sbTitle').textContent=META.title;$('h1a').textContent=META.title;$('heroSub').textContent=META.sub+'. Chọn một nút bên dưới để bắt đầu ngay, hoặc tự chọn bài ôn ở phần sau.';
  $('srcLink').href=META.source;$('srcLink').textContent='↩ '+META.sourceName;
  $('srcLink2').href=META.source;$('srcLink2').textContent=META.sourceName;
}
function renderStats(){
  var m=0,need=0;all.forEach(function(it){var s=store.s[it.id];if(!s)return;if(s.b>=MASTER)m++;else if(s.w)need++});
  $('stats').innerHTML='<div class="stat"><b>'+TOPICS.length+'</b>chủ đề</div><div class="stat"><b>'+all.length+'</b>mục để ôn</div><div class="stat g"><b>'+m+'</b>đã thuộc</div><div class="stat r"><b>'+need+'</b>cần ôn lại</div>';
  var p=Math.round(m*100/all.length);$('pbar').style.width=p+'%';$('sbCap').textContent='Đã thuộc '+m+'/'+all.length+' ('+p+'%)';
  var wl=weakList().length;$('qWeak').disabled=!wl;$('qWeakSub').textContent=wl?wl+' mục bạn từng trả lời sai, ôn 20 mục khó nhất':'Chưa có mục nào bị sai';$('weakBadge').textContent=wl||'';
}
function renderSide(){
  var h='',g='';
  TOPICS.forEach(function(t){
    if(t.g!==g){g=t.g;h+='<div class="nav-label">'+esc(g.replace(/^📌\s*/,''))+'</div>'}
    var p=pct(t);h+='<button class="nav-link" data-only="'+t.id+'"><span>'+t.e+'</span><span>'+esc(t.n)+'</span><span class="pc'+(p>=80?' ok':'')+'">'+p+'%</span></button>';
  });
  $('sbTopics').innerHTML=h;
}
function renderChips(){
  var h='',g='';
  TOPICS.forEach(function(t){
    if(t.g!==g){g=t.g;h+='<div class="grp-h">'+esc(g.replace(/^📌\s*/,''))+' <button data-grp="'+esc(g)+'">chọn nhóm này</button></div>'}
    var p=pct(t),on=P.topics.indexOf(t.id)>=0;
    h+='<button class="chip'+(on?' on':'')+'" data-t="'+t.id+'" aria-pressed="'+on+'"><span class="ce">'+t.e+'</span><span class="cn">'+esc(t.n)+'</span><span class="cp'+(p>=80?' ok':'')+'">'+p+'%</span></button>';
  });
  $('chips').innerHTML=h;
  var n=P.topics.length,names=TOPICS.filter(function(t){return P.topics.indexOf(t.id)>=0}).map(function(t){return t.e+' '+t.n});
  $('topicSum').innerHTML=!n?'<span style="color:var(--au)">Chưa chọn chủ đề nào</span>':n===TOPICS.length?'Đang chọn: <b>tất cả '+n+' chủ đề</b>':'Đang chọn <b>'+n+' chủ đề</b>: '+esc(names.slice(0,3).join(', '))+(n>3?' và '+(n-3)+' chủ đề khác':'');
  var groups=[];TOPICS.forEach(function(t){if(groups.indexOf(t.g)<0)groups.push(t.g)});
  var curG=groups.filter(function(g){var ids=TOPICS.filter(function(t){return t.g===g}).map(function(t){return t.id});return ids.length===n&&ids.every(function(i){return P.topics.indexOf(i)>=0})})[0]||'';
  $('grpSel').innerHTML='<option value="">Chọn theo nhóm…</option>'+groups.map(function(g){return '<option value="'+esc(g)+'"'+(g===curG?' selected':'')+'>'+esc(g.replace(/^📌\s*/,''))+'</option>'}).join('');
  $('kinds').innerHTML=Object.keys(KINDS).filter(function(k){return kindCount[k]}).map(function(k){
    var on=P.kinds.indexOf(k)>=0;return '<button class="kind'+(on?' on':'')+'" data-k="'+k+'" aria-pressed="'+on+'">'+KINDS[k]+' <small>'+kindCount[k]+'</small></button>'}).join('');
  $('kindsRow').classList.toggle('hidden',Object.keys(kindCount).length<2);
  renderModes();
}
function pool(modeId){
  var m=MODE[modeId];
  return all.filter(function(it){
    if(P.topics.indexOf(it.t.id)<0)return false;
    if(it.k==='fix'){if(!(m.fix||modeId==='mix'))return false}
    else if(P.kinds.indexOf(it.k)<0||m.fix)return false;
    if(modeId==='mix')return it.k==='fix'||MIXABLE.some(function(x){return x!=='fix'&&MODE[x].ok(it)});
    return m.ok(it);
  });
}
function renderModes(){
  ['a','b'].forEach(function(gp){
    $(gp==='a'?'modesA':'modesB').innerHTML=MODES.filter(function(m){return m.grp===gp&&(!m.fix||hasFix)}).map(function(m){
      var n=pool(m.id).length;
      return '<button class="mode'+(P.mode===m.id?' on':'')+'" data-m="'+m.id+'"'+(n?'':' disabled')+' aria-pressed="'+(P.mode===m.id)+'">'+(m.rec?'<span class="rec">NÊN DÙNG</span>':'')+'<span class="mi">'+m.i+'</span><span><span class="mt">'+m.t+'</span><span class="md">'+m.d+'</span></span></button>'}).join('');
  });
  [].forEach.call(document.querySelectorAll('#cnt button'),function(b){b.classList.toggle('on',+b.dataset.n===P.n)});
  $('weakTg').checked=!!P.weak;
  var n=pool(P.mode).length,take=Math.min(n,P.n||n),m=MODE[P.mode];
  var tp=P.topics.length===TOPICS.length?'tất cả chủ đề':P.topics.length+' chủ đề';
  $('sbSum').innerHTML=n?'<b>'+m.i+' '+m.t+'</b> · '+tp+' · <b>'+(P.mode==='match'?Math.ceil(take/5)+' lượt ghép':take+' câu')+'</b>':'<span class="warn">⚠ Không có mục nào phù hợp – hãy chọn chủ đề'+(P.topics.length?' khác hoặc đổi dạng bài':'')+'.</span>';
  $('startBtn').disabled=!n;
}
function refreshAll(){renderStats();renderSide();renderChips();renderProgress();renderWeak()}

/* ---------- màn hình & tab ---------- */
var TAB='custom';
var VIEW='home';
function showView(v,noScroll){
  VIEW=v;var inStage=v!=='home';
  $('stage').classList.toggle('hidden',!inStage);$('quiz').classList.toggle('hidden',v!=='quiz');$('result').classList.toggle('hidden',v!=='result');
  $('setupArea').classList.toggle('hidden',inStage);
  var sb=!inStage&&TAB==='custom';document.body.classList.toggle('has-sb',sb);$('startbar').classList.toggle('hidden',!sb);
  if(noScroll)return;
  var el=inStage?$('stage'):$('setupArea'),y=el.getBoundingClientRect().top+window.pageYOffset-14;
  if(Math.abs(window.pageYOffset-y)>4)window.scrollTo({top:Math.max(0,y),behavior:'smooth'});
}
function setTab(t){TAB=t;[].forEach.call(document.querySelectorAll('.tab'),function(b){var on=b.dataset.tab===t;b.classList.toggle('on',on);b.setAttribute('aria-selected',on)});
  ['custom','progress','weak'].forEach(function(x){$('tab-'+x).classList.toggle('hidden',x!==t)});
  var sb=VIEW==='home'&&t==='custom';document.body.classList.toggle('has-sb',sb);$('startbar').classList.toggle('hidden',!sb);}
function quickPool(mode){var p=pool(mode);if(!p.length){P.topics=TOPICS.map(function(t){return t.id});save();renderChips();p=pool(mode)}return p}

/* ---------- phiên ôn ---------- */
var S=null;
function pickItems(list,n){
  list=shuffle(list);
  if(P.weak)list.sort(function(a,b){var x=st(a.id),y=st(b.id);return (x.b-y.b)||(y.w-x.w)||(x.t-y.t)});
  return n?list.slice(0,n):list;
}
function start(modeId,items){
  var q=[];
  if(modeId==='match'){for(var i=0;i<items.length;i+=5){var g=items.slice(i,i+5);if(g.length>=2)q.push({m:'match',g:g})}}
  else items.forEach(function(it){
    var m=modeId;
    if(m==='mix'){if(it.k==='fix')m='fix';else{var c=MIXABLE.filter(function(x){return x!=='fix'&&MODE[x].ok(it)});m=rnd(c)}}
    q.push({m:m,it:it});
  });
  if(!q.length)return;
  S={mode:modeId,q:q,i:0,ok:0,no:0,wrong:[]};
  showView('quiz');
  $('qzMode').textContent=MODE[modeId].i+' '+MODE[modeId].t;
  renderQ();
}
function startFromSetup(){var n=P.n||0,list=pool(P.mode);start(P.mode,pickItems(list,P.mode==='match'?n:n))}

var cur=null;
function head(it,ask){return '<div class="qz-topic">'+it.t.e+' '+esc(it.t.n)+' · '+KINDS[it.k]+'</div><div class="qz-ask">'+ask+'</div>'}
/* nghĩa câu ví dụ: ẩn sẵn, bấm nút mới hiện */
function exviHtml(vi){return vi?'<span class="exvi-wrap"><button type="button" class="exvi-btn" data-exvi aria-expanded="false">👁 Xem nghĩa câu</button><span class="exvi" hidden>'+esc(vi)+'</span></span>':''}
function ipaHtml(it){return it.ipa?'<div class="ipa">'+esc(it.ipa)+'</div>':''}
function enHtml(it,cls){return '<div class="qz-q '+(cls||'')+(isSent(it.w)?' sent':'')+'"><span class="say" data-say="'+esc(it.w)+'">'+esc(it.w)+'</span></div>'}
function distract(it,field,k){
  var key=function(x){return norm(x[field])},me=key(it),seen={},out=[];seen[me]=1;
  var same=shuffle(it.t.all.filter(function(x){return x.k!=='fix'&&x!==it&&isSent(x.w)===isSent(it.w)}));
  var rest=shuffle(all.filter(function(x){return x.k!=='fix'&&x.t!==it.t&&isSent(x.w)===isSent(it.w)}));
  var any=shuffle(all.filter(function(x){return x.k!=='fix'&&x!==it}));
  same.concat(rest,any).forEach(function(x){var v=key(x);if(out.length<k&&!seen[v]){seen[v]=1;out.push(x)}});
  return out;
}
function optsHtml(list,field){return '<div class="opts">'+list.map(function(x,i){return '<button class="opt" data-i="'+i+'"><span class="k">'+(i+1)+'</span><span>'+esc(x[field])+'</span></button>'}).join('')+'</div>'}

function renderQ(){
  var e=S.q[S.i];cur={e:e,done:false};
  topbar();
  $('qzBarIn').style.width=(S.i*100/S.q.length)+'%';
  var it=e.it,h='',foot='<span class="kb"></span>';
  if(e.m==='flash'){
    h=head(it,'Nhìn từ, tự nhớ nghĩa rồi bấm thẻ để lật (phím Space).')+
      '<div class="flash" id="flash"><div class="flash-in"><div class="flash-f">'+enHtml(it)+ipaHtml(it)+'<div class="flash-tip">Bấm để lật thẻ</div></div>'+
      '<div class="flash-b"><div class="flash-vi">'+esc(it.vi)+'</div>'+(it.ex?'<div class="flash-ex"><span class="say" data-say="'+esc(it.ex)+'">'+esc(it.ex)+'</span>'+exviHtml(it.exvi)+'</div>':'')+'</div></div></div>'+
      '<div class="fb" id="fb"></div>';
    foot='<span class="kb">Phím: Space lật thẻ · 1 chưa nhớ · 2 nhớ rồi</span><button class="btn red" data-fl="0" disabled>😕 Chưa nhớ</button><button class="btn alt" data-fl="1" disabled>😊 Nhớ rồi</button>';
    setTimeout(function(){speak(it.w)},150);
  }else if(e.m==='mcvi'||e.m==='mcen'||e.m==='listen'){
    var field=e.m==='mcen'?'w':'vi',opts=shuffle([it].concat(distract(it,field,3)));cur.opts=opts;cur.field=field;
    if(e.m==='mcvi')h=head(it,'Chọn nghĩa đúng của:')+enHtml(it)+ipaHtml(it);
    else if(e.m==='mcen')h=head(it,'Chọn tiếng Anh đúng cho:')+'<div class="qz-q vi">'+esc(it.vi)+'</div>';
    else h=head(it,'Nghe rồi chọn nghĩa đúng (chữ được ẩn):')+'<button class="btn listen-big" data-act="replay">🔊 Nghe lại</button> <button class="btn ghost sm" data-act="slow">🐢 Đọc chậm</button>';
    h+=optsHtml(opts,field)+'<div class="fb" id="fb"></div>';
    foot='<span class="kb">Phím: 1–4 chọn đáp án · Enter sang câu tiếp</span><button class="btn alt hidden" id="nextBtn">Câu tiếp →</button>';
    if(e.m!=='mcen')setTimeout(function(){speak(it.w)},200);
  }else if(e.m==='type'){
    var first=it.w.replace(/^[^A-Za-z]+/,'').charAt(0);
    h=head(it,'Gõ tiếng Anh cho nghĩa sau:')+'<div class="qz-q vi">'+esc(it.vi)+'</div>'+
      '<div class="hint">Gợi ý: bắt đầu bằng chữ <b>'+esc(first)+'</b> · '+it.w.split(/\s+/).length+' từ'+(it.w.indexOf('/')>=0?' · có nhiều cách nói, gõ một cách là đủ':'')+'</div>'+
      '<div class="ans-row"><input type="text" id="ans" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Gõ câu trả lời rồi bấm Enter" aria-label="Câu trả lời"><button class="btn" data-act="check">Kiểm tra</button><button class="btn ghost" data-act="giveup">Không biết</button></div><div class="fb" id="fb"></div>';
    foot='<span class="kb">Enter để kiểm tra · Enter lần nữa sang câu tiếp</span><button class="btn alt hidden" id="nextBtn">Câu tiếp →</button>';
  }else if(e.m==='cloze'){
    var cz=clozeOf(it);cur.cz=cz;
    h=head(it,'Điền phần còn thiếu vào câu:')+'<div class="cloze-s">'+esc(cz.s.slice(0,cz.a))+'<span class="gap">?</span>'+esc(cz.s.slice(cz.b))+'</div>'+
      '<div class="hint">'+(cz.s===it.w?'':'Nghĩa của từ: <b>'+esc(it.vi)+'</b> · ')+cz.ans.length+' ký tự, bắt đầu bằng <b>'+esc(cz.ans.charAt(0))+'</b>'+exviHtml(cz.s===it.w?it.vi:cz.s===it.ex?it.exvi:'')+'</div>'+
      '<div class="ans-row"><input type="text" id="ans" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Phần còn thiếu" aria-label="Phần còn thiếu"><button class="btn" data-act="check">Kiểm tra</button><button class="btn ghost" data-act="giveup">Không biết</button></div><div class="fb" id="fb"></div>';
    foot='<span class="kb">Enter để kiểm tra · Enter lần nữa sang câu tiếp</span><button class="btn alt hidden" id="nextBtn">Câu tiếp →</button>';
  }else if(e.m==='order'){
    var toks=orderOf(it),sh=shuffle(toks.map(function(t,i){return {t:t,i:i}}));
    for(var tries=0;tries<5&&sh.map(function(x){return x.t}).join(' ')===toks.join(' ');tries++)sh=shuffle(sh);
    cur.toks=toks;cur.built=[];
    var isEx=it.ex&&sentOf(it)===it.ex;
    h=head(it,'Sắp xếp thành câu đúng. '+(isEx?'Đây là câu ví dụ của <b style="color:var(--text)">“'+esc(it.w)+'”</b> ('+esc(it.vi)+')'+exviHtml(it.exvi):exviHtml(it.vi)))+
      '<div class="order-built" id="built" aria-label="Câu của bạn"></div><div class="order-pool" id="opool">'+sh.map(function(x,k){return '<button class="tok" data-o="'+k+'">'+esc(x.t)+'</button>'}).join('')+'</div>'+
      '<div class="ans-row"><button class="btn ghost sm" data-act="undo">↶ Bỏ từ cuối</button><button class="btn ghost sm" data-act="clear">Xoá hết</button><button class="btn" data-act="check">Kiểm tra</button><button class="btn ghost" data-act="giveup">Không biết</button></div><div class="fb" id="fb"></div>';
    cur.sh=sh;
    foot='<span class="kb">Bấm từ để thêm, bấm từ trong khung để bỏ</span><button class="btn alt hidden" id="nextBtn">Câu tiếp →</button>';
  }else if(e.m==='fix'){
    var two=shuffle([{w:it.good,ok:1},{w:it.bad,ok:0}]);cur.opts=two;
    h=head(it,'Câu nào đúng / tự nhiên hơn?'+exviHtml(it.goodvi))+'<div class="opts" style="grid-template-columns:1fr">'+two.map(function(x,i){return '<button class="opt" data-i="'+i+'"><span class="k">'+(i+1)+'</span><span>'+esc(x.w)+'</span></button>'}).join('')+'</div><div class="fb" id="fb"></div>';
    foot='<span class="kb">Phím: 1–2 chọn · Enter sang câu tiếp</span><button class="btn alt hidden" id="nextBtn">Câu tiếp →</button>';
  }else if(e.m==='match'){
    var g=e.g;cur.left=shuffle(g);cur.right=shuffle(g);cur.sel=null;cur.left_done=0;cur.miss={};
    h='<div class="qz-topic">Ghép cặp · '+g.length+' mục</div><div class="qz-ask">Bấm một mục tiếng Anh, rồi bấm nghĩa tiếng Việt tương ứng.</div>'+
      '<div class="match"><div class="match-col">'+cur.left.map(function(x){return '<button class="mt-i" data-l="'+x.id+'">'+esc(x.w)+'</button>'}).join('')+'</div>'+
      '<div class="match-col">'+cur.right.map(function(x){return '<button class="mt-i" data-r="'+x.id+'">'+esc(x.vi)+'</button>'}).join('')+'</div></div><div class="fb" id="fb"></div>';
    foot='<span class="kb">Ghép đúng hết để sang lượt tiếp</span><button class="btn alt hidden" id="nextBtn">Lượt tiếp →</button>';
  }
  $('qzBody').innerHTML=h+'<div class="qz-foot">'+foot+'</div>';
  var a=$('ans');if(a)a.focus();
}
function fbHtml(it,state,title,extra){
  var h='<div class="fb-h">'+title+'</div>';
  if(it.k==='fix'){
    h+='<div class="fb-w">✔ <span class="say" data-say="'+esc(it.good)+'">'+esc(it.good)+'</span>'+exviHtml(it.goodvi)+'</div><div class="fb-vi">✘ '+esc(it.bad)+'</div>'+(it.why?'<div class="fb-g"><b>VÌ SAO</b>'+esc(it.why)+'</div>':'');
  }else{
    h+=(extra||'')+'<div class="fb-w"><span class="say" data-say="'+esc(it.w)+'">'+esc(it.w)+'</span></div>'+ipaHtml(it)+'<div class="fb-vi">'+esc(it.vi)+'</div>'+
      (it.ex?'<div class="fb-ex">Ví dụ: <span class="say" data-say="'+esc(it.ex)+'">'+esc(it.ex)+'</span>'+exviHtml(it.exvi)+'</div>':'')+
      (it.g?'<div class="fb-g"><b>GHI CHÚ</b>'+esc(it.g)+'</div>':'');
  }
  var fb=$('fb');fb.className='fb show '+state;fb.innerHTML=h;
}
function finish(it,ok,noAuto){
  if(cur.done)return;cur.done=true;
  if(it){mark(it.id,ok);if(ok)S.ok++;else{S.no++;S.wrong.push(it)}}
  S.q[S.i].r=ok?1:0;topbar();
  var nb=$('nextBtn');if(nb){nb.classList.remove('hidden');nb.focus()}
}
function topbar(){
  $('qzCount').textContent=(S.q[0].m==='match'?'Lượt ':'Câu ')+Math.min(S.i+1,S.q.length)+'/'+S.q.length;
  $('qzScore').innerHTML=S.q.length<=30?'<span class="dots">'+S.q.map(function(x,i){return '<i class="'+(x.r===1?'ok':x.r===0?'no':i===S.i?'cur':'')+'"></i>'}).join('')+'</span>':'Đúng <b>'+S.ok+'</b> · Sai <i>'+S.no+'</i>';
}
function next(){S.i++;if(S.i>=S.q.length)showResult();else renderQ()}

function answerOpt(i){
  if(cur.done)return;var e=cur.e,it=e.it,b=document.querySelectorAll('#qzBody .opt');
  if(e.m==='fix'){
    var ok=!!cur.opts[i].ok;b.forEach(function(x,k){x.disabled=true;if(cur.opts[k].ok)x.classList.add('ok');else if(k===i)x.classList.add('no')});
    fbHtml(it,ok?'ok':'no',ok?'✔ Chính xác!':'✘ Chưa đúng. Câu đúng là:');finish(it,ok);if(ok)speak(it.good);return;
  }
  var ok2=cur.opts[i]===it;
  b.forEach(function(x,k){x.disabled=true;if(cur.opts[k]===it)x.classList.add('ok');else if(k===i)x.classList.add('no');else x.classList.add('dim')});
  var wrongPick=!ok2?'<div class="fb-vi" style="margin-bottom:6px">Bạn chọn: “'+esc(cur.opts[i][cur.field])+'”'+(cur.opts[i].w!==it.w?' = <b>'+esc(cur.field==='vi'?cur.opts[i].w:cur.opts[i].vi)+'</b>':'')+'</div>':'';
  fbHtml(it,ok2?'ok':'no',ok2?'✔ Chính xác!':'✘ Chưa đúng.',wrongPick);finish(it,ok2);
  if(e.m==='mcen'||e.m==='listen')speak(it.w);
}
function checkTyped(giveup){
  if(cur.done){next();return}
  var e=cur.e,it=e.it,inp=$('ans'),v=giveup?'':inp.value;
  if(!giveup&&!v.trim()){inp.focus();return}
  var answers=e.m==='cloze'?[cur.cz.ans]:alts(it.w),g=giveup?0:grade(v,answers);
  if(e.m==='cloze'&&!g&&!cur.cz.auto)g=Math.max(g,grade(v,alts(it.w).map(function(x){return x.replace(/^(a|an|the|be|to)\s+/i,'')})));
  inp.className=g?'ok':'no';inp.readOnly=true;
  document.querySelectorAll('#qzBody .ans-row .btn').forEach(function(b){b.disabled=true});
  var extra=e.m==='cloze'?'<div style="margin-bottom:6px">Đáp án: <b>'+esc(cur.cz.ans)+'</b> → <span class="say" data-say="'+esc(cur.cz.s)+'">'+esc(cur.cz.s)+'</span></div>':'';
  if(g===2)fbHtml(it,'ok','✔ Chính xác!',extra);
  else if(g===1)fbHtml(it,'mid','≈ Gần đúng – chú ý chính tả:',extra);
  else fbHtml(it,'no',giveup?'Đáp án là:':'✘ Chưa đúng. Đáp án là:',extra);
  if(e.m==='cloze'){var gap=$('qzBody').querySelector('.gap');if(gap)gap.textContent=cur.cz.ans}
  finish(it,g>0,g===1);speak(e.m==='cloze'?cur.cz.s:it.w);
}
function orderUI(){
  $('built').innerHTML=cur.built.map(function(k,j){return '<button class="tok" data-b="'+j+'">'+esc(cur.sh[k].t)+'</button>'}).join('');
  document.querySelectorAll('#opool .tok').forEach(function(b){b.classList.toggle('used',cur.built.indexOf(+b.dataset.o)>=0)});
}
function checkOrder(giveup){
  if(cur.done){next();return}
  var it=cur.e.it,got=cur.built.map(function(k){return cur.sh[k].t}).join(' '),want=cur.toks.join(' ');
  if(!giveup&&cur.built.length<cur.toks.length){$('built').classList.add('no');setTimeout(function(){var b=$('built');if(b)b.classList.remove('no')},500);return}
  var ok=!giveup&&norm(got)===norm(want);
  $('built').classList.add(ok?'ok':'no');
  document.querySelectorAll('#qzBody .tok,#qzBody .ans-row .btn').forEach(function(b){b.disabled=true});
  var extra='<div style="margin-bottom:6px">Câu đúng: <span class="say" data-say="'+esc(want)+'"><b>'+esc(want)+'</b></span></div>';
  fbHtml(it,ok?'ok':'no',ok?'✔ Chính xác!':'✘ Chưa đúng.',extra);finish(it,ok);speak(want);
}
function matchClick(btn){
  if(btn.classList.contains('ok'))return;
  if(btn.dataset.l){document.querySelectorAll('.mt-i[data-l]').forEach(function(b){b.classList.remove('sel')});btn.classList.add('sel');cur.sel=btn.dataset.l;speak(byId[cur.sel].w);return}
  if(!cur.sel)return;
  var L=document.querySelector('.mt-i[data-l="'+cur.sel+'"]'),id=btn.dataset.r;
  if(id===cur.sel){
    L.classList.remove('sel');L.classList.add('ok');btn.classList.add('ok');L.disabled=btn.disabled=true;
    var it=byId[id];mark(id,!cur.miss[id]);if(cur.miss[id]){S.no++;S.wrong.push(it)}else S.ok++;
    cur.sel=null;cur.left_done++;
    if(cur.left_done===cur.e.g.length){S.q[S.i].r=Object.keys(cur.miss).length?0:1;topbar();var fb=$('fb');fb.className='fb show ok';fb.innerHTML='<div class="fb-h">✔ Ghép xong lượt này!</div>'+cur.e.g.map(function(x){return '<div><span class="say" data-say="'+esc(x.w)+'"><b>'+esc(x.w)+'</b></span> – <span class="fb-vi">'+esc(x.vi)+'</span></div>'}).join('');cur.done=true;var nb=$('nextBtn');nb.classList.remove('hidden');nb.focus()}
  }else{
    cur.miss[cur.sel]=1;btn.classList.add('no');setTimeout(function(){btn.classList.remove('no')},450);
  }
}
function flashAnswer(ok){if(cur.done)return;var it=cur.e.it;cur.done=true;mark(it.id,ok);S.q[S.i].r=ok?1:0;if(ok)S.ok++;else{S.no++;S.wrong.push(it)}next()}
function flip(){var f=$('flash');if(!f)return;f.classList.toggle('flip');document.querySelectorAll('[data-fl]').forEach(function(b){b.disabled=false})}

function showResult(){
  $('qzBarIn').style.width='100%';
  showView('result');
  var tot=S.ok+S.no,p=tot?Math.round(S.ok*100/tot):0;
  var emo=p>=90?'🎉':p>=70?'👍':p>=50?'💪':'📚',msg=p>=90?'Xuất sắc! Bạn nắm rất chắc phần này.':p>=70?'Tốt lắm! Ôn lại vài mục sai là bạn thuộc hết.':p>=50?'Khá ổn. Hãy ôn lại các mục sai ngay bây giờ.':'Cần ôn thêm. Mở trang học để xem lại, rồi quay lại luyện tiếp.';
  var uniq=[],seen={};S.wrong.forEach(function(x){if(!seen[x.id]){seen[x.id]=1;uniq.push(x)}});
  $('resBody').innerHTML='<div class="res-ring"><div class="res-emoji">'+emo+'</div><div><div class="res-score">'+S.ok+'<small> / '+tot+' đúng ('+p+'%)</small></div><div class="res-msg" style="margin:4px 0 0">'+msg+'</div></div></div>'+
    (uniq.length?'<div class="step">CÁC MỤC CẦN ÔN LẠI ('+uniq.length+')</div><div class="wl">'+uniq.map(wlItem).join('')+'</div>':'<div class="empty">Không sai câu nào. Tuyệt vời!</div>');
  $('retryWrong').classList.toggle('hidden',!uniq.length);S.uniq=uniq;
  refreshAll();
}
function wlItem(x){var s=st(x.id);return '<div class="wl-i"><span class="w">'+(x.k==='fix'?'✔ '+esc(x.good):'<span class="say" data-say="'+esc(x.w)+'">'+esc(x.w)+'</span>')+'</span><span class="v">'+esc(x.k==='fix'?'✘ '+x.bad:x.vi)+'</span><span class="t">'+x.t.e+' '+esc(x.t.n)+'</span>'+(s.w?'<span class="n">sai '+s.w+' lần</span>':'')+'</div>'}

/* ---------- tiến độ & từ hay sai ---------- */
function renderProgress(){
  $('ptbody').innerHTML=TOPICS.map(function(t){var s=topicStat(t),a=s.m*100/s.n,b=s.l*100/s.n;
    return '<tr><td>'+t.e+' '+esc(t.n)+'</td><td class="hm"><div class="pbar"><div class="a" style="width:'+a+'%"></div><div class="b" style="width:'+b+'%"></div></div></td><td class="pnum">'+s.m+' / '+s.n+'</td><td><button class="btn sm" data-only="'+t.id+'">Ôn</button></td></tr>'}).join('');
}
function weakList(){return all.filter(function(it){var s=store.s[it.id];return s&&s.w>0&&s.b<MASTER}).sort(function(a,b){return st(b.id).w-st(a.id).w||st(a.id).b-st(b.id).b})}
function renderWeak(){
  var w=weakList();
  $('weakList').innerHTML=w.length?'<div class="wl">'+w.slice(0,40).map(wlItem).join('')+'</div>'+(w.length>40?'<div class="hint">… và '+(w.length-40)+' mục khác.</div>':''):'<div class="empty">Chưa có mục nào bị sai. Hãy làm vài lượt ôn, các mục bạn trả lời sai sẽ hiện ở đây.</div>';
  $('weakGo').disabled=!w.length;$('weakGo').textContent='🎲 Ôn '+Math.min(w.length,20)+' mục hay sai nhất';
}
function onlyTopic(id){P.topics=[id];save();renderChips();start('mix',pickItems(pool('mix'),10))}

/* ---------- âm thanh ---------- */
var synth=window.speechSynthesis,AU=store.p.au||{lang:'en-GB',rate:.85};
function speak(text,slow){
  if(!synth||!text)return;synth.cancel();
  var u=new SpeechSynthesisUtterance(String(text).replace(/\([^)]*\)/g,' ').replace(/…/g,' ').replace(/\s\/\s/g,', '));
  u.lang=AU.lang;u.rate=slow?.6:AU.rate;
  var v=(synth.getVoices()||[]).filter(function(x){return x.lang&&x.lang.replace('_','-').indexOf(AU.lang)===0});if(v.length)u.voice=v[0];
  synth.speak(u);
}
function renderAudio(){$('auLbl').textContent=(AU.lang==='en-US'?'US':'UK')+' · '+(AU.rate<.8?'Chậm':AU.rate>.9?'Nhanh':'Vừa');[].forEach.call(document.querySelectorAll('.audio [data-a]'),function(b){b.classList.toggle('on',b.dataset.a===AU.lang)});[].forEach.call(document.querySelectorAll('.audio [data-r]'),function(b){b.classList.toggle('on',+b.dataset.r===AU.rate)})}

/* ---------- sự kiện ---------- */
document.addEventListener('click',function(ev){
  var t=ev.target,b;
  if((b=t.closest('[data-exvi]'))){var v=b.nextElementSibling,op=v.hidden;v.hidden=!op;b.setAttribute('aria-expanded',op);b.textContent=op?'🙈 Ẩn nghĩa câu':'👁 Xem nghĩa câu';var an=$('ans');if(an&&!cur.done)an.focus();return}
  if((b=t.closest('.say'))){speak(b.dataset.say||b.textContent);return}
  if((b=t.closest('[data-only]'))){onlyTopic(b.dataset.only);return}
  if((b=t.closest('.chip'))){var id=b.dataset.t,i=P.topics.indexOf(id);if(i>=0)P.topics.splice(i,1);else P.topics.push(id);save();renderChips();return}
  if((b=t.closest('[data-grp]'))){var g=b.dataset.grp;P.topics=TOPICS.filter(function(x){return x.g===g}).map(function(x){return x.id});save();renderChips();return}
  if((b=t.closest('.kind'))){var k=b.dataset.k,j=P.kinds.indexOf(k);if(j>=0)P.kinds.splice(j,1);else P.kinds.push(k);save();renderChips();return}
  if((b=t.closest('.mode'))){P.mode=b.dataset.m;save();renderModes();return}
  if((b=t.closest('.tab'))){setTab(b.dataset.tab);return}
  if((b=t.closest('#auTg'))){var pop=$('auPop'),open=pop.classList.toggle('hidden');b.setAttribute('aria-expanded',!open);return}
  if(!t.closest('#audio'))$('auPop').classList.add('hidden');
  if((b=t.closest('#cnt button'))){P.n=+b.dataset.n;save();renderModes();return}
  if((b=t.closest('.audio [data-a]'))){AU.lang=b.dataset.a;store.p.au=AU;save();renderAudio();return}
  if((b=t.closest('.audio [data-r]'))){AU.rate=+b.dataset.r;store.p.au=AU;save();renderAudio();return}
  if(!S||$('quiz').classList.contains('hidden'))return;
  if((b=t.closest('#qzBody .opt'))){answerOpt(+b.dataset.i);return}
  if((b=t.closest('#flash'))){flip();return}
  if((b=t.closest('[data-fl]'))){flashAnswer(b.dataset.fl==='1');return}
  if((b=t.closest('#nextBtn'))){next();return}
  if((b=t.closest('.mt-i'))){matchClick(b);return}
  if((b=t.closest('#opool .tok'))){if(cur.done)return;var o=+b.dataset.o;if(cur.built.indexOf(o)<0){cur.built.push(o);orderUI()}return}
  if((b=t.closest('#built .tok'))){if(cur.done)return;cur.built.splice(+b.dataset.b,1);orderUI();return}
  if((b=t.closest('[data-act]'))){var a=b.dataset.act,e=cur.e;
    if(a==='replay')speak(e.it.w);else if(a==='slow')speak(e.it.w,true);
    else if(a==='undo'){cur.built.pop();orderUI()}else if(a==='clear'){cur.built=[];orderUI()}
    else if(a==='check'){if(e.m==='order')checkOrder();else checkTyped()}
    else if(a==='giveup'){if(e.m==='order')checkOrder(true);else checkTyped(true)}
  }
});
document.addEventListener('keydown',function(ev){
  if(!S||$('quiz').classList.contains('hidden'))return;
  var e=cur&&cur.e;if(!e)return;
  if(ev.target.id==='ans'){if(ev.key==='Enter'){ev.preventDefault();checkTyped()}return}
  if(ev.target.tagName==='INPUT'||ev.target.tagName==='SELECT')return;
  if(ev.target.hasAttribute&&ev.target.hasAttribute('data-exvi')&&(ev.key==='Enter'||ev.key===' '))return;
  if(e.m==='flash'){if(ev.key===' '){ev.preventDefault();flip()}else if(ev.key==='1'&&!document.querySelector('[data-fl]').disabled)flashAnswer(false);else if(ev.key==='2'&&!document.querySelector('[data-fl]').disabled)flashAnswer(true);return}
  if(ev.key==='Enter'){if(cur.done){ev.preventDefault();next()}else if(e.m==='order'){ev.preventDefault();checkOrder()}return}
  var n=parseInt(ev.key,10);if(n>=1&&n<=4&&document.querySelectorAll('#qzBody .opt')[n-1])answerOpt(n-1);
});
$('startBtn').onclick=startFromSetup;
$('qMix').onclick=function(){var w=P.weak;P.weak=true;var it=pickItems(quickPool('mix'),10);P.weak=w;start('mix',it)};
$('qWeak').onclick=function(){start('mix',shuffle(weakList().slice(0,20)))};
$('qFlash').onclick=function(){start('flash',pickItems(quickPool('flash'),20))};
$('grpSel').onchange=function(){if(!this.value)return;var g=this.value;P.topics=TOPICS.filter(function(x){return x.g===g}).map(function(x){return x.id});save();renderChips()};
$('pickTopics').onclick=function(){var w=$('chipsWrap'),open=w.classList.toggle('hidden');this.setAttribute('aria-expanded',!open);this.textContent=open?'Chọn từng chủ đề ▾':'Thu gọn ▴'};
$('allTopics').onclick=function(){P.topics=TOPICS.map(function(t){return t.id});save();renderChips()};
$('noTopics').onclick=function(){P.topics=[];save();renderChips()};
$('weakTg').onchange=function(){P.weak=this.checked;save()};
$('quitBtn').onclick=function(){if(S&&S.ok+S.no>0)showResult();else showView('home')};
$('retryWrong').onclick=function(){var m=S.mode==='match'||S.mode==='flash'||S.mode==='fix'?S.mode:'mix';start(m,shuffle(S.uniq))};
$('again').onclick=startFromSetup;
$('toSetup').onclick=function(){showView('home')};
$('weakGo').onclick=function(){start('mix',shuffle(weakList().slice(0,20)))};
$('resetBtn').onclick=function(){if(confirm('Xoá toàn bộ tiến độ ôn luyện của trang này?')){store.s={};save();refreshAll()}};
$('ipaTg').onchange=function(){document.body.classList.toggle('no-ipa',!this.checked);P.ipa=this.checked;save()};
if(P.ipa===false){$('ipaTg').checked=false;document.body.classList.add('no-ipa')}

renderHero();refreshAll();renderAudio();setTab('custom');showView('home',true);
if(synth&&synth.onvoiceschanged!==undefined)synth.onvoiceschanged=function(){};
window.A1_REVIEW_DEBUG={setTab:setTab,showView:showView,cur:function(){return cur},S:function(){return S},start:start,pool:pool,byId:byId,all:all,P:P,clozeOf:clozeOf,orderOf:orderOf,grade:grade};
})();
