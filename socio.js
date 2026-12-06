const seedPadron=[
 {id:'AVMP-0001',name:'Carlos Ejemplo',mission:'UNFICYP · FTA11',destination:'Chipre',period:'1998',status:'Activo'},
 {id:'AVMP-0002',name:'María Muestra',mission:'UNFICYP · FTA15',destination:'Chipre',period:'2000',status:'Activo'},
 {id:'AVMP-0003',name:'Elena Demostración',mission:'MINUSTAH',destination:'Haití',period:'2006',status:'Activo'}
];

const keyPadron='avmp_padron_demo_v5';
const keyFees='avmp_socio_fees_demo_v1';

let padron;
try {
  const local = JSON.parse(localStorage.getItem(keyPadron));
  padron = (local && local.length) ? local.filter(r=>r.id) : seedPadron;
} catch {
  padron = seedPadron;
}

if (!padron.length) padron = seedPadron;

let defaultFees = {
  'AVMP-0001': [
    { period: 'Noviembre 2026', due: '10/11/2026', amount: '$2.500', status: 'Pagado', receipt: 'REC-1102' },
    { period: 'Diciembre 2026', due: '10/12/2026', amount: '$2.500', status: 'Pagado', receipt: 'REC-1245' },
    { period: 'Enero 2027', due: '10/01/2027', amount: '$2.500', status: 'Pendiente', receipt: '-' }
  ],
  'AVMP-0002': [
    { period: 'Noviembre 2026', due: '10/11/2026', amount: '$2.500', status: 'Pagado', receipt: 'REC-1109' },
    { period: 'Diciembre 2026', due: '10/12/2026', amount: '$2.500', status: 'Pendiente', receipt: '-' }
  ]
};

let userFees;
try {
  userFees = JSON.parse(localStorage.getItem(keyFees)) || defaultFees;
} catch {
  userFees = defaultFees;
}

const $=id=>document.getElementById(id);
function esc(v){return String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}

function initSelect(){
  const sel = $('memberSelect');
  sel.innerHTML = padron.map(m => `<option value="${esc(m.id)}">${esc(m.name)} (${esc(m.id)})</option>`).join('');
  sel.addEventListener('change', () => loadMember(sel.value));
  if (padron.length > 0) loadMember(padron[0].id);
}

function loadMember(id){
  const m = padron.find(x => x.id === id) || padron[0];
  if (!m) return;

  $('cardName').textContent = m.name;
  $('cardNumber').textContent = m.id;
  $('cardMission').textContent = m.mission || 'Misión de Paz';
  $('cardPeriod').textContent = (m.destination || '') + ' (' + (m.period || 'Sin dato') + ')';

  // Generate QR Code URL via QuickChart QR API
  const qrData = encodeURIComponent(`AVMP CASCOS AZULES DE ARGENTINA\nSocio: ${m.name}\nMatricula: ${m.id}\nEstado: VIGENTE\nPersonería: A-5.577/2025`);
  $('qrImage').src = `https://quickchart.io/qr?text=${qrData}&size=150`;

  // Fees loading
  const fees = userFees[m.id] || [
    { period: 'Diciembre 2026', due: '10/12/2026', amount: '$2.500', status: 'Pagado', receipt: 'REC-001' }
  ];

  const tbody = $('feesTableBody');
  tbody.innerHTML = fees.map(f => `
    <tr>
      <td><b>${esc(f.period)}</b></td>
      <td>${esc(f.due)}</td>
      <td>${esc(f.amount)}</td>
      <td><span class="${f.status==='Pagado'?'status-paid':'status-pending'}">${esc(f.status)}</span></td>
      <td><small>${esc(f.receipt)}</small></td>
    </tr>
  `).join('');

  const hasPending = fees.some(f => f.status === 'Pendiente');
  const summaryPill = $('paymentSummaryPill');
  const feeStatusText = $('cardFeeStatus');

  if (hasPending) {
    summaryPill.textContent = 'Cuota Pendiente';
    summaryPill.className = 'demo-pill';
    feeStatusText.textContent = 'Pendiente de Pago';
    feeStatusText.className = '';
  } else {
    summaryPill.textContent = 'Al Día';
    summaryPill.className = 'demo-pill paid';
    feeStatusText.textContent = 'Al Día (Diciembre 2026)';
    feeStatusText.className = 'text-green';
  }
}

$('payForm').addEventListener('submit', e => {
  e.preventDefault();
  const selId = $('memberSelect').value;
  const period = $('payPeriod').value;

  if (!userFees[selId]) userFees[selId] = [];
  const list = userFees[selId];
  const existing = list.find(f => f.period === period);
  if (existing) {
    existing.status = 'Pagado (En Verificación)';
    existing.receipt = 'COMPROBANTE SUBIDO';
  } else {
    list.push({
      period: period,
      due: '10/12/2026',
      amount: '$2.500',
      status: 'Pagado (En Verificación)',
      receipt: 'COMPROBANTE SUBIDO'
    });
  }

  try { localStorage.setItem(keyFees, JSON.stringify(userFees)); } catch {}
  alert('¡Declaración de pago cargada con éxito en la simulación! Tesorería verificará el comprobante.');
  loadMember(selId);
});

initSelect();
