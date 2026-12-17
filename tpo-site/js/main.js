(function(){
"use strict";
var D=window.TPO||{};
var JOURS=["","Lundi","Mardi","Mercredi","Jeudi","Vendredi","Samedi","Dimanche"];
var $=function(s,r){return (r||document).querySelector(s)};
var $$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
var h=function(t){return String(t).replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})};
var hm=function(t){return t.replace(":","h").replace(/h00$/,"h")};
var niv=function(c){return c.titre||D.niveaux[c.niveau].titre};
var mapUrl=function(q){return "https://www.openstreetmap.org/search?query="+encodeURIComponent(q)};
var reduced=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;
var NT='<span class="sr"> (nouvel onglet)</span>';

/* ---------- en-tête et menu ---------- */
var header=$(".site-header"),burger=$(".burger"),nav=$("nav.main"),mbar=$(".mbar");
function onScroll(){
  var y=window.scrollY;
  header&&header.classList.toggle("scrolled",y>40);
  mbar&&mbar.classList.toggle("show",y>500);
}
window.addEventListener("scroll",onScroll,{passive:true});onScroll();
function setMenu(o){
  nav.classList.toggle("open",o);header.classList.toggle("open",o);
  burger.setAttribute("aria-expanded",o);burger.setAttribute("aria-label",o?"Fermer le menu":"Ouvrir le menu");
  document.documentElement.style.overflow=o?"hidden":"";
}
if(burger){
  $$("#menu li").forEach(function(li,i){li.style.setProperty("--i",i)});
  burger.addEventListener("click",function(){setMenu(!nav.classList.contains("open"))});
  document.addEventListener("keydown",function(e){if(e.key==="Escape"&&nav.classList.contains("open")){setMenu(false);burger.focus()}});
  $$("a",nav).forEach(function(a){a.addEventListener("click",function(){setMenu(false)})});
}

/* ---------- rubans d'encre (canvas) ---------- */
$$("canvas[data-ribbons]").forEach(function(cv){
  var ctx=cv.getContext("2d"),W,H,dpr,N=+cv.dataset.ribbons||26,px=-999,py=0,tx=-999,ty=0,vis=true,t0=Math.random()*100;
  function size(){dpr=Math.min(window.devicePixelRatio||1,2);W=cv.clientWidth;H=cv.clientHeight;cv.width=W*dpr;cv.height=H*dpr;ctx.setTransform(dpr,0,0,dpr,0,0)}
  function draw(ms){
    var t=t0+ms/1000;ctx.clearRect(0,0,W,H);
    px+=(tx-px)*.06;py+=(ty-py)*.06;
    for(var i=0;i<N;i++){
      var k=i/(N-1),base=H*(.16+.78*k),amp=26+52*Math.sin(k*Math.PI);
      ctx.beginPath();
      for(var x=-20;x<=W+20;x+=14){
        var y=base+Math.sin(x*.0032+t*.33+i*.31)*amp+Math.sin(x*.009-t*.21+i*1.7)*amp*.28;
        var d=x-px,g=Math.exp(-(d*d)/52000);
        y+=(py-y)*g*.32;
        x===-20?ctx.moveTo(x,y):ctx.lineTo(x,y);
      }
      var warm=i%9===4;
      ctx.strokeStyle=warm?"rgba(226,120,104,"+(.28+.3*k)+")":"rgba(138,198,226,"+(.07+.3*k*k)+")";
      ctx.lineWidth=warm?1.5:1+k*.9;ctx.stroke();
    }
  }
  function loop(ms){if(vis)draw(ms);requestAnimationFrame(loop)}
  size();window.addEventListener("resize",size);
  var host=cv.parentElement;
  host.addEventListener("pointermove",function(e){var r=cv.getBoundingClientRect();tx=e.clientX-r.left;ty=e.clientY-r.top});
  host.addEventListener("pointerleave",function(){tx=-999});
  if("IntersectionObserver" in window)new IntersectionObserver(function(es){vis=es[0].isIntersecting}).observe(cv);
  if(reduced)draw(0);else requestAnimationFrame(loop);
});

