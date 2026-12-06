const nav=document.getElementById('mainNav');
document.getElementById('menuToggle').addEventListener('click',()=>{const open=nav.classList.toggle('open');document.getElementById('menuToggle').setAttribute('aria-expanded',String(open));});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>nav.classList.remove('open')));
document.querySelectorAll('[data-go="socios"]').forEach(b=>b.addEventListener('click',()=>{document.getElementById('socios').scrollIntoView({behavior:'smooth'});nav.classList.remove('open')}));
document.getElementById('year').textContent=new Date().getFullYear();
const toast=document.getElementById('toast');let toastTimer;function showToast(message){toast.textContent=message;toast.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove('show'),3500)}
document.getElementById('joinForm').addEventListener('submit',e=>{e.preventDefault();const form=e.currentTarget;if(!form.reportValidity())return;const d=new FormData(form);const fileInput=document.getElementById('supportFiles');const fileNames=[...fileInput.files].map(f=>f.name);const subject=encodeURIComponent('Consulta de afiliación – AVMP');const body=encodeURIComponent(`SOLICITUD DE AFILIACIÓN / CONSULTA INICIAL

Nombre: ${d.get('nombre')}
Correo: ${d.get('email')}
Teléfono: ${d.get('telefono')||'No informado'}
Provincia: ${d.get('provincia')||'No informada'}

ANTECEDENTES DE MISIÓN (datos opcionales)
Misión o contingente: ${d.get('mision')||'No informado'}
Número de misión/contingente: ${d.get('numero_mision')||'No informado'}
Lugar o país: ${d.get('lugar_mision')||'No informado'}
Año o período: ${d.get('periodo_mision')||'No informado'}

Otros datos:
${d.get('mensaje')||'Sin datos adicionales'}

Archivos seleccionados en este dispositivo (NO adjuntados): ${fileNames.length?fileNames.join(', '):'Ninguno'}

La persona autorizó el uso de los datos para gestionar y evaluar esta consulta de afiliación.`);document.getElementById('joinFeedback').textContent='Se abrirá tu aplicación de correo con los datos escritos. Revisá el mensaje antes de enviarlo. Los archivos seleccionados no se adjuntan en esta versión de prueba.';window.location.href=`mailto:vmpargentina@yahoo.com?subject=${subject}&body=${body}`;});
document.getElementById('loginInfo').addEventListener('click',()=>{document.getElementById('loginFeedback').textContent='El acceso privado se habilitará en una etapa posterior, cuando estén configurados el padrón y la autenticación segura.'});
if('serviceWorker' in navigator && location.protocol.startsWith('http')){window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}));}
