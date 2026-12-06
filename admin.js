const initialRequests = [
 {id:'DEMO-001',name:'Carlos Ejemplo',email:'carlos.ejemplo@example.invalid',date:'03/12/2026',mission:'UNFICYP · FTA11',place:'Chipre',period:'1998',status:'Recibida',docs:'No adjuntó documentación (opcional)',note:''},
 {id:'DEMO-002',name:'María Muestra',email:'maria.muestra@example.invalid',date:'02/12/2026',mission:'UNFICYP · FTA15',place:'Chipre',period:'2000',status:'En verificación',docs:'Acreditación adjunta (dato ficticio)',note:'Consultar antecedentes con autorización.'},
 {id:'DEMO-003',name:'Jorge Prueba',email:'jorge.prueba@example.invalid',date:'29/11/2026',mission:'UNMOGIP',place:'India y Pakistán',period:'2004–2005',status:'Pendiente de información',docs:'Sin archivos adjuntos',note:'Solicitar precisión del período si el interesado puede aportarla.'},
 {id:'DEMO-004',name:'Elena Demostración',email:'elena.demo@example.invalid',date:'25/11/2026',mission:'MINUSTAH',place:'Haití',period:'2006',status:'Aprobada',docs:'Documentación opcional revisada (dato ficticio)',note:'Ejemplo de resolución; no representa un alta real.'}
];
const storageKey='avmp_admin_demo_v4';
let requests;
try { requests=JSON.parse(localStorage.getItem(storageKey)) || initialRequests; } catch { requests=initialRequests; }
let selectedId=null;
const $=id=>document.getElementById(id);
const statusClass=s=>({'Recibida':'received','En verificación':'review','Pendiente de información':'pending','Aprobada':'approved','No aprobada':'rejected'}[s]||'');
function render(){
 const q=$('searchInput').value.trim().toLocaleLowerCase('es'); const filter=$('statusFilter').value;
 const shown=requests.filter(r=>(filter==='all'||r.status===filter)&&[r.name,r.mission,r.place,r.period,r.id].join(' ').toLocaleLowerCase('es').includes(q));
 $('requestsBody').innerHTML=shown.map(r=>`<tr><td><strong>${esc(r.name)}</strong><small>${esc(r.id)}</small></td><td>${esc(r.mission)}<small>${esc(r.place)} · ${esc(r.period)}</small></td><td>${esc(r.date)}</td><td><span class="status ${statusClass(r.status)}">${esc(r.status)}</span></td><td><button class="open-btn" data-open="${esc(r.id)}">Revisar</button></td></tr>`).join('');
 $('emptyState').hidden=shown.length>0;
 $('totalCount').textContent=requests.length; $('receivedCount').textContent=requests.filter(r=>r.status==='Recibida').length; $('reviewCount').textContent=requests.filter(r=>r.status==='En verificación').length; $('resolvedCount').textContent=requests.filter(r=>['Aprobada','No aprobada'].includes(r.status)).length;
 document.querySelectorAll('[data-open]').forEach(b=>b.addEventListener('click',()=>openDetail(b.dataset.open)));
}
function esc(v){return String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
function openDetail(id){const r=requests.find(x=>x.id===id);if(!r)return;selectedId=id;$('detailTitle').textContent=r.name;$('detailContent').innerHTML=`<div class="detail-grid"><div class="detail-item"><span>Identificador</span><b>${esc(r.id)}</b></div><div class="detail-item"><span>Fecha de recepción</span><b>${esc(r.date)}</b></div><div class="detail-item"><span>Correo ficticio</span><b>${esc(r.email)}</b></div><div class="detail-item"><span>Misión / contingente</span><b>${esc(r.mission)}</b></div><div class="detail-item"><span>Lugar</span><b>${esc(r.place)}</b></div><div class="detail-item"><span>Año / período</span><b>${esc(r.period)}</b></div><div class="detail-item"><span>Documentación</span><b>${esc(r.docs)}</b></div><div class="detail-item"><span>Estado actual</span><b>${esc(r.status)}</b></div></div>`;$('statusChange').value=r.status;$('internalNote').value=r.note||'';$('detailBackdrop').hidden=false;}
function close(){ $('detailBackdrop').hidden=true; selectedId=null; }
$('requestsBody').addEventListener('click',e=>{const b=e.target.closest('[data-open]');if(b)openDetail(b.dataset.open);});
$('searchInput').addEventListener('input',render);$('statusFilter').addEventListener('change',render);
$('closeDetail').addEventListener('click',close);$('cancelDetail').addEventListener('click',close);$('detailBackdrop').addEventListener('click',e=>{if(e.target===$('detailBackdrop'))close();});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('detailBackdrop').hidden)close();});
$('saveDecision').addEventListener('click',()=>{const r=requests.find(x=>x.id===selectedId);if(!r)return;r.status=$('statusChange').value;r.note=$('internalNote').value;try{localStorage.setItem(storageKey,JSON.stringify(requests));}catch{}
    // Connect approval with RNA-AVMP Padron
    if (r.status === 'Aprobada') {
      const padronKey = 'avmp_padron_demo_v5';
      let padron = [];
      try { padron = JSON.parse(localStorage.getItem(padronKey)) || []; } catch { padron = []; }
      const alreadyInPadron = padron.some(p => p.name.trim().toLowerCase() === r.name.trim().toLowerCase());
      if (!alreadyInPadron) {
        const approvedCount = padron.filter(p => p.id).length + 1;
        const nextId = 'AVMP-' + String(approvedCount).padStart(4, '0');
        padron.push({
          id: nextId,
          name: r.name,
          mission: r.mission,
          destination: r.place,
          period: r.period,
          status: 'Activo'
        });
        try { localStorage.setItem(padronKey, JSON.stringify(padron)); } catch {}
      }
    }
close();render();alert('Cambio guardado en esta demostración local. No se transmitió a la AVMP.');});
render();
