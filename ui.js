// ── SIDEBAR RENDERER ──
// Call renderSidebar('pageId') in each page's <body> first thing

function renderSidebar(activePage) {
  const user = FF.requireAuth();
  if (!user) return;

  const pendingTrips = FF.state.trips.filter(t => t.status === 'Draft').length;
  const shopCount = FF.state.vehicles.filter(v => v.status === 'In Shop').length;

  const navItems = [
    { id:'dashboard', href:'dashboard.html', icon:'⚡', label:'Command Center', section:'Overview' },
    { id:'vehicles', href:'vehicles.html', icon:'🚛', label:'Vehicle Registry', section:'Assets' },
    { id:'trips', href:'trips.html', icon:'📍', label:'Trip Dispatcher', badge: pendingTrips, section:'Assets' },
    { id:'maintenance', href:'maintenance.html', icon:'🔧', label:'Maintenance Logs', badge: shopCount || null, section:'Assets' },
    { id:'drivers', href:'drivers.html', icon:'👤', label:'Driver Profiles', section:'People' },
    { id:'fuel', href:'fuel.html', icon:'⛽', label:'Fuel & Expenses', section:'Finance' },
    { id:'analytics', href:'analytics.html', icon:'📊', label:'Analytics', section:'Finance' },
  ];

  let sections = {};
  navItems.forEach(item => {
    if (!sections[item.section]) sections[item.section] = [];
    sections[item.section].push(item);
  });

  let html = `
  <nav class="sidebar">
    <div class="sidebar-logo">
      <div class="logo-text">FleetFlow</div>
      <div class="logo-sub">Operations Hub</div>
    </div>
  `;

  Object.entries(sections).forEach(([section, items]) => {
    html += `<div class="nav-section"><div class="nav-label">${section}</div>`;
    items.forEach(item => {
      const badge = item.badge ? `<span class="nav-badge">${item.badge}</span>` : '';
      html += `<a class="nav-item${activePage === item.id ? ' active' : ''}" href="${item.href}">
        <span class="nav-icon">${item.icon}</span>
        ${item.label}
        ${badge}
      </a>`;
    });
    html += `</div>`;
  });

  html += `
    <div class="sidebar-footer">
      <div class="user-chip">
        <div class="avatar">${user.initials || user.name[0]}</div>
        <div>
          <div class="user-name">${user.name}</div>
          <div class="user-role">${user.role}</div>
        </div>
        <span style="margin-left:auto;color:var(--text3);cursor:pointer;font-size:18px" title="Logout" onclick="FF.logout()">⏏</span>
      </div>
    </div>
  </nav>`;

  document.body.insertAdjacentHTML('afterbegin', html);
}

// ── TOPBAR RENDERER ──
function renderTopbar(title, actions = '') {
  return `
  <div class="topbar">
    <div class="topbar-title">${title}</div>
    <div class="topbar-actions">${actions}</div>
  </div>`;
}

// ── PILL HELPER ──
function statusPill(s) {
  const map = {
    'Available':'pill-green','On Trip':'pill-blue','In Shop':'pill-orange',
    'Retired':'pill-gray','Draft':'pill-yellow','Dispatched':'pill-blue',
    'Completed':'pill-green','Cancelled':'pill-red',
    'On Duty':'pill-green','Off Duty':'pill-gray','Suspended':'pill-red',
    'Ongoing':'pill-orange'
  };
  return `<span class="pill ${map[s]||'pill-gray'}">${s}</span>`;
}

// ── ALERT HELPER ──
function showAlert(containerId, msg, type = 'error') {
  const el = document.getElementById(containerId);
  if (!el) return;
  const icons = { error:'⚠️', success:'✅', warn:'⚠️', info:'ℹ️' };
  el.innerHTML = `<div class="alert alert-${type}">${icons[type]} ${msg}</div>`;
  if (type !== 'error') setTimeout(() => el.innerHTML = '', 3500);
}

// ── MODAL HELPERS ──
function openModal(id) { document.getElementById(id).classList.add('open'); }
function closeModal(id) { document.getElementById(id).classList.remove('open'); }

// Close on overlay click
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.modal-overlay').forEach(overlay => {
    overlay.addEventListener('click', e => {
      if (e.target === overlay) overlay.classList.remove('open');
    });
  });
  // Set all date inputs to today
  document.querySelectorAll('input[type="date"]').forEach(el => {
    if (!el.value) el.value = FF.today();
  });
});
