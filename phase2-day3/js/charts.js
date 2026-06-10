/* ═══════════════════════════════════════════════════════════════
   NEXUSADMIN — charts.js  (FIXED)
   All charts use explicit pixel heights via wrapper divs.
   maintainAspectRatio: false  +  wrapper height = correct size
═══════════════════════════════════════════════════════════════ */

'use strict';

/* ── Theme helpers ── */
const isDark        = () => document.documentElement.getAttribute('data-theme') === 'dark';
const textColor     = () => isDark() ? '#8b90a7' : '#5a6080';
const gridColor     = () => isDark() ? 'rgba(255,255,255,0.07)' : 'rgba(0,0,0,0.07)';
const tooltipBg     = () => isDark() ? '#1e2130' : '#ffffff';
const tooltipTitle  = () => isDark() ? '#f0f2fa' : '#1a1d2e';
const expensesColor = () => isDark() ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.07)';

/* ── Shared tooltip config ── */
function tooltipCfg() {
  return {
    backgroundColor : tooltipBg(),
    titleColor      : tooltipTitle(),
    bodyColor       : textColor(),
    borderColor     : isDark() ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.08)',
    borderWidth     : 1,
    padding         : 10,
    cornerRadius    : 8,
  };
}

/* ── Shared axis config ── */
function xAxis() {
  return { grid: { display: false }, ticks: { color: textColor() }, border: { display: false } };
}
function yAxis(fmt) {
  return {
    grid  : { color: gridColor() },
    ticks : { color: textColor(), callback: fmt || (v => v) },
    border: { display: false },
  };
}

/* ══════════════════════════════════════════
   INSTANCES — kept so we can destroy on re-render
══════════════════════════════════════════ */
const charts = {};

function destroyIfExists(key) {
  if (charts[key]) { charts[key].destroy(); delete charts[key]; }
}

/* ══════════════════════════════════════════
   1.  REVENUE BAR CHART  (dashboard)
══════════════════════════════════════════ */
function initRevenueChart() {
  const canvas = document.getElementById('revenueChart');
  if (!canvas) return;
  destroyIfExists('revenue');

  charts['revenue'] = new Chart(canvas, {
    type : 'bar',
    data : {
      labels   : ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'],
      datasets : [
        {
          label           : 'Revenue',
          data            : [12400,18200,14800,21000,16500,24800,19200,27400,22100,31500,28000,34200],
          backgroundColor : '#6366f1',
          borderRadius    : 6,
          borderSkipped   : false,
          hoverBackgroundColor: '#818cf8',
        },
        {
          label           : 'Expenses',
          data            : [8200,11500,9800,13200,11000,15400,12800,17200,14500,19800,17200,20100],
          backgroundColor : expensesColor(),
          borderRadius    : 6,
          borderSkipped   : false,
        },
      ],
    },
    options: {
      responsive         : true,
      maintainAspectRatio: false,
      plugins: {
        legend : {
          display  : true,
          position : 'top',
          align    : 'end',
          labels   : {
            color         : textColor(),
            boxWidth      : 10,
            boxHeight     : 10,
            borderRadius  : 3,
            useBorderRadius: true,
            padding       : 16,
            font          : { size: 11, family: "'Poppins', Arial, sans-serif" },
          },
        },
        tooltip: { ...tooltipCfg(), mode: 'index', intersect: false,
          callbacks: { label: c => ` $${c.raw.toLocaleString()}` } },
      },
      scales: {
        x: xAxis(),
        y: yAxis(v => '$' + (v / 1000) + 'k'),
      },
      animation: { duration: 700, easing: 'easeInOutQuart' },
    },
  });
}

/* ══════════════════════════════════════════
   2.  TRAFFIC DONUT  (dashboard)
══════════════════════════════════════════ */
const TRAFFIC_LABELS = ['Organic','Direct','Referral','Social'];
const TRAFFIC_DATA   = [42, 28, 18, 12];
const TRAFFIC_COLORS = ['#6366f1','#14b8a6','#f59e0b','#8b5cf6'];