/* ---------- titre du héro, mot à mot ---------- */
$$("[data-split]").forEach(function(el){
  var i=0;
  (function walk(node){
    Array.prototype.slice.call(node.childNodes).forEach(function(n){
      if(n.nodeType===3){
        var f=document.createDocumentFragment();
        n.textContent.split(/(\s+)/).forEach(function(w){
          if(!w)return;if(/^\s+$/.test(w)){f.appendChild(document.createTextNode(" "));return}
          var o=document.createElement("span");o.className="w";var s=document.createElement("span");s.textContent=w;s.style.setProperty("--i",i++);o.appendChild(s);f.appendChild(o);
        });
        node.replaceChild(f,n);
      }else if(n.nodeType===1&&n.tagName!=="BR")walk(n);
    });
  })(el);
});

/* ---------- manifeste : les mots s'allument au défilement ---------- */
var big=$(".manifesto .big");
if(big&&!reduced){
  var words=big.textContent.trim().split(/\s+/);
  big.setAttribute("aria-label",big.textContent.trim());
  big.innerHTML=words.map(function(w){return '<span aria-hidden="true">'+h(w)+"</span>"}).join(" ");
  var sp=$$("span",big);
  var lit=function(){
    var r=big.getBoundingClientRect(),vh=innerHeight,p=(vh*.88-r.top)/(r.height+vh*.42);
    var n=Math.round(Math.max(0,Math.min(1,p))*sp.length);
    sp.forEach(function(s,i){s.classList.toggle("on",i<n)});
  };
  window.addEventListener("scroll",lit,{passive:true});lit();
}

/* ---------- respiration guidée ---------- */
var br=$(".breath");
if(br){
  var word=$(".word",br),btn=$("#breath-btn"),timer=null,cycles=0,MAX=6;
  var stop=function(msg){clearTimeout(timer);timer=null;br.classList.remove("in","out");word.textContent=msg||"Prenez une minute";btn.textContent="Commencer";btn.setAttribute("aria-pressed","false")};
  var step=function(inh){
    if(inh&&cycles>=MAX){stop("Voilà. C'est déjà du Taichi.");return}
    if(inh)cycles++;
    br.classList.toggle("in",inh);br.classList.toggle("out",!inh);
    word.textContent=inh?"Inspirez…":"Expirez…";
    timer=setTimeout(function(){step(!inh)},inh?4000:6000);
  };
  btn.addEventListener("click",function(){
    if(timer){stop();return}
    cycles=0;btn.textContent="Arrêter";btn.setAttribute("aria-pressed","true");step(true);
  });
}

/* ---------- données ---------- */
var coursSorted=(D.cours||[]).slice().sort(function(a,b){return a.jour-b.jour||a.debut.localeCompare(b.debut)});
function lieuName(k){return D.lieux[k].nom}

/* chiffres clés */
var setTo=function(sel,v){var e=$(sel);if(e)e.dataset.to=v};
setTo("[data-count=cours]",(D.cours||[]).length);
setTo("[data-count=lieux]",Object.keys(D.lieux||{}).length);
setTo("[data-count=ens]",(D.enseignantes||[]).length);
function countUp(el){
  var to=+el.dataset.to,from=+(el.dataset.from||0),suf=el.dataset.suffix||"",t0=null,dur=2200;
  if(reduced){el.textContent=to+suf;return}
  requestAnimationFrame(function step(t){if(!t0)t0=t;var p=Math.min((t-t0)/dur,1),e=1-Math.pow(1-p,4);el.textContent=Math.round(from+(to-from)*e)+suf;if(p<1)requestAnimationFrame(step)});
}

/* prochaine séance */
function nextOccurrence(c,from){
  var p=c.debut.split(":"),d=new Date(from);d.setHours(+p[0],+p[1],0,0);
  var dow=d.getDay()||7;d.setDate(d.getDate()+(c.jour-dow+7)%7);
  if(d<from)d.setDate(d.getDate()+7);return d;
}
var nx=$("#next");
if(nx&&D.cours){
  var now=new Date(),futur=(D.evenements||[]).filter(function(e){return e.date&&e.a_venir&&new Date(e.date)>now}).sort(function(a,b){return new Date(a.date)-new Date(b.date)})[0];
  var target,titre,sous,lien;
  if(futur){target=new Date(futur.date);titre=futur.titre;sous=futur.type+" · "+futur.lieu;lien="stages-evenements.html";$("#next-label").textContent="Prochain rendez-vous"}
  else{
    var best=null;D.cours.forEach(function(c){var d=nextOccurrence(c,now);if(!best||d<best.d)best={c:c,d:d}});
    target=best.d;titre=JOURS[best.c.jour]+" "+hm(best.c.debut)+", "+lieuName(best.c.lieu);sous=niv(best.c)+" · "+best.c.salle;lien="cours-planning.html";
  }
  $("#next-title").textContent=titre;$("#next-sub").textContent=sous;$("#next-link").href=lien;
  (function tick(){
    var diff=Math.max(0,target-new Date()),v=[Math.floor(diff/864e5),Math.floor(diff/36e5)%24,Math.floor(diff/6e4)%60,Math.floor(diff/1e3)%60];
    ["d","h","m","s"].forEach(function(k,i){$("#cd-"+k).textContent=String(v[i]).padStart(2,"0")});
    setTimeout(tick,1000);
  })();
}

