/* TFC – scripts communs. Renseignez les coordonnées dans CONTACT ci-dessous. */
var CONTACT={
  address:"",   // ex. "12 rue Exemple"
  city:"",      // ex. "Casablanca"
  phone:"",     // ex. "+212 6 00 00 00 00"
  email:"",     // ex. "contact@exemple.ma"
  MAP_EMBED_URL:"" // URL « Intégrer une carte » de Google Maps
};
(function(){
  var LS='tfc-lang',lang='fr';
  try{lang=localStorage.getItem(LS)||'fr'}catch(e){}
  if(!window.TR[lang])lang='fr';
  window.t=function(k){return (TR[lang]&&TR[lang][k])||TR.fr[k]||k};
  window.getLang=function(){return lang};
  function fillContact(){
    document.querySelectorAll('[data-c]').forEach(function(el){
      var v=CONTACT[el.dataset.c];
      if(v){el.textContent=v;el.removeAttribute('data-i18n')}else{el.textContent=t('todo');el.setAttribute('data-i18n','todo')}
    });
    var tel=document.querySelector('[data-act=tel]'),ml=document.querySelector('[data-act=mail]');
    if(tel&&CONTACT.phone){tel.href='tel:'+CONTACT.phone.replace(/[^\d+]/g,'');tel.classList.remove('disabled')}
    if(ml&&CONTACT.email){ml.href='mailto:'+CONTACT.email;ml.classList.remove('disabled')}
    var m=document.getElementById('map');
    if(m&&CONTACT.MAP_EMBED_URL)m.innerHTML='<iframe loading="lazy" src="'+CONTACT.MAP_EMBED_URL+'" title="Google Maps" referrerpolicy="no-referrer-when-downgrade"></iframe>';
  }
  function apply(){
    var d=TR[lang];
    document.documentElement.lang=lang;
    document.querySelectorAll('[data-i18n]').forEach(function(e){if(d[e.dataset.i18n]!==undefined)e.textContent=d[e.dataset.i18n]});
    ['alt','placeholder','aria-label','content'].forEach(function(a){
      document.querySelectorAll('[data-i18n-'+a+']').forEach(function(e){var v=d[e.getAttribute('data-i18n-'+a)];if(v!==undefined)e.setAttribute(a,v)})});
    document.querySelectorAll('[data-lang]').forEach(function(b){b.classList.toggle('on',b.dataset.lang===lang)});
    fillContact();
    if(window.onLangChange)window.onLangChange();
  }
  function setLang(l){lang=l;try{localStorage.setItem(LS,l)}catch(e){}apply()}
  document.querySelectorAll('[data-lang]').forEach(function(b){b.addEventListener('click',function(){setLang(b.dataset.lang)})});
  document.getElementById('yr').textContent=new Date().getFullYear();
  /* menu */
  var bg=document.getElementById('burger'),nav=document.getElementById('nav');
  function closeNav(){nav.classList.remove('open');bg.setAttribute('aria-expanded','false')}
  bg.addEventListener('click',function(){var o=nav.classList.toggle('open');bg.setAttribute('aria-expanded',o)});
  nav.querySelectorAll('a').forEach(function(a){a.addEventListener('click',closeNav)});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'){closeNav();closeLb()}});
  /* scroll */
  var hdr=document.getElementById('hdr'),tt=document.getElementById('totop');
  function onS(){var y=window.scrollY;hdr.classList.toggle('sc',y>10);tt.classList.toggle('on',y>500)}
  window.addEventListener('scroll',onS,{passive:true});onS();
  tt.addEventListener('click',function(){window.scrollTo({top:0,behavior:'smooth'})});
  /* apparition */
  var rv=document.querySelectorAll('.rv');
  if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12});rv.forEach(function(e){io.observe(e)})}
  else rv.forEach(function(e){e.classList.add('in')});
  /* filtres galerie */
  document.querySelectorAll('.fb').forEach(function(b){b.addEventListener('click',function(){
    document.querySelectorAll('.fb').forEach(function(x){x.classList.toggle('on',x===b)});
    document.querySelectorAll('.g-item').forEach(function(g){g.classList.toggle('hide',b.dataset.f!=='all'&&g.dataset.cat!==b.dataset.f)})})});
  /* lightbox */
  var lb=document.getElementById('lb'),lbi=document.getElementById('lbi');
  function closeLb(){if(lb)lb.hidden=true}
  if(lb){
    document.querySelectorAll('.g-item').forEach(function(g){g.addEventListener('click',function(e){e.preventDefault();lbi.src=g.getAttribute('href');lbi.alt=g.querySelector('img').alt;lb.hidden=false})});
    lb.addEventListener('click',function(e){if(e.target!==lbi)closeLb()});
  }
  apply();
})();