function initTrafficChart() {
  const canvas = document.getElementById('trafficChart');
  if (!canvas) return;
  destroyIfExists('traffic');

  charts['traffic'] = new Chart(canvas, {
    type : 'doughnut',
    data : {
      labels   : TRAFFIC_LABELS,
      datasets : [{
        data           : TRAFFIC_DATA,
        backgroundColor: TRAFFIC_COLORS,
        borderWidth    : 0,
        hoverOffset    : 8,
        spacing        : 3,
        borderRadius   : 4,
      }],
    },
    options: {
      responsive         : true,
      maintainAspectRatio: false,
      cutout : '72%',
      plugins: {
        legend : { display: false },
        tooltip: { ...tooltipCfg(), callbacks: { label: c => ` ${c.label}: ${c.raw}%` } },
      },
      animation: { duration: 700 },
    },
  });

  /* legend */
  const leg = document.getElementById('trafficLegend');
  if (leg) {
    leg.innerHTML = TRAFFIC_LABELS.map((l, i) => `
      <li>
        <span style="background:${TRAFFIC_COLORS[i]};display:inline-block;width:10px;height:10px;border-radius:3px;"></span>
        <span>${l}</span>
        <span>${TRAFFIC_DATA[i]}%</span>
      </li>`).join('');
  }
}

/* ══════════════════════════════════════════
   3.  REVENUE LINE CHART  (revenue page)
══════════════════════════════════════════ */
function initRevenueChart2() {
  const canvas = document.getElementById('revenueChart2');
  if (!canvas) return;
  destroyIfExists('revenue2');

  charts['revenue2'] = new Chart(canvas, {
    type : 'line',
    data : {
      labels   : ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'],
      datasets : [{
        label              : 'Revenue',
        data               : [12400,18200,14800,21000,16500,24800,19200,27400,22100,31500,28000,34200],
        borderColor        : '#6366f1',
        backgroundColor    : function(ctx) {
          const g = ctx.chart.ctx.createLinearGradient(0, 0, 0, 280);
          g.addColorStop(0, 'rgba(99,102,241,0.25)');
          g.addColorStop(1, 'rgba(99,102,241,0.00)');
          return g;
        },
        borderWidth        : 2.5,
        pointBackgroundColor: '#6366f1',
        pointRadius        : 4,
        pointHoverRadius   : 7,
        fill               : true,
        tension            : 0.45,
      }],
    },
    options: {
      responsive         : true,
      maintainAspectRatio: false,
      plugins: {
        legend : { display: false },
        tooltip: { ...tooltipCfg(), callbacks: { label: c => ` $${c.raw.toLocaleString()}` } },
      },
      scales: {
        x: xAxis(),
        y: yAxis(v => '$' + (v / 1000) + 'k'),
      },
      animation: { duration: 700 },
    },
  });
}

/* ══════════════════════════════════════════
   4.  USER GROWTH LINE  (analytics)
══════════════════════════════════════════ */
function initGrowthChart() {
  const canvas = document.getElementById('growthChart');
  if (!canvas) return;
  destroyIfExists('growth');

  charts['growth'] = new Chart(canvas, {
    type : 'line',
    data : {
      labels   : ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'],
      datasets : [
        {
          label              : 'New Users',
          data               : [320,480,390,620,550,780,660,900,820,1050,970,1200],
          borderColor        : '#14b8a6',
          backgroundColor    : 'rgba(20,184,166,0.10)',
          borderWidth        : 2.5,
          pointBackgroundColor: '#14b8a6',
          pointRadius        : 3,
          pointHoverRadius   : 6,
          fill               : true,
          tension            : 0.4,
        },
        {
          label              : 'Churned',
          data               : [80,120,90,140,110,160,130,180,150,190,170,220],
          borderColor        : '#ef4444',
          backgroundColor    : 'rgba(239,68,68,0.07)',
          borderWidth        : 2.5,
          pointBackgroundColor: '#ef4444',
          pointRadius        : 3,
          pointHoverRadius   : 6,
          fill               : true,
          tension            : 0.4,
        },
      ],
    },
    options: {
      responsive         : true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          display : true,
          position: 'top',
          align   : 'end',
          labels  : { color: textColor(), boxWidth: 10, boxHeight: 3, padding: 16,
                      font: { size: 11, family: "'Poppins', Arial, sans-serif" } },
        },
        tooltip: { ...tooltipCfg(), mode: 'index', intersect: false },
      },
      scales: {
        x: xAxis(),
        y: yAxis(),
      },
      animation: { duration: 700 },
    },
  });
}