/* carte du territoire */
var mapEl=$("#territoire");
if(mapEl){
  var keys=["chatelaillon","niort","vaubalier"],panel=$("#place"),pins=$("#pins"),tabs=$("#place-tabs");
  pins.innerHTML=keys.map(function(k){var p=D.carte[k],L=D.lieux[k],left=k==="chatelaillon";
    return '<g class="pin" data-k="'+k+'" tabindex="0" role="button" aria-label="'+h(L.nom)+' : voir les cours"><circle class="halo" cx="'+p[0]+'" cy="'+p[1]+'" r="16"/><circle class="dot" cx="'+p[0]+'" cy="'+p[1]+'" r="9"/><text x="'+(p[0]+(left?18:-18))+'"  y="'+(p[1]+(k==="chatelaillon"?34:-18))+'" text-anchor="'+(left?"start":"end")+'">'+h(L.nom)+'</text></g>'}).join("");
  tabs.innerHTML=keys.map(function(k){return '<button class="chip" data-k="'+k+'" aria-pressed="false">'+h(D.lieux[k].nom)+'</button>'}).join("");
  var show=function(k){
    var L=D.lieux[k],list=coursSorted.filter(function(c){return c.lieu===k});
    $$(".pin",pins).forEach(function(g){g.classList.toggle("on",g.dataset.k===k)});
    $$(".chip",tabs).forEach(function(b){b.setAttribute("aria-pressed",b.dataset.k===k)});
    panel.innerHTML='<div class="place-anim"><span class="dept">'+h(L.dept)+'</span><h3>'+h(L.nom)+'</h3><p>'+h(L.adresse)+'</p><ul>'
      +list.map(function(c){return '<li><b>'+JOURS[c.jour]+'</b><span>'+hm(c.debut)+' – '+hm(c.fin)+'</span><small>'+h(niv(c))+'</small></li>'}).join("")
      +(D.mensuel&&D.mensuel.lieu===k?'<li><b>Samedi</b><span>'+hm(D.mensuel.debut)+' – '+hm(D.mensuel.fin)+'</span><small>Matinée de pratique, une fois par mois</small></li>':"")
      +'</ul><div class="btn-row" style="margin-top:1rem"><a class="link" href="cours-planning.html">Tout le planning</a><a class="link" target="_blank" rel="noopener" href="'+mapUrl(L.requete)+'">Itinéraire'+NT+'</a></div></div>';
  };
  var pick=function(e){var t=e.target.closest("[data-k]");if(t)show(t.dataset.k)};
  pins.addEventListener("click",pick);tabs.addEventListener("click",pick);
  pins.addEventListener("keydown",function(e){if(e.key==="Enter"||e.key===" "){e.preventDefault();pick(e)}});
  show("niort");
}

/* panneaux des niveaux */
var pn=$("#panels");
if(pn){
  var imgs={debutant:"img/pratique-3.jpg",approfondissement:"img/file-parc.jpg",perfectionnement:"img/eventail.jpg"};
  pn.innerHTML=["debutant","approfondissement","perfectionnement"].map(function(k,i){var n=D.niveaux[k];
    return '<article class="panel'+(i===0?" on":"")+'"><img src="'+imgs[k]+'" alt="" loading="lazy"><span class="num" aria-hidden="true">0'+(i+1)+'</span><span class="lvl">'+h(n.niveau)+'</span><h3>'+h(n.titre)+'</h3><div class="more"><p>'+h(n.texte)+'</p><a class="link" href="cours-planning.html#fiche-'+k+'">Horaires et lieux</a></div></article>'}).join("");
  var ps=$$(".panel",pn),act=function(p){ps.forEach(function(x){x.classList.toggle("on",x===p)})};
  ps.forEach(function(p){p.addEventListener("mouseenter",function(){act(p)});p.addEventListener("click",function(){act(p)});p.addEventListener("focusin",function(){act(p)})});
}

