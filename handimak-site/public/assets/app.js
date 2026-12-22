(function(){
'use strict';
var $=function(s){return document.querySelector(s)},$$=function(s){return [].slice.call(document.querySelectorAll(s))};
var calme=matchMedia('(prefers-reduced-motion: reduce)').matches;
// menu mobile
var b=$('.burger'),n=$('#nav');
if(b&&n){
 var ferme=function(){n.classList.remove('open');b.setAttribute('aria-expanded','false')};
 b.addEventListener('click',function(){b.setAttribute('aria-expanded',String(n.classList.toggle('open')))});
 document.addEventListener('keydown',function(e){if(e.key==='Escape'&&n.classList.contains('open')){ferme();b.focus()}});
 document.addEventListener('click',function(e){if(n.classList.contains('open')&&!e.target.closest('.hdr'))ferme()});
 n.addEventListener('click',function(e){if(e.target.closest('a'))ferme()});
}
// apparitions et compteurs
function vu(els,f,seuil){if(!('IntersectionObserver' in window)){els.forEach(f);return}var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting||e.boundingClientRect.bottom<0){io.unobserve(e.target);f(e.target)}})},{threshold:seuil});els.forEach(function(x){io.observe(x)})}
var rv=$$('.reveal');vu(rv,function(x){for(var i=0;i<=rv.indexOf(x);i++)rv[i].classList.add('in')},.08); // un bloc visible révèle aussi ceux qui le précèdent
if(!calme)vu($$('[data-n]'),function(x){var to=+x.getAttribute('data-n'),t0;requestAnimationFrame(function pas(t){t0=t0||t;var p=Math.min((t-t0)/1300,1);x.textContent=Math.round(to*(1-Math.pow(1-p,3))).toLocaleString('fr-FR');if(p<1)requestAnimationFrame(pas)})},.4);
// compte à rebours
var c=$('.countdown[data-to]');
if(c){var fin=new Date(c.getAttribute('data-to')),bs=[].slice.call(c.querySelectorAll('b')),tic=function(){var d=fin-new Date();if(d<=0){c.hidden=true;clearInterval(h);return}[Math.floor(d/864e5),Math.floor(d/36e5)%24,Math.floor(d/6e4)%60,Math.floor(d/1e3)%60].forEach(function(v,i){bs[i].textContent=(v<10?'0':'')+v})},h=setInterval(tic,1000);tic()}
// photos en grand
document.addEventListener('click',function(e){
 var a=e.target.closest('a[data-zoom]');if(!a||e.ctrlKey||e.metaKey||!window.HTMLDialogElement)return;e.preventDefault();
 var d=document.createElement('dialog'),x=document.createElement('button'),i=new Image();d.className='zoom';x.type='button';x.textContent='✕ Fermer';i.src=a.href;i.alt=(a.querySelector('img')||{}).alt||'';
 d.append(x,i);document.body.append(d);d.addEventListener('click',function(){d.close()});d.addEventListener('close',function(){d.remove();a.focus()});d.showModal();
});
})();