/* ══════════════════════════════════════════
   5.  SESSION POLAR AREA  (analytics)
══════════════════════════════════════════ */
function initSessionChart() {
  const canvas = document.getElementById('sessionChart');
  if (!canvas) return;
  destroyIfExists('session');

  charts['session'] = new Chart(canvas, {
    type : 'polarArea',
    data : {
      labels   : ['Desktop','Mobile','Tablet','TV','Other'],
      datasets : [{
        data           : [48, 32, 12, 5, 3],
        backgroundColor: [
          'rgba(99,102,241,0.75)',
          'rgba(20,184,166,0.75)',
          'rgba(245,158,11,0.75)',
          'rgba(139,92,246,0.75)',
          'rgba(239,68,68,0.75)',
        ],
        borderWidth: 0,
        spacing    : 3,
      }],
    },
    options: {
      responsive         : true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          display : true,
          position: 'right',
          labels  : { color: textColor(), font: { size: 11, family: "'Poppins', Arial, sans-serif" }, padding: 14 },
        },
        tooltip: tooltipCfg(),
      },
      scales: {
        r: { grid: { color: gridColor() }, ticks: { display: false } },
      },
      animation: { duration: 700 },
    },
  });
}

/* ══════════════════════════════════════════
   SPARKLINES  (stat cards)
══════════════════════════════════════════ */
function drawSparklines() {
  document.querySelectorAll('.stat-sparkline').forEach(el => {
    const values = (el.dataset.values || '').split(',').map(Number);
    if (!values.length) return;

    el.innerHTML = '';
    const canvas  = document.createElement('canvas');
    const w = 90, h = 46;
    canvas.width  = w;
    canvas.height = h;
    el.appendChild(canvas);

    const ctx = canvas.getContext('2d');
    const max = Math.max(...values), min = Math.min(...values);
    const range = max - min || 1;
    const step  = w / (values.length - 1);

    const pts = values.map((v, i) => ({
      x: i * step,
      y: h - ((v - min) / range) * (h * 0.75) - h * 0.1,
    }));

    ctx.beginPath();
    ctx.moveTo(pts[0].x, pts[0].y);
    for (let i = 1; i < pts.length; i++) {
      const cpx = (pts[i - 1].x + pts[i].x) / 2;
      ctx.bezierCurveTo(cpx, pts[i - 1].y, cpx, pts[i].y, pts[i].x, pts[i].y);
    }
    ctx.strokeStyle = '#6366f1';
    ctx.lineWidth   = 2;
    ctx.stroke();
  });
}

/* ══════════════════════════════════════════
   PUBLIC API
══════════════════════════════════════════ */
function initAllCharts() {
  initRevenueChart();
  initTrafficChart();
  // revenue2, growth, session init lazily when their pages are shown
  setTimeout(drawSparklines, 80);
}

function refreshCharts() {
  /* Called after theme change – re-build whichever are active */
  Object.keys(charts).forEach(k => { charts[k] && charts[k].destroy(); delete charts[k]; });
  initAllCharts();

  const active = document.querySelector('.page.active');
  if (!active) return;
  const pid = active.id.replace('page-', '');
  if (pid === 'revenue')   initRevenueChart2();
  if (pid === 'analytics') { initGrowthChart(); initSessionChart(); }
}