/* planning interactif */
var pl=$("#planning");
if(pl){
  var cur="tous",today=new Date().getDay()||7,dlg=$("#slot-dialog");
  var drawPlan=function(){
    var html="";
    for(var j=1;j<=6;j++){
      var list=coursSorted.filter(function(c){return c.jour===j&&(cur==="tous"||c.lieu===cur)});
      var extra=(D.mensuel&&j===D.mensuel.jour&&(cur==="tous"||cur===D.mensuel.lieu))?D.mensuel:null;
      html+='<div class="day'+(j===today?" today":"")+'"><h3>'+JOURS[j]+'</h3>';
      if(!list.length&&!extra)html+='<p class="vide">Pas de cours</p>';
      list.forEach(function(c){html+='<button class="slot c-'+c.lieu+'" data-i="'+D.cours.indexOf(c)+'"><b>'+hm(c.debut)+' – '+hm(c.fin)+'</b>'+h(niv(c))+'<br><small>'+h(lieuName(c.lieu))+'</small></button>'});
      if(extra)html+='<button class="slot c-'+extra.lieu+'" data-i="m"><b>'+hm(extra.debut)+' – '+hm(extra.fin)+'</b>Matinée de pratique<br><small>1 samedi par mois · '+h(lieuName(extra.lieu))+'</small></button>';
      html+="</div>";
    }
    pl.innerHTML=html;
  };
  drawPlan();
  pl.addEventListener("click",function(e){
    var b=e.target.closest(".slot");if(!b)return;
    var c=b.dataset.i==="m"?Object.assign({niveau:"pratique",jour:6},D.mensuel):D.cours[+b.dataset.i],L=D.lieux[c.lieu],n=D.niveaux[c.niveau];
    dlg.innerHTML='<span class="tag">'+h(L.nom)+'</span><h3>'+h(c.titre||n.titre)+'</h3><p class="lead" style="margin-bottom:1rem"><b>'+(c.jour===6?"Un samedi par mois":JOURS[c.jour])+'</b>, '+hm(c.debut)+' – '+hm(c.fin)+'</p>'
      +'<p><b>Lieu :</b> '+h(c.salle)+', '+h(L.nom)+'<br><b>Public :</b> '+h(n.public)+'<br><b>Niveau :</b> '+h(n.niveau)+'</p>'
      +'<p><a href="'+mapUrl(L.requete)+'" target="_blank" rel="noopener">Voir sur la carte'+NT+'</a></p>'
      +'<div class="btn-row"><a class="btn btn-primary" href="nous-rejoindre.html">Venir essayer</a><button class="btn btn-ghost plain" id="dlg-close">Fermer</button></div>';
    dlg.showModal();
  });
  dlg.addEventListener("click",function(e){if(e.target===dlg||e.target.id==="dlg-close")dlg.close()});
  $$(".chip[data-lieu]").forEach(function(ch){ch.addEventListener("click",function(){
    cur=ch.dataset.lieu;$$(".chip[data-lieu]").forEach(function(x){x.setAttribute("aria-pressed",x===ch)});drawPlan()})});
}

/* fiches cours */
var fi=$("#fiches");
if(fi){
  fi.innerHTML=Object.keys(D.niveaux).map(function(k,i){
    var n=D.niveaux[k];
    var items=k==="pratique"?[{lieu:D.mensuel.lieu,jour:6,debut:D.mensuel.debut,fin:D.mensuel.fin,salle:D.mensuel.salle}]:coursSorted.filter(function(c){return c.niveau===k});
    return '<article class="card fiche rv d'+(i%2)+'" id="fiche-'+k+'"><span class="n" aria-hidden="true">0'+(i+1)+'</span><div><span class="tag">'+h(n.niveau)+'</span><h3>'+h(n.titre)+'</h3>'
      +'<p><b>Public :</b> '+h(n.public)+'</p><p>'+h(n.texte)+'</p>'
      +'<p><b>Enseignante :</b> l\'une des enseignantes de l\'association <span class="vide">(à confirmer par créneau)</span></p>'
      +'<ul>'+items.map(function(c){return '<li><b>'+(c.jour===6?"1 samedi par mois":JOURS[c.jour])+' '+hm(c.debut)+' – '+hm(c.fin)+'</b> · '+h(lieuName(c.lieu))+'<small>'+h(c.salle)+(c.titre?" · "+h(c.titre):"")+'</small></li>'}).join("")+'</ul></div></article>';
  }).join("");
}

