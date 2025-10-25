// Minimal frontend JS for tabs and fetching /api/items
document.addEventListener('DOMContentLoaded', function(){
  // Storage guide search filter
  const storageSearch = document.getElementById('storage-search');
  const storageCards = document.querySelectorAll('#storage-guide-cards .card');
  if(storageSearch && storageCards.length){
    storageSearch.addEventListener('input', function(e){
      const q = (e.target.value || '').toLowerCase().trim();
      storageCards.forEach(card => {
        const name = (card.getAttribute('data-name')||'').toLowerCase();
        const desc = (card.getAttribute('data-desc')||'').toLowerCase();
        if(!q || name.includes(q) || desc.includes(q)){
          card.style.display = '';
        } else {
          card.style.display = 'none';
        }
      });
    });
  }

  // Utility: show toast
  function showToast(message, timeout=3000){
    const container = document.getElementById('toasts');
    if(!container) return;
    const t = document.createElement('div');
    t.className = 'toast';
    t.textContent = message;
    container.appendChild(t);
    setTimeout(()=>{ t.classList.add('hide'); setTimeout(()=>t.remove(),300) }, timeout);
  }

  // Inventory (localStorage)
  const INVENTORY_KEY = 'fwr_inventory_v1';
  function loadInventory(){
    try{ return JSON.parse(localStorage.getItem(INVENTORY_KEY) || '[]') }catch(e){ return [] }
  }
  function saveInventory(list){ localStorage.setItem(INVENTORY_KEY, JSON.stringify(list)); }

  function daysLeft(isoDate){
    try{
      const d = new Date(isoDate);
      const diff = Math.ceil((d - new Date()) / (1000*60*60*24));
      return diff;
    }catch(e){ return null }
  }

  function renderItems(items){
    const container = document.getElementById('items-list');
    if(!container) return;
    container.innerHTML = '';
    items.forEach(item => {
      const el = document.createElement('div');
      el.className = 'card item-card';
      const left = daysLeft(item.best_by);
      const badge = (left !== null) ? `<div class="badge-expiry">${left}d</div>` : '';
      el.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px">
          <div>
            <h3>${item.name}</h3>
            <div class="muted">${item.category}</div>
          </div>
          ${badge}
        </div>
        <p>Best by: ${new Date(item.best_by).toLocaleDateString()}</p>
        <p class="muted">${item.storage_tip}</p>
        <div style="display:flex;gap:8px;margin-top:8px">
          <button class="btn" data-id="${item.id}" data-action="details">Details</button>
          <button class="btn outline" data-id="${item.id}" data-action="add">Add to Inventory</button>
        </div>
      `;
      container.appendChild(el);
    });
  }

  function renderInventory(){
    const list = loadInventory();
    const container = document.getElementById('inventory-list');
    if(!container) return;
    container.innerHTML = '';
    if(list.length === 0){ container.innerHTML = '<div class="muted">No items in inventory</div>'; return }
    list.forEach(item => {
      const el = document.createElement('div');
      el.className = 'card';
      el.innerHTML = `
        <h3>${item.name}</h3>
        <div class="muted">${item.category}</div>
        <p>Best by: ${new Date(item.best_by).toLocaleDateString()}</p>
        <div style="margin-top:8px"><button class="btn outline" data-id="${item.id}" data-action="remove">Remove</button></div>
      `;
      container.appendChild(el);
    });
  }

  // Fetch and wire up
  let allItems = [];
  fetch('/api/items')
    .then(r => r.json())
    .then(items => { allItems = items; renderItems(items); })
    .catch(err => { console.warn('Could not load items', err); showToast('Could not load items') });

  // Click handlers for dynamic buttons (event delegation)
  document.body.addEventListener('click', (e)=>{
    const btn = e.target.closest('button');
    if(!btn) return;
    const action = btn.getAttribute('data-action');
    const id = btn.getAttribute('data-id');
    if(action === 'details' && id){
      const item = allItems.find(i=>String(i.id)===String(id));
      if(item) showItemModal(item);
    }
    if(action === 'add' && id){
      const item = allItems.find(i=>String(i.id)===String(id));
      if(item){
        const inv = loadInventory();
        if(inv.find(x=>x.id===item.id)){ showToast('Already in inventory'); return }
        inv.push(item); saveInventory(inv); showToast('Added to inventory');
      }
    }
    if(action === 'remove' && id){
      let inv = loadInventory();
      inv = inv.filter(x=>String(x.id)!==String(id)); saveInventory(inv); renderInventory(); showToast('Removed from inventory');
    }
  });

  // Search box
  const search = document.getElementById('search');
  if(search){
    search.addEventListener('input', (e)=>{
      const q = (e.target.value || '').toLowerCase().trim();
      if(!q){ renderItems(allItems); return }
      const filtered = allItems.filter(i=> (i.name||'').toLowerCase().includes(q) || (i.category||'').toLowerCase().includes(q));
      renderItems(filtered);
    });
  }

  // Inventory panel toggle
  const invPanel = document.getElementById('inventory-panel');
  const showInvBtn = document.getElementById('show-inventory');
  const closeInvBtn = document.getElementById('close-inventory');
  if(showInvBtn){ showInvBtn.addEventListener('click', ()=>{ renderInventory(); invPanel.style.display='block'; showToast('Inventory opened',1500)}); }
  if(closeInvBtn){ closeInvBtn.addEventListener('click', ()=>{ invPanel.style.display='none' }); }

  // Modal
  const modal = document.getElementById('item-modal');
  const modalBody = document.getElementById('modal-body');
  const modalClose = document.getElementById('modal-close');
  function showItemModal(item){
    if(!modal || !modalBody) return;
    modalBody.innerHTML = `<h2>${item.name}</h2><p class="muted">${item.category}</p><p>Best by: ${new Date(item.best_by).toLocaleDateString()}</p><p>${item.storage_tip}</p><div style="margin-top:12px"><button class='btn' data-id='${item.id}' data-action='add'>Add to Inventory</button></div>`;
    modal.style.display = 'flex';
  }
  function closeModal(){ if(modal) modal.style.display='none' }
  if(modalClose) modalClose.addEventListener('click', closeModal);
  if(modal) modal.addEventListener('click', (e)=>{ if(e.target===modal) closeModal(); });

  // Signup form handler, improved
  const signup = document.getElementById('signup');
  if(signup){
    signup.addEventListener('submit', function(e){
      e.preventDefault();
      const email = (document.getElementById('email')||{}).value;
      if(!email) return showToast('Enter your email');
      fetch('/api/feedback', {method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({email})})
        .then(r=> r.json())
        .then(()=> { showToast('Thanks! We received your email', 2500); signup.reset(); })
        .catch(()=> showToast('Could not submit right now'));
    });
  }

  // --- Community chat wiring ---
  const createRoomBtn = document.getElementById('create-room');
  const emailAInput = document.getElementById('email-a');
  const emailBInput = document.getElementById('email-b');
  const listForEmail = document.getElementById('list-for-email');
  const listRoomsBtn = document.getElementById('list-rooms');
  const roomsList = document.getElementById('rooms-list');
  const chatPanel = document.getElementById('chat-panel');
  const chatInfo = document.getElementById('chat-info');
  const chatMessages = document.getElementById('chat-messages');
  const chatFrom = document.getElementById('chat-from');
  const chatText = document.getElementById('chat-text');
  const sendMsgBtn = document.getElementById('send-msg');

  let activeRoomId = null;
  let pollInterval = null;

  function renderRooms(rooms){
    if(!roomsList) return;
    roomsList.innerHTML = '';
    if(!rooms || rooms.length === 0){ roomsList.innerHTML = '<div class="muted">No rooms found</div>'; return }
    rooms.forEach(r => {
      const d = document.createElement('div'); d.className = 'card';
      const members = r.members.join(' & ');
      d.innerHTML = `<div style="display:flex;justify-content:space-between;align-items:center"><div><strong>Room ${r.id}</strong><div class='muted'>${members}</div></div><div><button class='btn' data-room='${r.id}'>Open</button></div></div>`;
      roomsList.appendChild(d);
    });
  }

  function openRoom(room){
    activeRoomId = room.id;
    chatPanel.style.display = 'block';
    chatInfo.textContent = `Room ${room.id} — members: ${room.members.join(', ')}`;
    chatMessages.innerHTML = '';
    fetchMessages();
    if(pollInterval) clearInterval(pollInterval);
    pollInterval = setInterval(fetchMessages, 2000);
  }

  function fetchMessages(){
    if(!activeRoomId) return;
    fetch(`/api/community/rooms/${activeRoomId}/messages`)
      .then(r=> r.json())
      .then(msgs => {
        chatMessages.innerHTML = '';
        msgs.forEach(m => {
          const el = document.createElement('div');
          el.style.marginBottom = '8px';
          el.innerHTML = `<div style="font-size:0.85rem;color:#6b7280">${m.from} · ${new Date(m.ts).toLocaleTimeString()}</div><div>${m.text}</div>`;
          chatMessages.appendChild(el);
        });
        chatMessages.scrollTop = chatMessages.scrollHeight;
      }).catch(err => { console.warn('could not fetch msgs', err) });
  }

  function createOrOpenRoom(){
    const a = (emailAInput||{}).value || '';
    const b = (emailBInput||{}).value || '';
    if(!a || !b) return showToast('Enter both emails');
    fetch('/api/community/rooms', {method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({members:[a,b]})})
      .then(r=> r.json())
      .then(room => { openRoom(room); showToast('Room opened') })
      .catch(()=> showToast('Could not create room'));
  }

  function listRoomsForEmail(){
    const e = (listForEmail||{}).value || '';
    if(!e) return showToast('Enter an email to list rooms');
    fetch(`/api/community/rooms?email=${encodeURIComponent(e)}`)
      .then(r=> r.json())
      .then(rooms => renderRooms(rooms))
      .catch(()=> showToast('Could not list rooms'));
  }

  if(createRoomBtn) createRoomBtn.addEventListener('click', createOrOpenRoom);
  if(listRoomsBtn) listRoomsBtn.addEventListener('click', listRoomsForEmail);

  // Open room button from rooms list
  if(roomsList) roomsList.addEventListener('click', (e)=>{
    const btn = e.target.closest('button'); if(!btn) return;
    const rid = btn.getAttribute('data-room'); if(!rid) return;
    // fetch room details (rooms listing returns room object already, but keep simple)
    fetch(`/api/community/rooms?email=`).then(()=>{}).catch(()=>{});
    // Find room object from server by listing all and finding id
    fetch('/api/community/rooms')
      .then(r=> r.json())
      .then(list => {
        const room = list.find(x=>String(x.id)===String(rid));
        if(room) openRoom(room);
      });
  });

  if(sendMsgBtn){ sendMsgBtn.addEventListener('click', ()=>{
    const from = (chatFrom||{}).value || ''; const text = (chatText||{}).value || '';
    if(!activeRoomId) return showToast('Open a room first');
    if(!from || !text) return showToast('Enter your email and a message');
    fetch(`/api/community/rooms/${activeRoomId}/messages`, {method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({from, text})})
      .then(r=> r.json())
      .then(()=>{ chatText.value=''; fetchMessages(); })
      .catch(()=> showToast('Could not send message'));
  }); }

});

/* --- UI animation triggers (staggered reveals + counters) --- */
(function(){
  function animateOnLoad(){
    try{
      const heroContent = document.querySelector('.hero-content');
      const heroImage = document.querySelector('.hero-image');
      const sections = Array.from(document.querySelectorAll('main .section'));
      const cards = Array.from(document.querySelectorAll('.card'));
      const statValues = Array.from(document.querySelectorAll('.stats-row .big'));

      // basic hero animation
      if(heroContent) heroContent.classList.add('pop-in');
      if(heroImage) setTimeout(()=>heroImage.classList.add('pop-in'), 120);

      // stagger sections
      sections.forEach((s,i)=>{
        s.classList.add('anim-root');
        setTimeout(()=> s.classList.add('in-view'), 200 + i*120);
      });

      // stagger a few cards for quick effect (first 12)
      cards.slice(0,12).forEach((c,i)=>{
        c.classList.add('anim-root');
        setTimeout(()=>{ c.classList.add('in-view'); c.classList.add('fade-up'); }, 260 + i*60);
      });

      // stats counter (simple animated reveal)
      statValues.forEach((el, idx)=>{
        setTimeout(()=>{ el.classList.add('in-view');
          // simple count animation for numeric-like text
          const raw = el.textContent.replace(/[^0-9\.]/g,'');
          const num = parseFloat(raw) || 0;
          if(num){
            const start = Math.max(0, Math.floor(num*0.1));
            const steps = 24; let cur = start; let step = Math.max(1, Math.floor((num-start)/steps));
            const id = setInterval(()=>{
              cur += step; if(cur >= num){ cur = num; clearInterval(id); }
              el.textContent = String(cur) + (el.textContent.match(/[^0-9]*$/)||[''])[0];
            }, 28);
          }
        }, 360 + idx*140);
      });

    }catch(e){ console.warn('anim error', e) }
  }

  if(document.readyState === 'complete' || document.readyState === 'interactive'){
    setTimeout(animateOnLoad, 150);
  } else {
    window.addEventListener('DOMContentLoaded', ()=> setTimeout(animateOnLoad, 150));
  }

  // small toast animation hook: when toasts are added, add pop class
  const toasts = document.getElementById && document.getElementById('toasts');
  if(toasts){
    const obs = new MutationObserver((mut)=>{
      mut.forEach(m => {
        m.addedNodes && m.addedNodes.forEach(n=>{ if(n.classList && n.classList.contains('toast')){ n.classList.add('pop-in'); } });
      });
    });
    obs.observe(toasts, {childList:true});
  }

})();
