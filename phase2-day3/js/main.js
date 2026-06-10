/* ═══════════════════════════════════════════════════════════════
   NEXUSADMIN — main.js  (FIXED)
   Navigation · User Table · Theme Toggle · All Interactions
═══════════════════════════════════════════════════════════════ */

'use strict';

/* ══════════════════════════════════════════
   DOM REFS
══════════════════════════════════════════ */
const sidebar        = document.getElementById('sidebar');
const sidebarOverlay = document.getElementById('sidebarOverlay');
const burgerBtn      = document.getElementById('burgerBtn');
const themeToggleBtn = document.getElementById('themeToggle');
const themeIconEl    = document.getElementById('themeIcon');
const prefDarkToggle = document.getElementById('prefDarkToggle');
const markAllReadBtn = document.getElementById('markAllRead');
const todayDateEl    = document.getElementById('todayDate');

/* ══════════════════════════════════════════
   TODAY DATE
══════════════════════════════════════════ */
function setTodayDate() {
  if (!todayDateEl) return;
  todayDateEl.textContent = new Date().toLocaleDateString('en-US', {
    weekday: 'short', month: 'short', day: 'numeric', year: 'numeric',
  });
}

/* ══════════════════════════════════════════
   SIDEBAR (mobile toggle)
══════════════════════════════════════════ */
function openSidebar()  {
  sidebar.classList.add('open');
  sidebarOverlay.classList.add('active');
  document.body.style.overflow = 'hidden';
}
function closeSidebar() {
  sidebar.classList.remove('open');
  sidebarOverlay.classList.remove('active');
  document.body.style.overflow = '';
}

burgerBtn.addEventListener('click', () =>
  sidebar.classList.contains('open') ? closeSidebar() : openSidebar());
sidebarOverlay.addEventListener('click', closeSidebar);

/* ══════════════════════════════════════════
   PAGE NAVIGATION
══════════════════════════════════════════ */
const navItems = document.querySelectorAll('.nav-item[data-page]');
const pages    = document.querySelectorAll('.page');

function switchPage(pageId) {
  /* hide all */
  pages.forEach(p => p.classList.remove('active'));
  navItems.forEach(n => n.classList.remove('active'));

  /* show target */
  const target = document.getElementById('page-' + pageId);
  if (target) target.classList.add('active');

  const nav = document.querySelector(`.nav-item[data-page="${pageId}"]`);
  if (nav) nav.classList.add('active');

  /*
    Charts must init AFTER the page is visible (display:block),
    otherwise canvas has 0 dimensions → single-bar bug.
    Use requestAnimationFrame to wait one paint cycle.
  */
  requestAnimationFrame(() => {
    if (pageId === 'dashboard')  { initRevenueChart(); initTrafficChart(); drawSparklines(); }
    if (pageId === 'revenue')    { initRevenueChart2(); }
    if (pageId === 'analytics')  { initGrowthChart(); initSessionChart(); }
  });

  if (window.innerWidth <= 991) closeSidebar();
}

navItems.forEach(item =>
  item.addEventListener('click', e => { e.preventDefault(); switchPage(item.dataset.page); })
);