/* lieux */
var lx=$("#lieux");
if(lx)lx.innerHTML=Object.keys(D.lieux).map(function(k,i){var L=D.lieux[k];
  return '<article class="card lift rv d'+i+'"><span class="n" aria-hidden="true">0'+(i+1)+'</span><span class="date">'+h(L.dept)+'</span><h3>'+h(L.nom)+'</h3><p>'+h(L.adresse)+'</p><p><b>Rentrée 2026 :</b> '+h(L.rentree)+'</p><a class="link" target="_blank" rel="noopener" href="'+mapUrl(L.requete)+'">Voir sur la carte'+NT+'</a></article>'}).join("");
var ml=$("#map-links");
if(ml)ml.innerHTML=Object.keys(D.lieux).map(function(k){var L=D.lieux[k];return '<a target="_blank" rel="noopener" href="'+mapUrl(L.requete)+'"><span>'+h(L.nom)+'<small>'+h(L.adresse)+'</small>'+NT+'</span><span aria-hidden="true">↗</span></a>'}).join("");

/* histoire, lignée, équipe, bureau */
var hi=$("#histoire");
if(hi){
  hi.innerHTML=D.histoire.map(function(e){var txt=!/^\d/.test(e.an);
    return '<div class="tl rv"><span class="an'+(txt?" txt":"")+'">'+h(e.an)+'</span><i></i><div><h3>'+h(e.titre)+'</h3><p>'+h(e.texte)+'</p></div></div>'}).join("");
  var prog=function(){var r=hi.getBoundingClientRect(),p=(innerHeight*.7-r.top)/r.height;hi.style.setProperty("--p",Math.max(0,Math.min(1,p))*100+"%")};
  window.addEventListener("scroll",prog,{passive:true});prog();
}
var lg=$("#lignee");
if(lg)lg.innerHTML=D.lignee.map(function(p,i){return '<li class="rv" style="transition-delay:'+(i*.12)+'s"><b>'+h(p.nom)+'</b><span>'+h(p.role)+'</span></li>'}).join("");
var te=$("#team");
if(te)te.innerHTML=D.enseignantes.map(function(p,i){
  var ini=p.nom.split(" ").map(function(w){return w[0]}).slice(0,2).join("");
  return '<article class="card person lift rv d'+(i%4)+'"><div class="av" aria-hidden="true">'+h(ini)+'</div><h3>'+h(p.nom)+'</h3><p style="margin:0"><b>'+h(p.diplome)+'</b><br>'+h(p.role)+'</p></article>'}).join("");
var bu=$("#bureau");
if(bu)bu.innerHTML=D.bureau.map(function(p){return '<li><b>'+h(p.nom)+'</b> — '+(p.detail==="À compléter"?'<span class="placeholder">À compléter</span>':h(p.detail))+'</li>'}).join("");
var ci=$("#citation");
if(ci&&D.citation){ci.querySelector("blockquote").textContent=D.citation.texte;ci.querySelector("figcaption").textContent=D.citation.auteur}

/* tarifs */
if($("#tarifs")){var T=D.tarifs,fixe=T.adhesion+T.licence;
  var set=function(id,v){var e=$(id);if(e){e.dataset.to=v;e.textContent=v}};
  set("#t-adh",T.adhesion);set("#t-lic",T.licence);set("#t-plein",T.plein);set("#t-reduit",T.reduit);
  var st=function(id,v){var e=$(id);if(e)e.textContent=v};st("#t-total-plein",fixe+T.plein);st("#t-total-reduit",fixe+T.reduit);
}

/* événements */
function fmtDate(s){var d=new Date(s);return {j:d.getDate(),m:d.toLocaleDateString("fr-FR",{month:"short"})}}
function evHtml(e,i){
  var w=e.date?'<div class="when"><b>'+fmtDate(e.date).j+'</b><span>'+fmtDate(e.date).m+'</span></div>':'<div class="when tba">Date à<br>confirmer</div>';
  return '<article class="card ev lift rv d'+(i%3)+'">'+w+'<div><span class="tag">'+h(e.type)+'</span><h3>'+h(e.titre)+'</h3><p style="margin:0"><b>'+h(e.lieu)+'</b><br>'+h(e.detail)+'</p></div></article>'}
