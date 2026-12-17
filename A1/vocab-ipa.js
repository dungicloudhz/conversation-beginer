/* Tra phiên âm IPA cho các trang từ vựng (Master-Vocabulary, Advanced-Vocabulary).
   Dùng chung bảng vocab-data/master-cheat-sheet-ipa.js (window.A1_IPA).
   A1_ipa("Hello / Hi") → "/həˈloʊ/ · /haɪ/" ; trả về "" nếu có từ chưa có trong bảng. */
(function(){
var T=window.A1_IPA||{word:{},phrase:{},letter:{}},W=T.word,PH=T.phrase||{},L=T.letter||{};
function inner(v){return v.replace(/^\s*\/|\/\s*$/g,'')}
var VI=/[ăâđêôơưàáạảãấầẩẫậắằẳẵặèẹẻẽếềểễệìíịỉĩòóọỏõốồổỗộớờởỡợùúụủũứừửữựỳýỵỷỹ]/i;
function tok(t){
  if(/^_+$/.test(t)||(VI.test(t)&&!/^(café|entrée)$/i.test(t)))return ' ';  /* chữ tiếng Việt, ô trống: bỏ qua */
  if(/^[A-Z]$/.test(t)&&t!=='I')return L[t.toLowerCase()];
  var low=t.toLowerCase().replace(/^'+|'+$/g,'');
  if(W[low])return inner(W[low]);
  if(/^[A-Z]{2,4}$/.test(t))return low.split('').map(function(c){return L[c]}).join(' ');
  if(/^\d+$/.test(t))return null;
  if(low.indexOf('-')>0){var s=low.split('-'),o=[];for(var i=0;i<s.length;i++){if(!W[s[i]])return null;o.push(inner(W[s[i]]))}return o.join('')}
  return null;
}
function one(text){
  var t=text.replace(/[’‘]/g,"'").replace(/(\d),(\d{3})/g,'$1$2').replace(/…|\.\.\./g,' ').replace(/\s+/g,' ').trim();
  if(!t)return '';
  var low=t.toLowerCase().replace(/[?!.]+$/,'');
  if(PH[low])return inner(PH[low]);
  var ts=t.replace(/[?!.,:;"“”+–—=]/g,' ').split(/\s+/).filter(Boolean),o=[];
  for(var i=0;i<ts.length;i++){var p=tok(ts[i]);if(!p)return null;if(p!==' ')o.push(p)}
  return o.join(' ');
}
window.A1_ipa=function(text){
  if(!text)return '';
  var parts=String(text).replace(/\([^)]*\)/g,' ').split('→'),res=[];
  for(var i=0;i<parts.length;i++){
    var alts=parts[i].split('/').map(function(x){return x.trim()}).filter(Boolean),r=[];
    for(var j=0;j<alts.length;j++){var x=one(alts[j]);if(x===null)return '';if(x)r.push('/'+x+'/')}
    if(r.length)res.push(r.join(' · '));
  }
  return res.join(' → ');
};
})();