/* Panel tabs (Monthly / Weekly / Daily) */
document.querySelectorAll('.ptab').forEach(tab => {
  tab.addEventListener('click', () => {
    tab.closest('.panel-tabs').querySelectorAll('.ptab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
  });
});

/* ══════════════════════════════════════════
   THEME TOGGLE
══════════════════════════════════════════ */
let currentTheme = localStorage.getItem('nexus-theme') || 'dark';

function applyTheme(theme) {
  currentTheme = theme;
  document.documentElement.setAttribute('data-theme', theme);
  localStorage.setItem('nexus-theme', theme);

  themeIconEl.className = theme === 'dark' ? 'bi bi-moon-fill' : 'bi bi-sun-fill';
  if (prefDarkToggle) prefDarkToggle.checked = theme === 'dark';

  /* Wait one frame so CSS vars update, then redraw charts */
  requestAnimationFrame(() => refreshCharts());
}

themeToggleBtn.addEventListener('click', () =>
  applyTheme(currentTheme === 'dark' ? 'light' : 'dark'));

if (prefDarkToggle) {
  prefDarkToggle.addEventListener('change', () =>
    applyTheme(prefDarkToggle.checked ? 'dark' : 'light'));
}

/* ══════════════════════════════════════════
   NOTIFICATIONS — mark all read
══════════════════════════════════════════ */
function markAllNotificationsRead() {
  document.querySelectorAll('.notif-item.unread').forEach(n => n.classList.remove('unread'));
  document.querySelectorAll('.notif-badge.new').forEach(b => b.remove());
  const dot = document.querySelector('#notifBtn .dot-badge');
  if (dot) dot.style.display = 'none';
}

if (markAllReadBtn) markAllReadBtn.addEventListener('click', markAllNotificationsRead);

document.getElementById('notifBtn')?.addEventListener('click', () => {
  switchPage('notifications');
});

/* ══════════════════════════════════════════
   USER TABLE
══════════════════════════════════════════ */
const ROWS_PER_PAGE = 8;
let currentPage   = 1;
let filteredUsers = [...USERS];   /* USERS defined in data.js */

function avatarUrl(user) {
  const bg = (AVATAR_COLORS[user.role] || '#6366f1').replace('#', '');
  return `https://ui-avatars.com/api/?name=${encodeURIComponent(user.name)}&background=${bg}&color=fff&size=32&rounded=true`;
}

function renderTable() {
  const tbody = document.getElementById('userTbody');
  if (!tbody) return;

  const start = (currentPage - 1) * ROWS_PER_PAGE;
  const slice = filteredUsers.slice(start, start + ROWS_PER_PAGE);

  if (!slice.length) {
    tbody.innerHTML = `<tr><td colspan="7" style="text-align:center;padding:32px;color:var(--text-muted)">No users found.</td></tr>`;
  } else {
    tbody.innerHTML = slice.map(u => `
      <tr>
        <td><input type="checkbox" style="accent-color:var(--accent-blue)"></td>
        <td>
          <div class="user-cell">
            <img src="${avatarUrl(u)}" alt="${u.name}" loading="lazy">
            <div>
              <div class="user-cell-name">${u.name}</div>
              <div class="user-cell-id">${u.id}</div>
            </div>
          </div>
        </td>
        <td>${u.email}</td>
        <td><span class="role-badge ${u.role.toLowerCase()}">${u.role}</span></td>
        <td><span class="status-badge ${u.status.toLowerCase()}">${u.status}</span></td>
        <td>${u.joined}</td>
        <td>
          <div class="action-btns">
            <button class="action-btn view" title="View"   onclick="viewUser('${u.id}')"><i class="bi bi-eye"></i></button>
            <button class="action-btn edit" title="Edit"   onclick="editUser('${u.id}')"><i class="bi bi-pencil"></i></button>
            <button class="action-btn del"  title="Delete" onclick="deleteUser('${u.id}')"><i class="bi bi-trash3"></i></button>
          </div>
        </td>
      </tr>`).join('');
  }

  renderPagination();
  updateTableInfo();
}

function renderPagination() {
  const wrap  = document.getElementById('pagination');
  if (!wrap) return;
  const total = Math.ceil(filteredUsers.length / ROWS_PER_PAGE);
  let html = '';

  /* Prev */
  html += `<button class="pg-btn" ${currentPage === 1 ? 'disabled' : ''} onclick="goPage(${currentPage - 1})">
             <i class="bi bi-chevron-left"></i></button>`;

  for (let i = 1; i <= total; i++) {
    if (i === 1 || i === total || (i >= currentPage - 1 && i <= currentPage + 1)) {
      html += `<button class="pg-btn ${i === currentPage ? 'active' : ''}" onclick="goPage(${i})">${i}</button>`;
    } else if (i === currentPage - 2 || i === currentPage + 2) {
      html += `<button class="pg-btn" style="pointer-events:none">…</button>`;
    }
  }

  /* Next */
  html += `<button class="pg-btn" ${currentPage === total ? 'disabled' : ''} onclick="goPage(${currentPage + 1})">
             <i class="bi bi-chevron-right"></i></button>`;

  wrap.innerHTML = html;
}

function updateTableInfo() {
  const el  = document.getElementById('tableInfo');
  if (!el) return;
  const s   = (currentPage - 1) * ROWS_PER_PAGE + 1;
  const e   = Math.min(currentPage * ROWS_PER_PAGE, filteredUsers.length);
  el.textContent = `Showing ${filteredUsers.length ? s : 0}–${e} of ${filteredUsers.length} users`;
}

function goPage(p) {
  const total = Math.ceil(filteredUsers.length / ROWS_PER_PAGE);
  if (p < 1 || p > total) return;
  currentPage = p;
  renderTable();
}

/* ── CRUD actions ── */
function viewUser(id) {
  const u = USERS.find(x => x.id === id);
  if (!u) return;
  alert(`👤 ${u.name}\n📧 ${u.email}\n🏷  Role: ${u.role}\n✅ Status: ${u.status}\n📅 Joined: ${u.joined}`);
}

function editUser(id) {
  const u = USERS.find(x => x.id === id);
  if (!u) return;
  const newName = prompt(`Edit name for ${u.name}:`, u.name);
  if (newName && newName.trim()) {
    u.name = newName.trim();
    filteredUsers = [...USERS].filter(applyFilters);
    renderTable();
  }
}

function deleteUser(id) {
  if (!confirm('Delete this user? This cannot be undone.')) return;
  const idx  = USERS.findIndex(x => x.id === id);
  if (idx > -1) USERS.splice(idx, 1);
  filteredUsers = USERS.filter(applyFilters);
  if ((currentPage - 1) * ROWS_PER_PAGE >= filteredUsers.length && currentPage > 1) currentPage--;
  renderTable();
}

/* ── Search & Filter ── */
function applyFilters(u) {
  const q = (document.getElementById('userSearch')?.value || '').toLowerCase();
  const r = document.getElementById('roleFilter')?.value   || '';
  const s = document.getElementById('statusFilter')?.value || '';
  return (
    (!q || u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q) || u.id.toLowerCase().includes(q)) &&
    (!r || u.role   === r) &&
    (!s || u.status === s)
  );
}

