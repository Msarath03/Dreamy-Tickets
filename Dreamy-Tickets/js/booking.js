// Seat booking logic
let bookingState = {
  movieId:null, time:null, seats:[], type:'movie', team:null
};

function seatId(row,n){return `${row}${n}`}

function genSeatLayout(opts){
  // returns rows array: [{label,type,count,taken}]
  const isRomance = opts.isRomance;
  return [
    {label:'A',type:'standard',count:12},
    {label:'B',type:'standard',count:12},
    {label:'C',type:'standard',count:14},
    {label:'D',type:'premium',count:14},
    {label:'E',type:'premium',count:14},
    {label:'F',type:'premium',count:12},
    ...(isRomance ? [{label:'G',type:'couple',count:5}] : [])
  ];
}

function takenSeatsFor(id){
  // deterministic-ish "taken" based on id
  let h=0;for(const c of (id||'x'))h=(h*31+c.charCodeAt(0))%9973;
  const taken = new Set();
  const cnt = 18 + (h%14);
  for(let i=0;i<cnt;i++){taken.add(((h*7+i*37)%9973))}
  return taken;
}

function priceOf(type){return SEAT_PRICES[type]||220}

function renderSeatGrid(container, opts){
  const layout = genSeatLayout(opts);
  const taken = takenSeatsFor(opts.id+opts.time);
  let html = '';
  let groups = {standard:[],premium:[],couple:[]};
  layout.forEach(r=>groups[r.type].push(r));

  const labels = {standard:'Standard · ₹220',premium:'Premium · ₹380',couple:'Couple Box · ₹650'};
  for (const type of ['standard','premium','couple']){
    if (!groups[type].length) continue;
    html += `<div class="seat-section"><h4>${labels[type]}</h4>`;
    groups[type].forEach(row=>{
      html += `<div class="seat-row"><span class="row-label">${row.label}</span>`;
      const halfGap = type==='couple' ? 0 : Math.floor(row.count/2);
      for(let i=1;i<=row.count;i++){
        const sid = seatId(row.label,i);
        const sig = (row.label.charCodeAt(0)*100+i);
        const isTaken = [...taken].some(v=>v%200===sig%200);
        const cls = ['seat',type, isTaken?'taken':''].join(' ');
        html += `<button class="${cls}" data-id="${sid}" data-type="${type}" ${isTaken?'disabled':''}>${type==='couple'?'♥':i}</button>`;
        if (type!=='couple' && i===halfGap) html += '<span class="seat-gap"></span>';
      }
      html += `</div>`;
    });
    html += `</div>`;
  }
  html += `<div class="legend">
    <div class="legend-item"><div class="legend-box" style="background:var(--surface-2)"></div>Available</div>
    <div class="legend-item"><div class="legend-box" style="background:rgba(255,209,102,.12);border-color:rgba(255,209,102,.4)"></div>Premium</div>
    <div class="legend-item"><div class="legend-box" style="background:rgba(255,46,99,.15);border-color:rgba(255,46,99,.4)"></div>Couple</div>
    <div class="legend-item"><div class="legend-box" style="background:var(--grad-hero);border-color:transparent"></div>Selected</div>
    <div class="legend-item"><div class="legend-box" style="background:#2a2438"></div>Taken</div>
  </div>`;
  container.innerHTML = html;

  container.addEventListener('click',e=>{
    const btn = e.target.closest('.seat');
    if(!btn || btn.classList.contains('taken')) return;
    const id = btn.dataset.id, type = btn.dataset.type;
    const idx = bookingState.seats.findIndex(s=>s.id===id);
    if(idx>=0){bookingState.seats.splice(idx,1);btn.classList.remove('selected')}
    else{
      if(bookingState.seats.length>=10){toast('Max 10 seats','error');return}
      bookingState.seats.push({id,type,price:priceOf(type)});
      btn.classList.add('selected');
    }
    updateSummary();
  });
}

function updateSummary(){
  const el = document.getElementById('summary-content');
  if (!el) return;
  const seats = bookingState.seats;
  const subtotal = seats.reduce((s,x)=>s+x.price,0);
  const fee = seats.length ? Math.round(subtotal*0.05) : 0;
  const total = subtotal + fee;
  const seatList = seats.map(s=>s.id).join(', ') || '—';
  el.innerHTML = `
    <div class="summary-row"><span>Seats</span><span>${seatList}</span></div>
    <div class="summary-row"><span>Quantity</span><span>${seats.length}</span></div>
    <div class="summary-row"><span>Subtotal</span><span>₹${subtotal}</span></div>
    <div class="summary-row"><span>Convenience fee</span><span>₹${fee}</span></div>
    <div class="summary-total"><span>Total</span><span>₹${total}</span></div>
    <button class="btn btn-primary btn-block" style="margin-top:18px" id="proceed-btn" ${!seats.length?'disabled style="opacity:.4;cursor:not-allowed"':''}>Proceed to Pay</button>
  `;
  const btn = document.getElementById('proceed-btn');
  if (btn && seats.length){
    btn.onclick = ()=>{
      Store.setBooking({...bookingState, subtotal, fee, total, when: Date.now()});
      location.href = 'payment.html';
    };
  }
}

// 3D View
function init3DView(container){
  const stage = container.querySelector('.view3d-stage');
  let rotY = 0, dragging=false, startX=0, startRot=0;
  function render(){stage.style.transform=`rotateY(${rotY}deg)`}
  container.addEventListener('mousedown',e=>{dragging=true;startX=e.clientX;startRot=rotY});
  window.addEventListener('mouseup',()=>dragging=false);
  window.addEventListener('mousemove',e=>{if(!dragging)return;rotY=startRot+(e.clientX-startX)*0.4;render()});
  container.addEventListener('touchstart',e=>{dragging=true;startX=e.touches[0].clientX;startRot=rotY});
  container.addEventListener('touchend',()=>dragging=false);
  container.addEventListener('touchmove',e=>{if(!dragging)return;rotY=startRot+(e.touches[0].clientX-startX)*0.4;render()});
  container.querySelector('.left').onclick=()=>{rotY-=20;render()};
  container.querySelector('.right').onclick=()=>{rotY+=20;render()};
  // auto rotate
  let auto = setInterval(()=>{if(!dragging){rotY+=.3;render()}},40);
  render();
}

if (typeof window !== 'undefined'){
  window.bookingState=bookingState;
  window.renderSeatGrid=renderSeatGrid;
  window.updateSummary=updateSummary;
  window.init3DView=init3DView;
}
