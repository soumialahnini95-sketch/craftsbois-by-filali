
(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))a(o);new MutationObserver(o=>{for(const n of o)if(n.type==="childList")for(const s of n.addedNodes)s.tagName==="LINK"&&s.rel==="modulepreload"&&a(s)}).observe(document,{childList:!0,subtree:!0});function r(o){const n={};return o.integrity&&(n.integrity=o.integrity),o.referrerPolicy&&(n.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?n.credentials="include":o.crossOrigin==="anonymous"?n.credentials="omit":n.credentials="same-origin",n}function a(o){if(o.ep)return;o.ep=!0;const n=r(o);fetch(o.href,n)}})();const u=[{id:"console-bois",name:"Console à bord naturel",category:"mobilier",categoryLabel:"Mobilier",image:"assets/console-bois.webp",imageAlt:"Console en bois à bord naturel sur des pieds métalliques fins",description:"Le bord irrégulier du plateau laisse apparaître la forme naturelle du bois.",label:"Console",number:"01"},{id:"miroir-mural",name:"Miroir à montants sculptés",category:"mural",categoryLabel:"Décoration murale",image:"assets/miroir-mural.webp",imageAlt:"Miroir encadré de deux montants en bois naturel",description:"Deux pièces de bois aux contours irréguliers encadrent le miroir.",label:"Miroir",number:"02"},{id:"horloge-bois",name:"Horloge à poser en bois",category:"objets",categoryLabel:"Objets déco",image:"assets/horloge-bois.webp",imageAlt:"Horloge en bois de forme libre sur un socle",description:"Le cadran s’inscrit dans une pièce de bois de forme libre.",label:"Horloge",number:"03"},{id:"console-machine",name:"Console sur pied de machine à coudre",category:"mobilier",categoryLabel:"Mobilier",image:"assets/console-machine.webp",imageAlt:"Console en bois montée sur un ancien pied de machine à coudre",description:"Un plateau en bois repose sur un piètement ajouré en métal.",label:"Console",number:"04"},{id:"petits-plateaux",name:"Plateaux en bois à poignées",category:"objets",categoryLabel:"Objets déco",image:"assets/petits-plateaux.webp",imageAlt:"Trois petits plateaux en bois avec des poignées en métal",description:"Les plateaux présentent des veinages et des contours différents.",label:"Plateaux",number:"05"},{id:"lampe-suspendue",name:"Lampe à ampoule suspendue",category:"objets",categoryLabel:"Objets déco",image:"assets/lampe-suspendue.webp",imageAlt:"Lampe avec une ampoule allongée suspendue au-dessus d’un socle en bois",description:"L’ampoule allongée est suspendue à une tige courbe au-dessus d’un socle en bois.",label:"Luminaire",number:"06"},{id:"meuble-etageres",name:"Meuble à étagères en bois",category:"mobilier",categoryLabel:"Mobilier",image:"assets/meuble-etageres.webp",imageAlt:"Meuble composé de plusieurs plateaux de bois superposés",description:"Les plateaux épais laissent visibles les contours du bois.",label:"Étagères",number:"07"},{id:"miroir-sur-pied",name:"Grand miroir à cadre en bois",category:"objets",categoryLabel:"Objets déco",image:"assets/miroir-sur-pied.webp",imageAlt:"Grand miroir entouré de deux pièces de bois, photographié dans un jardin",description:"Deux montants de bois encadrent ce miroir photographié en extérieur.",label:"Miroir",number:"08"}],z="craftsbois.order-cart.v1",b=document.querySelector("#product-grid"),O=document.querySelector("#product-search"),V=document.querySelector("#product-sort"),_=document.querySelector("#catalog-status"),g=document.querySelector("#cart-panel"),f=document.querySelector(".cart-scrim"),E=document.querySelector("#cart-items"),W=document.querySelector("#cart-empty"),Z=document.querySelector("#cart-footer"),B=document.querySelector(".cart-count"),v=document.querySelector("#site-status");let S="all",D;const ee=()=>{try{const e=JSON.parse(localStorage.getItem(z)||"{}");return Object.fromEntries(Object.entries(e).filter(([t,r])=>u.some(a=>a.id===t)&&Number.isInteger(r)&&r>0))}catch{return{}}};let i=ee();const d=e=>{v&&(v.textContent=e,v.classList.add("is-visible"),window.clearTimeout(D),D=window.setTimeout(()=>v.classList.remove("is-visible"),2600))},I=()=>{try{localStorage.setItem(z,JSON.stringify(i))}catch{d("Votre sélection ne peut pas être enregistrée sur cet appareil.")}Y()},te=()=>{const e=(O?.value||"").trim().toLocaleLowerCase("fr"),t=u.filter(r=>{const a=S==="all"||r.category===S,o=`${r.name} ${r.categoryLabel} ${r.description}`.toLocaleLowerCase("fr").includes(e);return a&&o});return V?.value==="az"&&t.sort((r,a)=>r.name.localeCompare(a.name,"fr")),t},q=()=>{const e=te();if(_.textContent=`${e.length} ${e.length===1?"création à découvrir":"créations à découvrir"}`,!e.length){b.innerHTML='<div class="no-results"><span><svg class="wood-grain-mark" viewBox="0 0 48 40" fill="none" aria-hidden="true" focusable="false"><path d="M24 2C38 1 46 12 45 22C44 34 33 39 21 38C8 37 2 29 3 19C4 8 13 3 24 2Z"/><path d="M24 8C34 7 40 14 39 22C38 30 31 33 22 32C13 32 8 26 9 20C10 13 16 9 24 8Z"/><path d="M24 14C30 13 34 17 33 22C32 27 27 28 22 27C17 27 15 24 16 20C17 16 20 14 24 14Z"/><path d="M23 20C26 18 29 20 27 23C25 25 22 23 23 20Z"/></svg></span><p>Aucune création ne correspond à cette recherche.</p><button type="button" data-clear-search>Effacer les filtres</button></div>';return}b.innerHTML=e.map((t,r)=>`
    <article class="product-card reveal is-visible" style="--card-order:${r}">
      <div class="product-photo">
        <button class="product-image-link" type="button" data-detail="${t.id}" aria-label="Découvrir ${t.name}"><img src="${t.image}" alt="${t.imageAlt}" loading="lazy" decoding="async" /></button>
        <span class="product-number">Nº ${t.number}</span>
        <button class="product-add" type="button" data-add="${t.id}" aria-label="Ajouter ${t.name} au panier">+</button>
        <span class="product-label">${t.label}</span>
      </div>
      <div class="product-info"><div class="product-title-row"><div><span class="product-category">${t.categoryLabel}</span><h3>${t.name}</h3></div><span class="product-price">Sur<br />demande</span></div><p>${t.description}</p><button class="product-detail-link" type="button" data-detail="${t.id}">Découvrir la pièce <span class="wood-link-rule" aria-hidden="true"></span></button><button class="product-add-text" type="button" data-add="${t.id}">Ajouter à ma sélection <span aria-hidden="true">+</span></button><div class="product-review"><span class="product-rating" hidden></span><button type="button" data-review="${t.id}">Partager mon expérience</button></div></div>
    </article>`).join(""),b.querySelectorAll(".product-rating").forEach((t,r)=>{const a=e[r].reviews??[];if(!a.length)return;t.hidden=false;const o=a.reduce((m,$)=>m+$.rating,0)/a.length;t.textContent=`Note : ${o.toLocaleString("fr",{maximumFractionDigits:1})}/5 · ${a.length} avis`;const n=a.filter(({comment:m})=>m);if(!n.length)return;const s=document.createElement("details"),P=document.createElement("summary");P.textContent="Lire les commentaires",s.append(P);for(const{rating:m,comment:$}of n){const T=document.createElement("blockquote");T.textContent=`${m}/5 · ${$}`,s.append(T)}t.closest(".product-review").after(s)})},k=()=>Object.values(i).reduce((e,t)=>e+t,0),Y=()=>{const e=k();B.textContent=String(e),B.classList.toggle("has-items",e>0);const t=u.filter(r=>i[r.id]);if(W.hidden=t.length>0,Z.hidden=t.length===0,!t.length){E.innerHTML="";return}E.innerHTML=t.map(r=>`
    <article class="cart-item">
      <img src="${r.image}" alt="" />
      <div class="cart-item-info"><span>${r.categoryLabel}</span><h3>${r.name}</h3><b>Prix sur demande</b><div class="quantity-control" aria-label="Quantité de ${r.name}"><button type="button" data-qty="-1" data-id="${r.id}" aria-label="Retirer une unité">−</button><output>${i[r.id]}</output><button type="button" data-qty="1" data-id="${r.id}" aria-label="Ajouter une unité">+</button></div></div>
      <button class="remove-item" type="button" data-remove="${r.id}" aria-label="Retirer ${r.name} du panier">×</button>
    </article>`).join("")},J=()=>{g.inert=!1,f.inert=!1,document.querySelector("main").inert=true,document.querySelector(".site-header").inert=true,document.querySelector(".site-footer").inert=true,g.setAttribute("aria-hidden","false"),f.setAttribute("aria-hidden","false"),document.body.classList.add("cart-open"),document.querySelector(".cart-close").focus()},x=()=>{g.setAttribute("aria-hidden","true"),f.setAttribute("aria-hidden","true"),document.body.classList.remove("cart-open"),g.inert=!0,f.inert=!0,document.querySelector("main").inert=false,document.querySelector(".site-header").inert=false,document.querySelector(".site-footer").inert=false,document.querySelector(".cart-toggle").focus()},F=(e,t)=>{t<=0?delete i[e]:i[e]=t,I()},N=()=>`Bonjour Crafts Bois by Filali,

Je souhaite des informations sur cette sélection :
${u.filter(t=>i[t.id]).map(t=>`• ${i[t.id]} × ${t.name} — tarif et disponibilité à confirmer`).join(`
`)}

${document.querySelector("#cart-city")?.value.trim()?"Ville de livraison : "+document.querySelector("#cart-city").value.trim()+"\n":""}Merci de me confirmer les possibilités et le tarif.`,re=async()=>{if(k())try{await navigator.clipboard.writeText(N()),d("Récapitulatif copié. Collez-le dans votre message Instagram.")}catch{const e=document.createElement("textarea");e.value=N(),e.setAttribute("readonly",""),e.style.position="fixed",e.style.opacity="0",document.body.append(e),e.select();const t=document.execCommand("copy");e.remove(),d(t?"Récapitulatif copié. Collez-le dans votre message Instagram.":"Copie indisponible. Vous pouvez noter les articles de votre sélection.")}};q();Y();document.querySelectorAll("[data-filter]").forEach(e=>{e.addEventListener("click",()=>{S=e.dataset.filter,document.querySelectorAll("[data-filter]").forEach(t=>{const r=t===e;t.classList.toggle("is-active",r),t.setAttribute("aria-pressed",String(r))}),q()})});O?.addEventListener("input",q);V?.addEventListener("change",q);b?.addEventListener("click",e=>{const t=e.target.closest("[data-add]");if(t){const r=t.dataset.add;i[r]=(i[r]||0)+1,I();const a=u.find(o=>o.id===r);d(`${a.name} ajouté à votre sélection.`);return}e.target.closest("[data-clear-search]")&&(S="all",O.value="",document.querySelector('[data-filter="all"]').click())});const oe=document.querySelector(".cart-toggle");oe.addEventListener("click",J);document.querySelectorAll("[data-open-cart]").forEach(e=>e.addEventListener("click",J));document.querySelector(".cart-close").addEventListener("click",x);document.querySelector(".cart-continue").addEventListener("click",()=>{x(),document.querySelector("#catalogue").scrollIntoView({behavior:"smooth"})});f.addEventListener("click",x);document.addEventListener("keydown",e=>{e.key==="Escape"&&g.getAttribute("aria-hidden")==="false"&&x()});E.addEventListener("click",e=>{const t=e.target.closest("[data-qty]"),r=e.target.closest("[data-remove]");t&&F(t.dataset.id,(i[t.dataset.id]||0)+Number(t.dataset.qty)),r&&F(r.dataset.remove,0)});document.querySelector(".copy-order").addEventListener("click",()=>{if(k()){x();U(N());}});document.querySelector(".clear-cart").addEventListener("click",()=>{i={},I(),d("Votre panier a été vidé.")});document.querySelector(".instagram-order").addEventListener("click",()=>{k()&&d("Collez le récapitulatif copié dans votre message Instagram.")});const l=document.querySelector(".menu-toggle"),C=document.querySelector(".main-nav");l.addEventListener("click",()=>{const e=l.getAttribute("aria-expanded")==="true";l.setAttribute("aria-expanded",String(!e)),l.setAttribute("aria-label",e?"Ouvrir le menu":"Fermer le menu"),C.classList.toggle("is-open",!e)});C.querySelectorAll("a").forEach(e=>e.addEventListener("click",()=>{l.setAttribute("aria-expanded","false"),l.setAttribute("aria-label","Ouvrir le menu"),C.classList.remove("is-open")}));const ae=document.querySelector(".scroll-progress span");let A=!1;const G=()=>{const e=document.documentElement.scrollHeight-window.innerHeight;ae.style.width=`${e>0?Math.min(100,window.scrollY/e*100):0}%`,A=!1};window.addEventListener("scroll",()=>{A||(window.requestAnimationFrame(G),A=!0)},{passive:!0});G();const ne=new IntersectionObserver((e,t)=>{e.forEach(r=>{r.isIntersecting&&(r.target.classList.add("is-visible"),t.unobserve(r.target))})},{threshold:.12,rootMargin:"0px 0px -30px 0px"});document.querySelectorAll(".reveal").forEach(e=>ne.observe(e));if(window.matchMedia("(hover: hover) and (pointer: fine)").matches&&!window.matchMedia("(prefers-reduced-motion: reduce)").matches){const e=document.querySelector("[data-tilt]");e.addEventListener("pointermove",t=>{const r=e.getBoundingClientRect(),a=(t.clientX-r.left)/r.width-.5,o=(t.clientY-r.top)/r.height-.5;e.style.transform=`perspective(900px) rotateY(${a*3}deg) rotateX(${-o*3}deg)`}),e.addEventListener("pointerleave",()=>{e.style.transform=""})}document.querySelector("#year").textContent=new Date().getFullYear();const p=[...document.querySelectorAll(".hero-slide")],h=document.querySelector(".slideshow-toggle"),K=matchMedia("(prefers-reduced-motion: reduce)");let c=0,L;const H=()=>{L=setInterval(()=>{document.hidden||(p[c].classList.remove("is-current"),p[c].setAttribute("aria-hidden","true"),c=(c+1)%p.length,p[c].classList.add("is-current"),p[c].removeAttribute("aria-hidden"))},4500),h.textContent="Mettre le diaporama en pause"};K.matches||(h.hidden=!1,H(),h.addEventListener("click",()=>{if(!L){H();return}clearInterval(L),L=void 0,h.textContent="Relancer le diaporama"}));const y=document.querySelector(".film-player");
(function(){
  if(!y)return;
  y.controls=false;
  y.removeAttribute("controls");
  y.defaultMuted=true;
  y.muted=true;
  y.playsInline=true;
  y.loop=true;
  let visible=false, retryTimer=0, retries=0, pending=false;
  const canPlay=()=>!K.matches&&!document.hidden&&visible;
  function clearRetry(){clearTimeout(retryTimer);retryTimer=0;}
  function requestPlayback(){
    if(!canPlay()||pending||!y.paused)return;
    y.muted=true;
    pending=true;
    try {
      Promise.resolve(y.play()).then(()=>{pending=false;retries=0;clearRetry();},()=>{pending=false;scheduleRetry();});
    } catch { pending=false;scheduleRetry(); }
  }
  function scheduleRetry(){
    if(!canPlay()||retryTimer||retries>=3)return;
    retries++;
    retryTimer=setTimeout(()=>{retryTimer=0;requestPlayback();},700*retries);
  }
  function checkVisibility(){
    const rect=y.getBoundingClientRect();
    visible=rect.bottom>0&&rect.top<window.innerHeight;
    if(canPlay()){retries=0;requestPlayback();}
  }
  if(K.matches){y.autoplay=false;y.removeAttribute("autoplay");y.pause();}
  if("IntersectionObserver" in window){
    new IntersectionObserver(([entry])=>{
      visible=entry.isIntersecting;
      clearRetry();
      if(canPlay()){retries=0;requestPlayback();}
    },{threshold:0.01}).observe(y);
  }else{
    window.addEventListener("scroll",checkVisibility,{passive:true});
  }
  y.addEventListener("canplay",requestPlayback);
  y.addEventListener("pause",scheduleRetry);
  y.addEventListener("playing",()=>{retries=0;clearRetry();});
  y.addEventListener("ended",()=>{if(canPlay()){y.currentTime=0;requestPlayback();}});
  document.addEventListener("visibilitychange",()=>{clearRetry();if(!document.hidden)checkVisibility();});
  window.addEventListener("pageshow",checkVisibility);
  window.addEventListener("resize",checkVisibility,{passive:true});
  document.addEventListener("pointerup",()=>{if(canPlay()&&y.paused){retries=0;requestPlayback();}},{passive:true});
  document.addEventListener("touchend",()=>{if(canPlay()&&y.paused){retries=0;requestPlayback();}},{passive:true});
  const motionChanged=()=>{clearRetry();if(K.matches){y.autoplay=false;y.removeAttribute("autoplay");y.pause();}else{y.autoplay=true;checkVisibility();}};
  if(K.addEventListener)K.addEventListener("change",motionChanged);else if(K.addListener)K.addListener(motionChanged);
  checkVisibility();
})();
const R=document.querySelector("#custom-form"),X=document.querySelector("#review-dialog"),M=document.querySelector("#review-form"),ie=document.querySelector("#message-dialog"),w=document.querySelector("#draft-message"),Q=document.querySelector("#draft-status");let j;const U=e=>{w.value=e,Q.textContent="",ie.showModal()};R.addEventListener("submit",e=>{e.preventDefault();const t=R.elements,r=["Bonjour Crafts Bois by Filali,","Je souhaite un devis pour une création sur mesure.",`Nom : ${t.customer.value.trim()}`,`Pièce : ${t.piece.value}`,t.dimensions.value.trim()&&`Dimensions : ${t.dimensions.value.trim()}`,t.wood.value.trim()&&`Essence souhaitée : ${t.wood.value.trim()}`,t.finish.value&&`Finition souhaitée : ${t.finish.value}`,t.city.value.trim()&&`Ville de livraison : ${t.city.value.trim()}`,`Projet : ${t.description.value.trim()}`];U(r.filter(Boolean).join(`
`))});b.addEventListener("click",e=>{const t=e.target.closest("[data-review]");t&&(j=u.find(({id:r})=>r===t.dataset.review),M.reset(),document.querySelector("#review-product").textContent=j.name,X.showModal())});M.addEventListener("submit",e=>{e.preventDefault();const t=M.elements,r=["Bonjour Crafts Bois by Filali, voici mon avis.",`Pièce : ${j.name}`,`Note : ${t.rating.value}/5`,`Référence ou nom de commande : ${t.reference.value.trim()}`,t.comment.value.trim()&&`Commentaire : ${t.comment.value.trim()}`];X.close(),U(r.filter(Boolean).join(`
`))});document.querySelector("#copy-draft").addEventListener("click",async()=>{let e=!1;try{await navigator.clipboard.writeText(w.value),e=!0}catch{w.focus(),w.select(),e=document.execCommand("copy")}Q.textContent=e?"Message copié.":"Sélectionnez et copiez le texte ci-dessus."});