function filterUsers() {
  filteredUsers = USERS.filter(applyFilters);
  currentPage   = 1;
  renderTable();
}

document.getElementById('userSearch')  ?.addEventListener('input',  filterUsers);
document.getElementById('roleFilter')  ?.addEventListener('change', filterUsers);
document.getElementById('statusFilter')?.addEventListener('change', filterUsers);

/* Select-all checkbox */
document.getElementById('selectAll')?.addEventListener('change', function() {
  document.querySelectorAll('#userTbody input[type="checkbox"]')
    .forEach(cb => cb.checked = this.checked);
});

/* ══════════════════════════════════════════
   SETTINGS — Save buttons (demo feedback)
══════════════════════════════════════════ */
document.querySelectorAll('.settings-form .btn-primary-custom').forEach(btn => {
  btn.addEventListener('click', () => {
    const orig = btn.textContent;
    btn.textContent = '✓ Saved!';
    btn.style.background = '#22c55e';
    setTimeout(() => {
      btn.textContent = orig;
      btn.style.background = '';
    }, 2000);
  });
});

/* ══════════════════════════════════════════
   GLOBAL SEARCH (topbar) — quick page jump
══════════════════════════════════════════ */
const globalSearch = document.querySelector('.search-box input');
if (globalSearch) {
  globalSearch.addEventListener('keydown', e => {
    if (e.key !== 'Enter') return;
    const q = e.target.value.toLowerCase().trim();
    if (!q) return;
    const map = { user: 'users', revenue: 'revenue', task: 'tasks',
                  notif: 'notifications', setting: 'settings', analytic: 'analytics' };
    for (const [k, v] of Object.entries(map)) {
      if (q.includes(k)) { switchPage(v); e.target.value = ''; return; }
    }
  });
}

/* ══════════════════════════════════════════
   INIT
══════════════════════════════════════════ */
document.addEventListener('DOMContentLoaded', () => {
  setTodayDate();
  applyTheme(currentTheme);
  renderTable();

  /*
    Use requestAnimationFrame so the DOM is fully painted
    before Chart.js tries to measure canvas dimensions.
  */
  requestAnimationFrame(() => {
    setTimeout(() => {
      initAllCharts();   /* initAllCharts defined in charts.js */
    }, 60);
  });
});