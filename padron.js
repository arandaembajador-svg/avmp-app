const seed=[
 {id:'AVMP-0001',name:'Carlos Ejemplo',mission:'UNFICYP · FTA11',destination:'Chipre',period:'1998',status:'Activo'},
 {id:'AVMP-0002',name:'María Muestra',mission:'UNFICYP · FTA15',destination:'Chipre',period:'2000',status:'Activo'},
 {id:'AVMP-0003',name:'Elena Demostración',mission:'MINUSTAH',destination:'Haití',period:'2006',status:'Activo'},
 {id:'',name:'Jorge Prueba',mission:'UNMOGIP',destination:'India y Pakistán',period:'2004–2005',status:'Pendiente'}
];
const key='avmp_padron_demo_v5';
let records;try{records=JSON.parse(localStorage.getItem(key))||seed}catch{records=seed}
const $=id=>document.getElementById(id);
function esc(v){return String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
function render(){
 const q=$('q').value.trim().toLocaleLowerCase('es'), f=$('filter').value;
 const approved=records.filter(r=>r.id), pending=records.filter(r=>!r.id);
 const shown=records.filter(r=>(f==='all'||r.status===f)&&[r.id,r.name,r.mission,r.destination,r.period].join(' ').toLocaleLowerCase('es').includes(q));
 $('total').textContent=approved.length;$('numbered').textContent=approved.length;$('pending').textContent=pending.length;
 $('rows').innerHTML=shown.map(r=>`<tr><td class="number">${r.id?esc(r.id):'—'}</td><td>${esc(r.name)}</td><td>${esc(r.mission)}</td><td>${esc(r.destination)}</td><td>${esc(r.period)}</td><td><span class="status ${r.status==='Pendiente'?'pending':''}">${esc(r.status)}</span></td></tr>`).join('');
 $('empty').hidden=shown.length>0;
}
$('q').addEventListener('input',render);$('filter').addEventListener('change',render);render();