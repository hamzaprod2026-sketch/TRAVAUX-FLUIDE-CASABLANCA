/* TFC – validation du formulaire de contact.
   Pour envoyer réellement les demandes : renseignez ENDPOINT (ex. Formspree, Web3Forms, API maison). */
(function(){
  var ENDPOINT=""; // ex. "https://formspree.io/f/xxxxxxx"
  var f=document.getElementById('cf'),st=document.getElementById('fs');
  var rules={lname:'req',fname:'req',email:'mail',phone:'tel',domain:'req',subject:'req',message:'min',priv:'chk'};
  function check(id){
    var el=document.getElementById(id),v=(el.value||'').trim(),m='';
    if(rules[id]==='chk'){if(!el.checked)m='v_priv'}
    else if(!v)m='v_req';
    else if(rules[id]==='mail'&&!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v))m='v_mail';
    else if(rules[id]==='tel'&&!/^\+?[\d\s().-]{8,18}$/.test(v))m='v_tel';
    else if(rules[id]==='min'&&v.length<10)m='v_min';
    el.closest('.f').classList.toggle('bad',!!m);
    el.setAttribute('aria-invalid',!!m);
    var e=document.getElementById('e-'+id);e.dataset.k=m;e.textContent=m?t(m):'';
    return !m;
  }
  Object.keys(rules).forEach(function(id){var el=document.getElementById(id);el.addEventListener('blur',function(){check(id)});el.addEventListener('input',function(){if(el.closest('.f').classList.contains('bad'))check(id)})});
  var p=new URLSearchParams(location.search).get('domain');if(p&&document.querySelector('#domain option[value="'+p+'"]'))document.getElementById('domain').value=p;
  window.onLangChange=function(){document.querySelectorAll('.err').forEach(function(e){if(e.dataset.k)e.textContent=t(e.dataset.k)});if(st.dataset.k)st.textContent=t(st.dataset.k)};
  function say(k,bad){st.dataset.k=k;st.textContent=t(k);st.classList.toggle('bad',!!bad)}
  f.addEventListener('submit',function(ev){
    ev.preventDefault();
    var ok=Object.keys(rules).map(check).every(Boolean);
    if(!ok){say('v_fix',true);var b=f.querySelector('.bad input,.bad select,.bad textarea');if(b)b.focus();return}
    if(!ENDPOINT){say('v_ok_demo');return}
    fetch(ENDPOINT,{method:'POST',headers:{'Accept':'application/json'},body:new FormData(f)})
      .then(function(r){if(!r.ok)throw 0;say('v_ok');f.reset()}).catch(function(){say('v_fail',true)});
  });
})();