/* Accessible product detail and direct messaging workflow. */
(function(){
 const dialog=document.querySelector("#product-dialog"), image=document.querySelector("#detail-image"), zoom=dialog.querySelector(".detail-zoom"), title=document.querySelector("#detail-title");
 let selected=null;
 const resetZoom=()=>{zoom.classList.remove("is-zoomed");zoom.setAttribute("aria-pressed","false");zoom.setAttribute("aria-label","Agrandir la photo");};
 document.querySelector("#product-grid").addEventListener("click",event=>{
  const trigger=event.target.closest("[data-detail]");
  if(!trigger)return;
  selected=u.find(product=>product.id===trigger.dataset.detail);
  if(!selected)return;
  resetZoom();image.src=selected.image;image.alt=selected.imageAlt;title.textContent=selected.name;
  document.querySelector("#detail-category").textContent=selected.categoryLabel;
  document.querySelector("#detail-description").textContent=selected.description;
  dialog.showModal();
 });
 zoom.addEventListener("click",()=>{const active=zoom.classList.toggle("is-zoomed");zoom.setAttribute("aria-pressed",String(active));zoom.setAttribute("aria-label",active?"Réduire la photo":"Agrandir la photo");});
 dialog.addEventListener("close",resetZoom);
 document.querySelector("#detail-add").addEventListener("click",()=>{if(!selected)return;const id=selected.id;i[id]=(i[id]||0)+1;I();dialog.close();d(selected.name+" ajouté à votre sélection.");});
 document.querySelector("#detail-custom").addEventListener("click",()=>{if(!selected)return;const form=document.querySelector("#custom-form"), type=selected.label==="Console"?"Table ou console":selected.label==="Miroir"?"Miroir":selected.label==="Luminaire"?"Lampe":selected.category==="objets"?"Objet décoratif":"Autre";form.elements.piece.value=type;const old=form.elements.description.value.trim();form.elements.description.value=("Je souhaite personnaliser : "+selected.name+"."+(old?"\n"+old:"")).slice(0,1200);dialog.close();document.querySelector("#sur-mesure").scrollIntoView({behavior:K.matches?"auto":"smooth"});form.elements.customer.focus({preventScroll:true});});
 document.querySelector("#send-draft").addEventListener("click",()=>{
  const draft=document.querySelector("#draft-message"), status=document.querySelector("#draft-status");
  let copied;
  try{copied=navigator.clipboard.writeText(draft.value);}catch{draft.focus();draft.select();try{copied=document.execCommand("copy")?Promise.resolve():Promise.reject();}catch{copied=Promise.reject();}}
  Promise.resolve(copied).then(()=>{status.textContent="Message copié. Collez-le dans Instagram et envoyez-le à l’atelier.";},()=>{status.textContent="Copie indisponible. Copiez le texte manuellement avant d’envoyer votre demande.";});
  window.open("https://ig.me/m/craftsbois_byfilali","_blank","noopener,noreferrer");
 });
})();

/* Keyboard navigation stays inside the selection panel. */
document.addEventListener("keydown",event=>{if(event.key!=="Tab"||g.getAttribute("aria-hidden")!=="false")return;const controls=[...g.querySelectorAll('button:not([disabled]),a[href],input:not([disabled])')].filter(el=>el.getClientRects().length&&!el.closest("[hidden]"));if(!controls.length)return;const first=controls[0],last=controls[controls.length-1];if(event.shiftKey&&(document.activeElement===first||!g.contains(document.activeElement))){event.preventDefault();last.focus();}else if(!event.shiftKey&&(document.activeElement===last||!g.contains(document.activeElement))){event.preventDefault();first.focus();}});