var ea=$("#events-up");if(ea)ea.innerHTML=D.evenements.filter(function(e){return e.a_venir}).map(evHtml).join("");
var ear=$("#events-arch");if(ear)ear.innerHTML=D.evenements.filter(function(e){return !e.a_venir}).map(evHtml).join("");

/* actualités */
function newsHtml(a,i){
  var ext=/^docs\//.test(a.lien)?' target="_blank" rel="noopener"':"";
  return '<article class="card news lift rv d'+(i%3)+'"><div class="im"><img src="'+a.image+'" alt="" loading="lazy" width="640" height="400"></div><div class="tx"><span class="date">'+h(a.date)+'</span><h3>'+h(a.titre)+'</h3><p>'+h(a.texte)+'</p><a class="link" href="'+a.lien+'"'+ext+'>'+h(a.lienTexte)+(ext?NT:"")+'</a></div></article>'}
var nh=$("#news-home");if(nh)nh.innerHTML=D.actualites.slice(0,3).map(newsHtml).join("");
var na=$("#news-all");if(na)na.innerHTML=D.actualites.map(newsHtml).join("");

/* galerie */
var ga=$("#gallery");
if(ga){
  ga.innerHTML=D.galerie.map(function(g,i){return '<figure class="rv" data-cat="'+g.cat+'"><button type="button" data-i="'+i+'" aria-label="Agrandir : '+h(g.alt)+'"><img src="'+g.src+'" alt="'+h(g.alt)+'" loading="lazy"></button><figcaption>'+h(D.categories[g.cat])+'</figcaption></figure>'}).join("");
  var fl=$("#gal-filters");
  fl.innerHTML='<button class="chip" aria-pressed="true" data-cat="tous">Tout</button>'+Object.keys(D.categories).map(function(k){return '<button class="chip" aria-pressed="false" data-cat="'+k+'">'+h(D.categories[k])+'</button>'}).join("");
  fl.addEventListener("click",function(e){var b=e.target.closest(".chip");if(!b)return;
    $$(".chip",fl).forEach(function(x){x.setAttribute("aria-pressed",x===b)});
    $$("figure",ga).forEach(function(f){f.classList.toggle("hide",b.dataset.cat!=="tous"&&f.dataset.cat!==b.dataset.cat);f.classList.add("in")})});
  var lb=$("#lb"),lbi=$("img",lb),lbp=$("p",lb),opener;
  ga.addEventListener("click",function(e){var b=e.target.closest("button");if(!b)return;var g=D.galerie[+b.dataset.i];
    lbi.src=g.src;lbi.alt=g.alt;lbp.textContent=g.alt;lb.classList.add("open");opener=b;$("button",lb).focus()});
  var close=function(){lb.classList.remove("open");opener&&opener.focus()};
  lb.addEventListener("click",function(e){if(e.target===lb||e.target.tagName==="BUTTON")close()});
  document.addEventListener("keydown",function(e){if(e.key==="Escape"&&lb.classList.contains("open"))close()});
  var vd=$("#videos");if(vd&&!D.videos.length)vd.innerHTML='<p class="placeholder">Les vidéos de l\'association seront ajoutées ici (texte d\'attente). En attendant, des vidéos du Taichi Chuan Toum sont visibles sur <a href="https://toum.asso.fr/" target="_blank" rel="noopener">toum.asso.fr'+NT+'</a>.</p>';
}

/* message d'envoi du formulaire */
if(/[?&]envoye=1/.test(location.search)){var ok=$("#sent");if(ok){ok.hidden=false;ok.setAttribute("tabindex","-1");ok.focus()}}

/* apparitions + compteurs */
var io=("IntersectionObserver" in window)?new IntersectionObserver(function(es){es.forEach(function(en){
  if(en.isIntersecting){var el=en.target;el.classList.add("in");if(el.dataset.to&&el.hasAttribute("data-anim"))countUp(el);io.unobserve(el)}})},{threshold:.12,rootMargin:"0px 0px -6% 0px"}):null;
$$(".rv,[data-anim]").forEach(function(el){io?io.observe(el):el.classList.add("in")});
})();
