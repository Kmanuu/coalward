(function(){var T=Number('26798899')||0,b=document.getElementById('cb'),n=document.getElementById('cn');
function set(f){f=Math.max(0,Math.min(1,f));if(b)b.style.width=(f*100)+'%';if(n)n.textContent=Math.round(f*100)+' %'}
window.__carga=set;
if(/[?&]base(&|=|$)/.test(location.search)){var j=document.getElementById('juego');if(j&&window.MutationObserver)new MutationObserver(function(x,o){if(j.querySelector('canvas')){var c=document.getElementById('carga');if(c)c.remove();o.disconnect()}}).observe(j,{childList:true,subtree:true})}
function clasico(){var s=document.createElement('script');s.src='./juego.js';document.body.appendChild(s)}
if(!window.fetch||!window.ReadableStream||!window.Blob||!window.URL||location.protocol==='file:'||!(T>0)){clasico();return}
fetch('./juego.js').then(function(r){
if(!r.ok||!r.body)throw 0;
var rd=r.body.getReader(),trozos=[],bytes=0;
return rd.read().then(function leer(x){
if(x.done)return trozos;
trozos.push(x.value);bytes+=x.value.length;set(Math.min(bytes/T,1)*0.9);
return rd.read().then(leer)})
}).then(function(trozos){
set(0.9);
var u=URL.createObjectURL(new Blob(trozos,{type:'text/javascript'})),s=document.createElement('script');trozos=null;
s.onerror=clasico;s.onload=function(){URL.revokeObjectURL(u)};s.src=u;document.body.appendChild(s)
}).catch(clasico)})();
