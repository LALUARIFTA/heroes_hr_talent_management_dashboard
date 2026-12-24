/* =========================================================================
   1. STATE, DEFAULT DATASET & SAFE LOCALSTORAGE PERSISTENCE
========================================================================= */
const STORAGE_KEY = 'heroes_hr_dashboard_v1';

const DEFAULT_DATA = {
  theme: 'light',
  activeView: 'dashboard',
  dashboardSegment: 'company', // 'company' | 'jobseekers'
  statisticRange: 'Last Week', // 'Last Week' | 'Last Month' | 'Last Quarter' | 'This Year'
  heatmapRange: 'Month',       // 'Month' | 'Quarter' | 'Year'
  credits: 567,
  companyName: 'Heroes HQ',
  notifications: [
    { id: 'n1', title: 'New Applicant for Senior Product Designer', time: '4m ago', unread: true, type: 'job' },
    { id: 'n2', title: 'Albert Richardson marked Free for project', time: '32m ago', unread: true, type: 'team' },
    { id: 'n3', title: 'Monthly Turnover Report is ready to review', time: '2h ago', unread: true, type: 'analytics' },
    { id: 'n4', title: '100 Hero Credits added to workspace balance', time: 'Yesterday', unread: false, type: 'credit' }
  ],
  employees: [
    { id: 'emp-1', name: 'Albert Richardson', email: 'albertrich12@gmail.com', role: 'Product Manager', department: 'Product', length: '1 year 6 months 15 days', productivity: 'High', status: 'Free for project', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=140&q=80', salary: '$132,000', location: 'San Francisco, US' },
    { id: 'emp-2', name: 'Erik Abrams', email: 'abrams31@gmail.com', role: 'UI/UX Designer', department: 'Design', length: '8 months 30 days', productivity: 'Low', status: 'Free for project', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=140&q=80', salary: '$104,000', location: 'Austin, US' },
    { id: 'emp-3', name: 'Clara Vance', email: 'clara.vance@heroes.io', role: 'Staff Frontend Engineer', department: 'Engineering', length: '2 years 4 months 10 days', productivity: 'High', status: 'On project', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=140&q=80', salary: '$158,000', location: 'New York, US' },
    { id: 'emp-4', name: 'Marcus Chen', email: 'm.chen@heroes.io', role: 'People Operations Lead', department: 'HR & People', length: '1 year 11 months 5 days', productivity: 'Medium', status: 'On project', avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=140&q=80', salary: '$118,000', location: 'Seattle, US' },
    { id: 'emp-5', name: 'Sophia Patel', email: 'sophia.p@heroes.io', role: 'Data Scientist', department: 'Engineering', length: '1 year 2 months 18 days', productivity: 'High', status: 'Free for project', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=140&q=80', salary: '$142,000', location: 'London, UK' },
    { id: 'emp-6', name: 'Daniel Morales', email: 'dmorales@heroes.io', role: 'Growth Strategist', department: 'Marketing', length: '6 months 12 days', productivity: 'Medium', status: 'On leave', avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=140&q=80', salary: '$98,000', location: 'Toronto, CA' },
    { id: 'emp-7', name: 'Hannah Lindqvist', email: 'hannah.l@heroes.io', role: 'Design Systems Lead', department: 'Design', length: '3 years 1 month 4 days', productivity: 'High', status: 'On project', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=140&q=80', salary: '$148,000', location: 'Stockholm, SE' },
    { id: 'emp-8', name: 'Liam O’Connor', email: 'liam.oc@heroes.io', role: 'Backend Architect', department: 'Engineering', length: '1 year 9 months 22 days', productivity: 'Medium', status: 'Free for project', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=140&q=80', salary: '$152,000', location: 'Dublin, IE' }
  ],
  jobSeekers: [
    { id: 'js-1', name: 'Maya Lin', email: 'maya.lin@talent.co', role: 'Senior Product Designer', department: 'Design', length: '5 years exp', productivity: 'High', status: 'Interviewing', avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=140&q=80', salary: '$135,000', location: 'Remote' },
    { id: 'js-2', name: 'Noah Brooks', email: 'noah.brooks@dev.io', role: 'Full-Stack Engineer', department: 'Engineering', length: '4 years exp', productivity: 'High', status: 'Shortlisted', avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=140&q=80', salary: '$140,000', location: 'Berlin, DE' },
    { id: 'js-3', name: 'Elena Rostova', email: 'elena.r@mail.com', role: 'HR Business Partner', department: 'HR & People', length: '6 years exp', productivity: 'Medium', status: 'Offer Sent', avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=140&q=80', salary: '$115,000', location: 'London, UK' },
    { id: 'js-4', name: 'Lucas Meyer', email: 'lucas.m@product.io', role: 'Product Manager', department: 'Product', length: '3 years exp', productivity: 'Low', status: 'Screening', avatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=140&q=80', salary: '$122,000', location: 'Amsterdam, NL' }
  ],
  jobs: [
    { id: 'job-1', title: 'Senior Product Designer', department: 'Design', location: 'Remote (US/EU)', type: 'Full-time', applicants: 48, salary: '$130k – $155k', status: 'Active', posted: '2 days ago' },
    { id: 'job-2', title: 'Staff Frontend Engineer', department: 'Engineering', location: 'San Francisco, CA', type: 'Full-time', applicants: 64, salary: '$165k – $190k', status: 'Active', posted: '5 days ago' },
    { id: 'job-3', title: 'Technical Recruiter', department: 'HR & People', location: 'New York, NY', type: 'Hybrid', applicants: 29, salary: '$95k – $115k', status: 'Active', posted: '1 week ago' },
    { id: 'job-4', title: 'Data Analytics Lead', department: 'Engineering', location: 'London, UK', type: 'Full-time', applicants: 37, salary: '$140k – $160k', status: 'Paused', posted: '2 weeks ago' },
    { id: 'job-5', title: 'Lifecycle Marketing Manager', department: 'Marketing', location: 'Remote', type: 'Contract', applicants: 19, salary: '$85k – $105k', status: 'Closed', posted: '3 weeks ago' }
  ],
  reports: [
    { id: 'rep-1', name: 'Q1 Employee Retention Audit', category: 'Retention', owner: 'Adrian Mercer', date: '2026-03-01', score: '94%', status: 'Published' },
    { id: 'rep-2', name: 'Engineering Velocity & Burnout', category: 'Productivity', owner: 'Clara Vance', date: '2026-02-22', score: '88%', status: 'Published' },
    { id: 'rep-3', name: 'Diversity & Inclusion Hiring Index', category: 'Recruitment', owner: 'Marcus Chen', date: '2026-02-14', score: '91%', status: 'In Review' },
    { id: 'rep-4', name: 'Compensation Benchmark 2026', category: 'Finance', owner: 'Adrian Mercer', date: '2026-01-30', score: '96%', status: 'Published' }
  ],
  transactions: [
    { id: 'tx-1', desc: 'Top-Up Hero Credits Bundle (Pro)', date: 'Mar 08, 2026', amount: '+250', type: 'Credit', status: 'Completed' },
    { id: 'tx-2', desc: 'Job Post Boost: Staff Frontend Engineer', date: 'Mar 05, 2026', amount: '-45', type: 'Debit', status: 'Completed' },
    { id: 'tx-3', desc: 'AI Candidate Screening (30 profiles)', date: 'Mar 02, 2026', amount: '-30', type: 'Debit', status: 'Completed' },
    { id: 'tx-4', desc: 'Monthly Workspace Allocation', date: 'Mar 01, 2026', amount: '+400', type: 'Credit', status: 'Completed' }
  ]
};

let state = loadState();

// Ephemeral UI State (filters, sorting, pagination, selections)
const ui = {
  teamSearch: '',
  teamFilter: 'All',
  teamDeptFilter: 'All',
  teamSortKey: 'name',
  teamSortDir: 'asc',
  teamPage: 1,
  teamPerPage: 4,
  teamSelected: new Set(),

  jobSearch: '',
  jobFilter: 'All',
  jobSortKey: 'applicants',
  jobSortDir: 'desc',
  jobPage: 1,
  jobPerPage: 5,
  jobSelected: new Set(),

  reportSearch: '',
  reportFilter: 'All',
  analyticsRange: '6M',
  heatmapLevelFilter: null // null or 0..4
};

// Active Chart.js instances map for safe cleanup
const chartInstances = {};

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return structuredClone(DEFAULT_DATA);
    const parsed = JSON.parse(raw);
    if (!parsed || !Array.isArray(parsed.employees) || !Array.isArray(parsed.jobs)) {
      return structuredClone(DEFAULT_DATA);
    }
    return { ...structuredClone(DEFAULT_DATA), ...parsed };
  } catch (e) {
    return structuredClone(DEFAULT_DATA);
  }
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (e) {
    // Ignore storage quota errors safely
  }
}

/* =========================================================================
   2. UTILITIES (Escaping, Avatar Fallback, Count-Up, Charts, Toasts)
========================================================================= */
function escapeHtml(str) {
  if (str === null || str === undefined) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function getAvatarFallback(initials, bg = '#059669') {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="80" height="80" viewBox="0 0 80 80"><rect width="80" height="80" rx="40" fill="${bg}"/><text x="50%" y="54%" dominant-baseline="middle" text-anchor="middle" fill="#ffffff" font-family="Plus Jakarta Sans, sans-serif" font-size="28" font-weight="700">${escapeHtml(initials)}</text></svg>`;
  return 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(svg);
}

function getInitials(name) {
  return (name || 'HR').split(' ').map(w => w[0]).slice(0, 2).join('').toUpperCase();
}

function destroyChart(id) {
  if (chartInstances[id]) {
    try { chartInstances[id].destroy(); } catch (e) {}
    delete chartInstances[id];
  }
}

function destroyAllCharts() {
  Object.keys(chartInstances).forEach(destroyChart);
}

function animateCountUp(el, target, suffix = '', duration = 650) {
  if (!el) return;
  const start = 0;
  const startTime = performance.now();
  const isFormatted = target >= 1000;
  function step(now) {
    const progress = Math.min((now - startTime) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = Math.round(start + (target - start) * eased);
    el.textContent = (isFormatted ? current.toLocaleString('en-US') : current) + suffix;
    if (progress < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}

function showToast(message, type = 'success') {
  const container = document.getElementById('toastContainer');
  if (!container) return;
  const colors = {
    success: 'bg-[#0F172A] dark:bg-emerald-600 text-white border-emerald-500/40',
    error: 'bg-rose-600 text-white border-rose-400/40',
    info: 'bg-slate-800 text-white border-slate-600'
  };
  const icon = type === 'success' ? 'check-circle-2' : type === 'error' ? 'alert-circle' : 'info';
  const toast = document.createElement('div');
  toast.className = `pointer-events-auto flex items-center gap-2.5 px-4 py-3 rounded-2xl shadow-xl border text-xs sm:text-sm font-medium animate-enter ${colors[type] || colors.success}`;
  toast.innerHTML = `<i data-lucide="${icon}" class="w-4 h-4 shrink-0 text-emerald-400"></i><span>${escapeHtml(message)}</span>`;
  container.appendChild(toast);
  if (window.lucide) lucide.createIcons();
  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(8px)';
    toast.style.transition = 'all 0.25s ease';
    setTimeout(() => toast.remove(), 260);
  }, 3000);
}

/* =========================================================================
   3. THEME, SIDEBAR, DROPDOWNS, MODALS & DRAWER CONTROLS
========================================================================= */
function applyTheme() {
  const html = document.documentElement;
  const icon = document.getElementById('themeIcon');
  if (state.theme === 'dark') {
    html.classList.add('dark');
    if (icon) icon.setAttribute('data-lucide', 'moon');
  } else {
    html.classList.remove('dark');
    if (icon) icon.setAttribute('data-lucide', 'sun');
  }
  if (window.lucide) lucide.createIcons();
}

function toggleTheme() {
  state.theme = state.theme === 'dark' ? 'light' : 'dark';
  saveState();
  applyTheme();
  renderCurrentView();
  showToast(`Switched to ${state.theme === 'dark' ? 'Dark' : 'Light'} Mode`, 'info');
}

function openMobileSidebar() {
  document.getElementById('sidebar').classList.remove('-translate-x-full');
  document.getElementById('mobileSidebarBackdrop').classList.remove('hidden');
}

function closeMobileSidebar() {
  document.getElementById('sidebar').classList.add('-translate-x-full');
  document.getElementById('mobileSidebarBackdrop').classList.add('hidden');
}

function toggleDropdown(id) {
  const target = document.getElementById(id);
  if (!target) return;
  const isHidden = target.classList.contains('hidden');
  closeAllDropdowns();
  if (isHidden) target.classList.remove('hidden');
}

function closeAllDropdowns() {
  ['profileDropdown', 'calendarDropdown', 'notifDropdown', 'statRangeDropdown', 'heatmapRangeDropdown'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.classList.add('hidden');
  });
  document.querySelectorAll('.row-action-menu').forEach(el => el.classList.add('hidden'));
}

function openModal(html) {
  const overlay = document.getElementById('modalOverlay');
  const box = document.getElementById('modalBox');
  box.innerHTML = html;
  overlay.classList.remove('hidden');
  overlay.classList.add('flex');
  if (window.lucide) lucide.createIcons();
}

function closeModal() {
  const overlay = document.getElementById('modalOverlay');
  overlay.classList.add('hidden');
  overlay.classList.remove('flex');
}

function openDrawer(html) {
  const overlay = document.getElementById('drawerOverlay');
  const panel = document.getElementById('drawerPanel');
  panel.innerHTML = html;
  overlay.classList.remove('hidden');
  if (window.lucide) lucide.createIcons();
}

function closeDrawer() {
  document.getElementById('drawerOverlay').classList.add('hidden');
}

// Global Escape key & outside click handlers
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeModal();
    closeDrawer();
    closeAllDropdowns();
    closeMobileSidebar();
  }
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault();
    openGlobalSearch();
  }
});

document.addEventListener('click', (e) => {
  if (!e.target.closest('.relative') && !e.target.closest('.row-action-wrap')) {
    closeAllDropdowns();
  }
});

/* =========================================================================
   4. SIDEBAR & TOPBAR SYNC
========================================================================= */
const NAV_ITEMS = [
  { id: 'dashboard', label: 'Dashboard Overview', icon: 'home' },
  { id: 'team', label: 'Team & People Directory', icon: 'users' },
  { id: 'jobs', label: 'Jobs & Recruitment Pipeline', icon: 'briefcase' },
  { id: 'analytics', label: 'Analytics & Reports', icon: 'file-bar-chart-2' },
  { id: 'settings', label: 'Credits & Workspace Settings', icon: 'layout-grid' }
];

function renderSidebar() {
  const nav = document.getElementById('sidebarNav');
  if (!nav) return;
  nav.innerHTML = NAV_ITEMS.map(item => {
    const active = state.activeView === item.id;
    const btnClass = active
      ? 'bg-[#0F172A] dark:bg-emerald-600 text-white shadow-md scale-105'
      : 'bg-slate-100/70 dark:bg-slate-800/70 text-slate-500 dark:text-slate-400 hover:bg-emerald-50 hover:text-emerald-600 dark:hover:bg-slate-800 dark:hover:text-emerald-400';
    return `
      <div class="nav-item-wrap relative flex items-center justify-center">
        <button onclick="switchView('${item.id}')" aria-label="${item.label}" class="w-11 h-11 rounded-full flex items-center justify-center transition-all duration-200 ${btnClass}">
          <i data-lucide="${item.icon}" class="w-[19px] h-[19px]"></i>
        </button>
        <span class="nav-tooltip pointer-events-none hidden lg:block absolute left-14 z-50 whitespace-nowrap bg-[#0F172A] dark:bg-slate-700 text-white text-xs font-semibold px-3 py-1.5 rounded-xl shadow-lg">
          ${item.label}
        </span>
      </div>
    `;
  }).join('');
  if (window.lucide) lucide.createIcons();
}

function renderTopbarSync() {
  const creditsEl = document.getElementById('topbarCredits');
  if (creditsEl) creditsEl.textContent = state.credits.toLocaleString('en-US');

  const unreadCount = state.notifications.filter(n => n.unread).length;
  const dot = document.getElementById('notifUnreadDot');
  const badge = document.getElementById('notifCountBadge');
  if (dot) dot.classList.toggle('hidden', unreadCount === 0);
  if (badge) badge.textContent = unreadCount;

  const list = document.getElementById('notifList');
  if (list) {
    list.innerHTML = state.notifications.map(n => `
      <div onclick="markNotificationRead('${n.id}')" class="cursor-pointer p-2.5 rounded-xl flex items-start gap-2.5 transition-colors ${n.unread ? 'bg-emerald-50/70 dark:bg-emerald-950/30 hover:bg-emerald-50' : 'hover:bg-slate-50 dark:hover:bg-slate-800/60'}">
        <span class="mt-1.5 w-2 h-2 rounded-full shrink-0 ${n.unread ? 'bg-emerald-500' : 'bg-slate-300 dark:bg-slate-600'}"></span>
        <div class="flex-1 min-w-0">
          <p class="text-xs font-semibold text-slate-800 dark:text-slate-100 leading-snug">${escapeHtml(n.title)}</p>
          <p class="text-[11px] text-slate-400 mt-0.5">${escapeHtml(n.time)}</p>
        </div>
      </div>
    `).join('');
  }
}

function markNotificationRead(id) {
  const n = state.notifications.find(x => x.id === id);
  if (n) n.unread = false;
  saveState();
  renderTopbarSync();
}

function markAllNotificationsRead() {
  state.notifications.forEach(n => n.unread = false);
  saveState();
  renderTopbarSync();
  showToast('All notifications marked as read');
}

function switchView(viewId) {
  state.activeView = viewId;
  saveState();
  closeMobileSidebar();
  closeAllDropdowns();
  renderSidebar();
  renderCurrentView();
  const scrollArea = document.getElementById('mainScrollArea');
  if (scrollArea) scrollArea.scrollTo({ top: 0, behavior: 'smooth' });
}

/* =========================================================================
   5. VIEW ROUTER
========================================================================= */
function renderCurrentView() {
  destroyAllCharts();
  renderTopbarSync();
  const container = document.getElementById('viewContainer');
  if (!container) return;

  switch (state.activeView) {
    case 'dashboard':
      renderDashboardView(container);
      break;
    case 'team':
      renderTeamDirectoryView(container);
      break;
    case 'jobs':
      renderJobsView(container);
      break;
    case 'analytics':
      renderAnalyticsView(container);
      break;
    case 'settings':
      renderSettingsView(container);
      break;
    default:
      renderDashboardView(container);
  }
  if (window.lucide) lucide.createIcons();
}

/* =========================================================================
   6. VIEW 1: DASHBOARD OVERVIEW (EXACT 1:1 BENTO LAYOUT)
========================================================================= */
function getDashboardStats() {
  const isCompany = state.dashboardSegment === 'company';
  const rangeMultiplier = {
    'Last Week': 1,
    'Last Month': 1.18,
    'Last Quarter': 1.42,
    'This Year': 1.75
  }[state.statisticRange] || 1;

  const baseEmpCount = isCompany ? (95 + state.employees.length) : (38 + state.jobSeekers.length);
  const thisYearContrib = Math.round((isCompany ? 142029 : 89410) * rangeMultiplier);
  const lastYearContrib = Math.round((isCompany ? 42562 : 31240) * rangeMultiplier);
  const turnoverRate = isCompany ? 15 : 22;
  const companySize = isCompany ? (181 + state.employees.length) : (120 + state.jobSeekers.length);
  const retainedStaff = Math.round(companySize * (1 - turnoverRate / 100));

  return { isCompany, baseEmpCount, thisYearContrib, lastYearContrib, turnoverRate, companySize, retainedStaff };
}

function renderDashboardView(container) {
  const stats = getDashboardStats();
  const activeList = stats.isCompany ? state.employees : state.jobSeekers;

  container.innerHTML = `
    <!-- GREETING & CONTROLS ROW -->
    <section class="flex flex-col xl:flex-row xl:items-end justify-between gap-5 mb-6 pt-1 animate-enter">
      <!-- Left: Greeting -->
      <div>
        <p class="text-sm font-medium text-slate-400 dark:text-slate-400 mb-0.5">Good Morning,</p>
        <h1 class="text-2xl sm:text-[32px] font-bold tracking-tight text-[#0F172A] dark:text-white leading-tight">Adrian Mercer</h1>
      </div>

      <!-- Center: Statistic Dropdown + Segmented Pill Toggle -->
      <div class="flex flex-wrap items-center gap-3">
        <!-- White Pill Dropdown: Statistic / Last Week -->
        <div class="relative">
          <button onclick="toggleDropdown('statRangeDropdown')" class="flex items-center gap-3 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 px-3.5 py-2 rounded-full shadow-pill hover:border-emerald-300 transition-colors">
            <span class="w-8 h-8 rounded-full bg-emerald-50 dark:bg-emerald-950/70 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
              <i data-lucide="calendar-range" class="w-4 h-4"></i>
            </span>
            <div class="text-left leading-tight pr-1">
              <p class="text-[10px] font-medium text-slate-400">Statistic</p>
              <p class="text-xs font-bold text-slate-800 dark:text-slate-100">${escapeHtml(state.statisticRange)}</p>
            </div>
            <i data-lucide="chevron-down" class="w-4 h-4 text-slate-400"></i>
          </button>
          <div id="statRangeDropdown" class="hidden absolute left-0 mt-2 w-44 bg-white dark:bg-slate-900 rounded-2xl shadow-xl border border-slate-100 dark:border-slate-800 p-1.5 z-40">
            ${['Last Week', 'Last Month', 'Last Quarter', 'This Year'].map(r => `
              <button onclick="setStatisticRange('${r}')" class="w-full text-left px-3 py-2 text-xs font-semibold rounded-xl transition-colors ${state.statisticRange === r ? 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400' : 'text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'}">
                ${r}
              </button>
            `).join('')}
          </div>
        </div>

        <!-- Segmented Pill Toggle: Company vs Job seekers -->
        <div class="inline-flex items-center bg-white dark:bg-slate-900 p-1.5 rounded-full shadow-pill border border-slate-100 dark:border-slate-800">
          <button onclick="setDashboardSegment('company')" class="px-5 py-2 rounded-full text-xs sm:text-[13px] font-semibold transition-all duration-200 ${stats.isCompany ? 'bg-[#0F172A] dark:bg-emerald-600 text-white shadow-sm' : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'}">
            Company
          </button>
          <button onclick="setDashboardSegment('jobseekers')" class="px-5 py-2 rounded-full text-xs sm:text-[13px] font-semibold transition-all duration-200 ${!stats.isCompany ? 'bg-[#0F172A] dark:bg-emerald-600 text-white shadow-sm' : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'}">
            Job seekers
          </button>
        </div>
      </div>

      <!-- Right: Company Staff Counter -->
      <div class="xl:text-right">
        <p class="text-sm font-medium text-slate-400 dark:text-slate-400 mb-0.5">${stats.isCompany ? 'Company staff' : 'Active candidates'}</p>
        <p class="text-2xl sm:text-[32px] font-bold tracking-tight text-[#0F172A] dark:text-white leading-tight">
          <span id="kpiStaffCount">${stats.baseEmpCount}</span> <span class="font-medium">${stats.isCompany ? 'employee' : 'seekers'}</span>
        </p>
      </div>
    </section>

    <!-- MAIN ASYMMETRIC BENTO GRID (12 Columns: 8 Left / 4 Right, 20px Gap) -->
    <section class="grid grid-cols-1 lg:grid-cols-12 gap-5">

      <!-- TOP-LEFT (col-span-8): CONTRIBUTORS HEATMAP CARD -->
      <div class="lg:col-span-8 bg-white dark:bg-slate-900 rounded-3xl p-6 shadow-card border border-slate-100/80 dark:border-slate-800/80 flex flex-col justify-between animate-enter stagger-1">
        <!-- Card Header -->
        <div class="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-5">
          <div>
            <h2 class="text-base font-bold text-[#0F172A] dark:text-white mb-3">${stats.isCompany ? 'Contributors' : 'Applicant Activity'}</h2>
            <div class="flex flex-wrap items-center gap-7 sm:gap-10">
              <div>
                <p id="kpiContribYear" class="text-2xl sm:text-[30px] font-bold tracking-tight text-[#0F172A] dark:text-white leading-none">${stats.thisYearContrib.toLocaleString('en-US')}</p>
                <p class="text-xs font-medium text-slate-400 mt-1.5">Contributor in this year</p>
              </div>
              <div>
                <p id="kpiContribLast" class="text-2xl sm:text-[30px] font-bold tracking-tight text-[#0F172A] dark:text-white leading-none">${stats.lastYearContrib.toLocaleString('en-US')}</p>
                <p class="text-xs font-medium text-slate-400 mt-1.5">Contributor in the last year</p>
              </div>
            </div>
          </div>

          <!-- Right Controls: Dates Dropdown + Interactive Intensity Legend -->
          <div class="flex flex-col sm:items-end gap-3">
            <div class="relative">
              <button onclick="toggleDropdown('heatmapRangeDropdown')" class="flex items-center gap-2.5 bg-[#F8FAFC] dark:bg-slate-800 border border-slate-200/70 dark:border-slate-700 px-3.5 py-2 rounded-full hover:border-emerald-400 transition-colors">
                <i data-lucide="calendar" class="w-4 h-4 text-slate-500 dark:text-slate-400"></i>
                <div class="text-left leading-none">
                  <p class="text-[10px] text-slate-400">Dates</p>
                  <p class="text-xs font-bold text-slate-800 dark:text-slate-100 mt-0.5">${escapeHtml(state.heatmapRange)}</p>
                </div>
                <i data-lucide="chevron-down" class="w-3.5 h-3.5 text-slate-400 ml-1"></i>
              </button>
              <div id="heatmapRangeDropdown" class="hidden absolute right-0 mt-2 w-36 bg-white dark:bg-slate-900 rounded-2xl shadow-xl border border-slate-100 dark:border-slate-800 p-1.5 z-40">
                ${['Month', 'Quarter', 'Year'].map(r => `
                  <button onclick="setHeatmapRange('${r}')" class="w-full text-left px-3 py-1.5 text-xs font-semibold rounded-xl ${state.heatmapRange === r ? 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400' : 'text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'}">
                    ${r}
                  </button>
                `).join('')}
              </div>
            </div>

            <!-- Interactive 5-Swatch Emerald Legend -->
            <div class="flex items-center gap-1.5 text-[11px] font-medium text-slate-400">
              <span>Less</span>
              ${[0, 1, 2, 3, 4].map(lvl => {
                const swatchColors = ['bg-slate-100 dark:bg-slate-800', 'bg-emerald-200 dark:bg-emerald-900/80', 'bg-emerald-400 dark:bg-emerald-700', 'bg-emerald-500', 'bg-emerald-700 dark:bg-emerald-400'];
                const activeRing = ui.heatmapLevelFilter === lvl ? 'ring-2 ring-offset-1 ring-[#0F172A] dark:ring-white' : '';
                return `<button onclick="toggleHeatmapFilter(${lvl})" title="Filter intensity level ${lvl + 1}" class="w-3 h-3 rounded-[4px] ${swatchColors[lvl]} ${activeRing} transition-transform hover:scale-125"></button>`;
              }).join('')}
              <span>More</span>
            </div>
          </div>
        </div>

        <!-- Heatmap Grid (28 columns x 6 rows, Jan-Jul, Mon/Wed/Fri) -->
        <div class="overflow-x-auto pb-1">
          <div class="min-w-[540px]">
            <!-- Month Labels -->
            <div class="grid grid-cols-[36px_1fr] mb-2">
              <div></div>
              <div class="grid grid-cols-7 text-[11px] font-medium text-slate-400">
                <span>Jan</span><span>Feb</span><span>Mar</span><span>Apr</span><span>May</span><span>Jun</span><span>Jul</span>
              </div>
            </div>
            <!-- Rows + 28x6 Matrix -->
            <div class="grid grid-cols-[36px_1fr] items-center">
              <div class="flex flex-col justify-between h-[124px] text-[11px] font-medium text-slate-400 py-1">
                <span>Mon</span>
                <span>Wed</span>
                <span>Fri</span>
              </div>
              <div id="heatmapGrid" class="grid grid-cols-28 gap-[5px]" style="grid-template-columns: repeat(28, minmax(0, 1fr));">
                <!-- Rendered via JS -->
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- TOP-RIGHT (col-span-4): EMPLOYEE TURNOVER RATE CARD -->
      <div class="lg:col-span-4 bg-white dark:bg-slate-900 rounded-3xl p-6 shadow-card border border-slate-100/80 dark:border-slate-800/80 flex flex-col justify-between animate-enter stagger-2">
        <div class="flex items-center justify-between mb-2">
          <h2 class="text-base font-bold text-[#0F172A] dark:text-white">${stats.isCompany ? 'Employee Turnover Rate' : 'Offer Drop-off Rate'}</h2>
          <button onclick="switchView('analytics')" class="text-xs font-semibold text-slate-400 hover:text-emerald-600 dark:hover:text-emerald-400 flex items-center gap-0.5 transition-colors">
            Details <i data-lucide="chevron-right" class="w-3.5 h-3.5"></i>
          </button>
        </div>

        <!-- Interactive 180-degree Half-Donut Chart.js Gauge -->
        <div class="relative w-full max-w-[260px] mx-auto my-2 h-[145px] flex items-end justify-center">
          <canvas id="turnoverGaugeChart"></canvas>
          <div class="absolute bottom-2 inset-x-0 text-center pointer-events-none">
            <span id="kpiTurnoverPct" class="text-4xl font-extrabold tracking-tight text-[#0F172A] dark:text-white">${stats.turnoverRate}%</span>
          </div>
        </div>

        <!-- Bottom Metrics & Badge -->
        <div class="mt-4 space-y-2.5">
          <div class="flex items-center justify-between text-xs sm:text-[13px] py-1.5 border-b border-slate-100 dark:border-slate-800">
            <span class="text-slate-400 font-medium">${stats.isCompany ? 'Company Size' : 'Total Pipeline'}</span>
            <span class="font-bold text-[#0F172A] dark:text-white">${stats.companySize} People</span>
          </div>
          <div class="flex items-center justify-between text-xs sm:text-[13px] py-1.5 border-b border-slate-100 dark:border-slate-800">
            <span class="text-slate-400 font-medium">${stats.isCompany ? 'Retained Staff' : 'Active Offers'}</span>
            <span class="font-bold text-[#0F172A] dark:text-white">${stats.retainedStaff} People</span>
          </div>
          <div class="flex items-center justify-center gap-2 pt-1.5">
            <span class="text-xs font-medium text-slate-400">vs last month</span>
            <span class="inline-flex items-center gap-1 bg-[#0F172A] dark:bg-emerald-600 text-white text-[11px] font-bold px-2.5 py-0.5 rounded-full">
              ↑ 3%
            </span>
          </div>
        </div>
      </div>

      <!-- BOTTOM-LEFT (col-span-8): TEAM MANAGEMENT CRUD TABLE CARD -->
      <div class="lg:col-span-8 bg-white dark:bg-slate-900 rounded-3xl p-6 shadow-card border border-slate-100/80 dark:border-slate-800/80 animate-enter stagger-3">
        <!-- Card Header -->
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
          <div class="flex items-center gap-2.5">
            <h2 class="text-base font-bold text-[#0F172A] dark:text-white">${stats.isCompany ? 'Team Management' : 'Candidate Pipeline'}</h2>
            <span class="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400">${activeList.length}</span>
          </div>
          <div class="flex flex-wrap items-center gap-2">
            <!-- Search Input -->
            <div class="relative">
              <i data-lucide="search" class="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2"></i>
              <input
                type="text"
                value="${escapeHtml(ui.teamSearch)}"
                oninput="ui.teamSearch=this.value; ui.teamPage=1; renderDashboardTable();"
                placeholder="Search member..."
                class="w-40 sm:w-48 pl-8 pr-3 py-1.5 text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200/70 dark:border-slate-700 rounded-full focus:outline-none focus:ring-2 focus:ring-emerald-500/40"
              />
            </div>
            <!-- Productivity Filter -->
            <select onchange="ui.teamFilter=this.value; ui.teamPage=1; renderDashboardTable();" class="text-xs font-medium bg-slate-50 dark:bg-slate-800 border border-slate-200/70 dark:border-slate-700 rounded-full px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-emerald-500/40">
              <option value="All" ${ui.teamFilter==='All'?'selected':''}>All Productivity</option>
              <option value="High" ${ui.teamFilter==='High'?'selected':''}>High</option>
              <option value="Medium" ${ui.teamFilter==='Medium'?'selected':''}>Medium</option>
              <option value="Low" ${ui.teamFilter==='Low'?'selected':''}>Low</option>
            </select>
            <!-- Add Button -->
            <button onclick="openEmployeeModal()" class="inline-flex items-center gap-1.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold px-3.5 py-1.5 rounded-full transition-colors shadow-xs">
              <i data-lucide="plus" class="w-3.5 h-3.5"></i> Add
            </button>
          </div>
        </div>

        <!-- Bulk Actions Bar (shown when rows selected) -->
        <div id="dashBulkBar" class="hidden mb-3 px-4 py-2 rounded-2xl bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200/60 dark:border-emerald-800/60 flex items-center justify-between gap-3">
          <span id="dashBulkCount" class="text-xs font-bold text-emerald-800 dark:text-emerald-300">0 selected</span>
          <div class="flex items-center gap-2">
            <button onclick="bulkUpdateEmployeeStatus('Free for project')" class="text-xs font-semibold px-3 py-1 rounded-full bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 hover:border-emerald-400">Set Free</button>
            <button onclick="bulkDeleteEmployees()" class="text-xs font-semibold px-3 py-1 rounded-full bg-rose-600 hover:bg-rose-700 text-white">Delete Selected</button>
          </div>
        </div>

        <!-- Responsive Table Container -->
        <div id="dashboardTableWrap" class="overflow-x-auto">
          <!-- Populated by renderDashboardTable() -->
        </div>
      </div>

      <!-- BOTTOM-RIGHT (col-span-4): HEROES PROMO CARD -->
      <div onclick="openProModal()" class="lg:col-span-4 promo-emerald-card rounded-3xl p-6 text-white shadow-card hover:shadow-card-hover cursor-pointer flex flex-col justify-between min-h-[250px] transition-all duration-300 hover:-translate-y-0.5 animate-enter stagger-4">
        <!-- Top Logo + Brand Name -->
        <div class="relative z-10 flex items-center gap-2.5">
          <div class="w-8 h-8 rounded-xl bg-white/15 backdrop-blur-xs flex items-center justify-center">
            <svg width="20" height="20" viewBox="0 0 36 36" fill="none">
              <path d="M18 3L5 8.5V17.5C5 25.3 10.5 31.8 18 34C25.5 31.8 31 25.3 31 17.5V8.5L18 3Z" fill="#FFFFFF"/>
              <path d="M19.8 10L12.5 19.6H17.6L16.2 26L23.5 16.4H18.4L19.8 10Z" fill="#059669"/>
            </svg>
          </div>
          <span class="text-lg font-bold tracking-tight">Heroes</span>
        </div>

        <!-- Middle Headline -->
        <div class="relative z-10 my-5">
          <h3 class="text-2xl sm:text-[26px] font-bold leading-snug tracking-tight">
            Become super-HR<br/>with several features
          </h3>
        </div>

        <!-- Bottom Overlapping Avatars + 230k+ people -->
        <div class="relative z-10 flex items-center gap-3">
          <div class="flex -space-x-2.5">
            <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=80&q=80" onerror="this.onerror=null;this.src=getAvatarFallback('SP','#047857')" alt="Member" class="w-8 h-8 rounded-full object-cover ring-2 ring-emerald-500" />
            <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=80&q=80" onerror="this.onerror=null;this.src=getAvatarFallback('AR','#065F46')" alt="Member" class="w-8 h-8 rounded-full object-cover ring-2 ring-emerald-500" />
            <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=80&q=80" onerror="this.onerror=null;this.src=getAvatarFallback('CV','#059669')" alt="Member" class="w-8 h-8 rounded-full object-cover ring-2 ring-emerald-500" />
            <img src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=80&q=80" onerror="this.onerror=null;this.src=getAvatarFallback('EA','#064E3B')" alt="Member" class="w-8 h-8 rounded-full object-cover ring-2 ring-emerald-500" />
          </div>
          <span class="text-xs sm:text-sm font-semibold text-emerald-50">230k+ people</span>
        </div>
      </div>
    </section>
  `;

  // Animate KPIs
  animateCountUp(document.getElementById('kpiStaffCount'), stats.baseEmpCount);
  animateCountUp(document.getElementById('kpiContribYear'), stats.thisYearContrib);
  animateCountUp(document.getElementById('kpiContribLast'), stats.lastYearContrib);
  animateCountUp(document.getElementById('kpiTurnoverPct'), stats.turnoverRate, '%');

  // Render Interactive Heatmap, Gauge Chart, and CRUD Table
  renderHeatmap();
  renderTurnoverGauge(stats.turnoverRate, stats.companySize, stats.retainedStaff);
  renderDashboardTable();
}

function setStatisticRange(range) {
  state.statisticRange = range;
  saveState();
  closeAllDropdowns();
  renderCurrentView();
}

function setDashboardSegment(seg) {
  state.dashboardSegment = seg;
  ui.teamPage = 1;
  ui.teamSelected.clear();
  saveState();
  renderCurrentView();
}

function setHeatmapRange(range) {
  state.heatmapRange = range;
  saveState();
  closeAllDropdowns();
  renderCurrentView();
}

function toggleHeatmapFilter(level) {
  ui.heatmapLevelFilter = ui.heatmapLevelFilter === level ? null : level;
  renderCurrentView();
}

/* ----- Interactive 28x6 Emerald Contribution Heatmap ----- */
function renderHeatmap() {
  const grid = document.getElementById('heatmapGrid');
  if (!grid) return;

  const seedOffset = (state.dashboardSegment === 'company' ? 7 : 19) + (state.heatmapRange === 'Month' ? 3 : state.heatmapRange === 'Quarter' ? 11 : 23);
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'];
  const shades = [
    'bg-slate-100/90 dark:bg-slate-800/80',
    'bg-emerald-200 dark:bg-emerald-900/75',
    'bg-emerald-400 dark:bg-emerald-700',
    'bg-emerald-500 dark:bg-emerald-500',
    'bg-emerald-700 dark:bg-emerald-400'
  ];

  let html = '';
  for (let row = 0; row < 6; row++) {
    for (let col = 0; col < 28; col++) {
      // Deterministic pleasant pattern resembling organic weekly contribution clusters
      const hash = Math.abs(Math.sin((col + 1) * 12.9898 + (row + 1) * 78.233 + seedOffset) * 43758.5453);
      const norm = hash - Math.floor(hash);
      let level = 0;
      if (norm > 0.86) level = 4;
      else if (norm > 0.72) level = 3;
      else if (norm > 0.56) level = 2;
      else if (norm > 0.42) level = 1;

      const monthIdx = Math.min(6, Math.floor(col / 4));
      const dayNum = ((col % 4) * 7 + row + 1);
      const dateLabel = `${months[monthIdx]} ${Math.min(28, dayNum)}, 2026`;
      const count = level === 0 ? Math.floor(norm * 18) : level * 62 + Math.floor(norm * 45);
      const growth = level === 0 ? '-4.2%' : `+${(level * 6.4 + norm * 5).toFixed(1)}%`;
      const dimmed = (ui.heatmapLevelFilter !== null && ui.heatmapLevelFilter !== level) ? 'dimmed' : '';

      html += `<button
        type="button"
        onmouseenter="showHeatmapTip(event, '${dateLabel}', ${count}, '${growth}')"
        onmousemove="moveHeatmapTip(event)"
        onmouseleave="hideHeatmapTip()"
        onclick="inspectHeatmapDay('${dateLabel}', ${count}, '${growth}', ${level})"
        class="heatmap-cell aspect-square w-full rounded-[5px] ${shades[level]} ${dimmed} focus:outline-none"
        aria-label="${dateLabel}: ${count} contributors"
      ></button>`;
    }
  }
  grid.innerHTML = html;
}

function showHeatmapTip(e, date, count, growth) {
  const tip = document.getElementById('heatmapTooltip');
  if (!tip) return;
  document.getElementById('htDate').textContent = date;
  document.getElementById('htCount').textContent = count.toLocaleString('en-US');
  document.getElementById('htGrowth').textContent = growth;
  tip.classList.remove('hidden');
  moveHeatmapTip(e);
}

function moveHeatmapTip(e) {
  const tip = document.getElementById('heatmapTooltip');
  if (!tip) return;
  const x = Math.min(window.innerWidth - 185, e.clientX + 14);
  const y = Math.max(12, e.clientY - 76);
  tip.style.left = x + 'px';
  tip.style.top = y + 'px';
}

function hideHeatmapTip() {
  const tip = document.getElementById('heatmapTooltip');
  if (tip) tip.classList.add('hidden');
}

function inspectHeatmapDay(date, count, growth, level) {
  showToast(`${date}: ${count} active contributors (${growth} vs avg)`, 'info');
}

/* ----- Interactive Chart.js 180° Half-Donut Turnover Gauge ----- */
function renderTurnoverGauge(turnoverRate, companySize, retainedStaff) {
  const canvas = document.getElementById('turnoverGaugeChart');
  if (!canvas) return;
  destroyChart('turnoverGauge');

  const isDark = state.theme === 'dark';
  const retainedPct = 100 - turnoverRate;

  chartInstances['turnoverGauge'] = new Chart(canvas.getContext('2d'), {
    type: 'doughnut',
    data: {
      labels: ['Retained Workforce', 'Turnover Rate'],
      datasets: [{
        data: [retainedPct, turnoverRate],
        backgroundColor: [
          isDark ? '#34D399' : '#A7F3D0',
          isDark ? '#1E293B' : '#0F172A'
        ],
        hoverBackgroundColor: [
          '#10B981',
          '#059669'
        ],
        borderWidth: 0,
        borderRadius: 6
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      rotation: -90,
      circumference: 180,
      cutout: '72%',
      animation: { duration: 750, easing: 'easeOutQuart' },
      plugins: {
        legend: { display: false },
        tooltip: {
          backgroundColor: '#0F172A',
          titleFont: { family: 'Plus Jakarta Sans', size: 12, weight: '700' },
          bodyFont: { family: 'Plus Jakarta Sans', size: 12 },
          padding: 10,
          cornerRadius: 10,
          callbacks: {
            label: (ctx) => {
              const val = ctx.raw;
              const people = ctx.dataIndex === 0 ? retainedStaff : (companySize - retainedStaff);
              return ` ${val}% (${people} People)`;
            }
          }
        }
      },
      onClick: (evt, elements) => {
        if (elements.length > 0) {
          const idx = elements[0].index;
          showToast(idx === 0 ? `Retained: ${retainedStaff} employees (${retainedPct}%)` : `Turnover: ${companySize - retainedStaff} employees (${turnoverRate}%)`, 'info');
        }
      }
    }
  });
}

/* ----- Dashboard Team Management CRUD Table ----- */
function getFilteredEmployees() {
  const list = state.dashboardSegment === 'company' ? state.employees : state.jobSeekers;
  return list.filter(item => {
    const q = ui.teamSearch.trim().toLowerCase();
    const matchQ = !q || item.name.toLowerCase().includes(q) || item.email.toLowerCase().includes(q) || item.role.toLowerCase().includes(q);
    const matchProd = ui.teamFilter === 'All' || item.productivity === ui.teamFilter;
    const matchDept = ui.teamDeptFilter === 'All' || item.department === ui.teamDeptFilter;
    return matchQ && matchProd && matchDept;
  }).sort((a, b) => {
    const va = String(a[ui.teamSortKey] || '').toLowerCase();
    const vb = String(b[ui.teamSortKey] || '').toLowerCase();
    return ui.teamSortDir === 'asc' ? va.localeCompare(vb) : vb.localeCompare(va);
  });
}

function toggleTeamSort(key) {
  if (ui.teamSortKey === key) ui.teamSortDir = ui.teamSortDir === 'asc' ? 'desc' : 'asc';
  else { ui.teamSortKey = key; ui.teamSortDir = 'asc'; }
  if (state.activeView === 'dashboard') renderDashboardTable();
  else renderTeamDirectoryTable();
}

function getProductivityBadge(level, id) {
  const styles = {
    High: 'bg-amber-100/90 text-amber-800 dark:bg-amber-950/70 dark:text-amber-300',
    Medium: 'bg-emerald-100/90 text-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-300',
    Low: 'bg-cyan-100/90 text-cyan-800 dark:bg-cyan-950/70 dark:text-cyan-300'
  };
  return `<button onclick="cycleProductivity('${id}')" title="Click to cycle productivity" class="px-3 py-1 rounded-full text-[11px] font-bold transition-transform active:scale-95 ${styles[level] || styles.Medium}">${escapeHtml(level)}</button>`;
}

function cycleProductivity(id) {
  const list = state.dashboardSegment === 'company' || state.activeView === 'team' ? state.employees : state.jobSeekers;
  const emp = list.find(e => e.id === id);
  if (!emp) return;
  const order = ['High', 'Medium', 'Low'];
  emp.productivity = order[(order.indexOf(emp.productivity) + 1) % order.length];
  saveState();
  if (state.activeView === 'dashboard') renderDashboardTable();
  else renderTeamDirectoryTable();
  showToast(`${emp.name} productivity updated to ${emp.productivity}`);
}

function renderDashboardTable() {
  const wrap = document.getElementById('dashboardTableWrap');
  if (!wrap) return;
  const filtered = getFilteredEmployees();
  const totalPages = Math.max(1, Math.ceil(filtered.length / ui.teamPerPage));
  ui.teamPage = Math.min(ui.teamPage, totalPages);
  const start = (ui.teamPage - 1) * ui.teamPerPage;
  const pageItems = filtered.slice(start, start + ui.teamPerPage);

  // Update Bulk Bar
  const bulkBar = document.getElementById('dashBulkBar');
  const bulkCount = document.getElementById('dashBulkCount');
  if (bulkBar && bulkCount) {
    bulkBar.classList.toggle('hidden', ui.teamSelected.size === 0);
    bulkCount.textContent = `${ui.teamSelected.size} selected`;
  }

  if (filtered.length === 0) {
    wrap.innerHTML = `
      <div class="py-10 text-center">
        <div class="w-12 h-12 rounded-2xl bg-slate-100 dark:bg-slate-800 text-slate-400 flex items-center justify-center mx-auto mb-3">
          <i data-lucide="users" class="w-6 h-6"></i>
        </div>
        <p class="text-sm font-bold text-slate-700 dark:text-slate-200">No matching members found</p>
        <p class="text-xs text-slate-400 mt-1 mb-3">Try adjusting your search query or productivity filter.</p>
        <button onclick="ui.teamSearch=''; ui.teamFilter='All'; ui.teamDeptFilter='All'; renderDashboardView(document.getElementById('viewContainer'));" class="px-4 py-1.5 rounded-full bg-emerald-600 text-white text-xs font-semibold hover:bg-emerald-700">Reset Filter</button>
      </div>
    `;
    if (window.lucide) lucide.createIcons();
    return;
  }

  const allChecked = pageItems.length > 0 && pageItems.every(i => ui.teamSelected.has(i.id));
  const sortIcon = (k) => ui.teamSortKey === k ? (ui.teamSortDir === 'asc' ? '↑' : '↓') : '↕';

  wrap.innerHTML = `
    <table class="w-full text-left border-collapse min-w-[640px]">
      <thead>
        <tr class="text-[11px] font-semibold text-slate-400 border-b border-slate-100 dark:border-slate-800">
          <th class="py-2.5 pl-1 pr-2 w-8">
            <input aria-label="Select all team members on this page" type="checkbox" ${allChecked ? 'checked' : ''} onchange="toggleSelectAllEmployees(this.checked)" class="rounded border-slate-300 text-emerald-600 focus:ring-emerald-500 cursor-pointer" />
          </th>
          <th class="py-2.5 px-2 cursor-pointer hover:text-slate-700 dark:hover:text-slate-200" onclick="toggleTeamSort('name')">Name <span class="opacity-60">${sortIcon('name')}</span></th>
          <th class="py-2.5 px-2 cursor-pointer hover:text-slate-700 dark:hover:text-slate-200" onclick="toggleTeamSort('role')">Role <span class="opacity-60">${sortIcon('role')}</span></th>
          <th class="py-2.5 px-2">Length of employment</th>
          <th class="py-2.5 px-2 cursor-pointer hover:text-slate-700 dark:hover:text-slate-200" onclick="toggleTeamSort('productivity')">Productivity <span class="opacity-60">${sortIcon('productivity')}</span></th>
          <th class="py-2.5 px-2 cursor-pointer hover:text-slate-700 dark:hover:text-slate-200" onclick="toggleTeamSort('status')">Status <span class="opacity-60">${sortIcon('status')}</span></th>
          <th class="py-2.5 pl-2 pr-1 text-right w-10"></th>
        </tr>
      </thead>
      <tbody class="divide-y divide-slate-100/80 dark:divide-slate-800/70 text-xs sm:text-[13px]">
        ${pageItems.map(emp => `
          <tr class="group hover:bg-slate-50/90 dark:hover:bg-slate-800/40 transition-colors">
            <td class="py-3 pl-1 pr-2">
              <input aria-label="Select ${escapeHtml(emp.name)}" type="checkbox" ${ui.teamSelected.has(emp.id) ? 'checked' : ''} onchange="toggleSelectEmployee('${emp.id}', this.checked)" class="rounded border-slate-300 text-emerald-600 focus:ring-emerald-500 cursor-pointer" />
            </td>
            <td class="py-3 px-2">
              <div class="flex items-center gap-3 cursor-pointer" onclick="openEmployeeDrawer('${emp.id}')">
                <img src="${escapeHtml(emp.avatar)}" alt="${escapeHtml(emp.name)}" onerror="this.onerror=null;this.src=getAvatarFallback('${getInitials(emp.name)}')" class="w-9 h-9 rounded-full object-cover shrink-0 ring-2 ring-slate-100 dark:ring-slate-800" />
                <div class="min-w-0">
                  <p class="font-bold text-[#0F172A] dark:text-white truncate group-hover:text-emerald-600 transition-colors">${escapeHtml(emp.name)}</p>
                  <p class="text-[11px] text-slate-400 truncate">${escapeHtml(emp.email)}</p>
                </div>
              </div>
            </td>
            <td class="py-3 px-2 font-medium text-slate-700 dark:text-slate-200 whitespace-nowrap">${escapeHtml(emp.role)}</td>
            <td class="py-3 px-2 text-slate-600 dark:text-slate-300 whitespace-nowrap">${escapeHtml(emp.length)}</td>
            <td class="py-3 px-2">${getProductivityBadge(emp.productivity, emp.id)}</td>
            <td class="py-3 px-2 font-medium text-slate-700 dark:text-slate-200 whitespace-nowrap">${escapeHtml(emp.status)}</td>
            <td class="py-3 pl-2 pr-1 text-right relative row-action-wrap">
              <button aria-label="Actions for ${escapeHtml(emp.name)}" onclick="toggleRowMenu('menu-${emp.id}')" class="w-8 h-8 rounded-full hover:bg-slate-200/70 dark:hover:bg-slate-700 flex items-center justify-center text-slate-400 hover:text-slate-700 dark:hover:text-white transition-colors ml-auto">
                <i data-lucide="more-vertical" class="w-4 h-4"></i>
              </button>
              <div id="menu-${emp.id}" class="row-action-menu hidden absolute right-8 top-9 w-36 bg-white dark:bg-slate-900 rounded-2xl shadow-xl border border-slate-100 dark:border-slate-800 p-1.5 z-40 text-left">
                <button onclick="closeAllDropdowns(); openEmployeeDrawer('${emp.id}')" class="w-full flex items-center gap-2 px-2.5 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-xl"><i data-lucide="eye" class="w-3.5 h-3.5 text-slate-400"></i> View Detail</button>
                <button onclick="closeAllDropdowns(); openEmployeeModal('${emp.id}')" class="w-full flex items-center gap-2 px-2.5 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-xl"><i data-lucide="pencil" class="w-3.5 h-3.5 text-emerald-500"></i> Edit</button>
                <button onclick="closeAllDropdowns(); confirmDeleteEmployee('${emp.id}')" class="w-full flex items-center gap-2 px-2.5 py-1.5 text-xs font-medium text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 rounded-xl"><i data-lucide="trash-2" class="w-3.5 h-3.5"></i> Delete</button>
              </div>
            </td>
          </tr>
        `).join('')}
      </tbody>
    </table>

    <!-- Pagination Footer -->
    <div class="flex flex-col sm:flex-row items-center justify-between gap-3 pt-4 mt-2 border-t border-slate-100 dark:border-slate-800 text-xs text-slate-500">
      <div class="flex items-center gap-2">
        <span>Showing <strong class="text-slate-800 dark:text-slate-200">${start + 1}–${Math.min(start + ui.teamPerPage, filtered.length)}</strong> of <strong class="text-slate-800 dark:text-slate-200">${filtered.length}</strong></span>
        <select onchange="ui.teamPerPage=Number(this.value); ui.teamPage=1; renderDashboardTable();" class="bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-2 py-1 text-xs">
          ${[4, 6, 10].map(n => `<option value="${n}" ${ui.teamPerPage===n?'selected':''}>${n} / page</option>`).join('')}
        </select>
      </div>
      <div class="flex items-center gap-1.5">
        <button ${ui.teamPage<=1?'disabled':''} onclick="ui.teamPage--; renderDashboardTable();" class="px-3 py-1 rounded-full border border-slate-200 dark:border-slate-700 disabled:opacity-40 hover:border-emerald-500 font-semibold">Prev</button>
        <span class="px-2 font-bold text-slate-800 dark:text-slate-200">${ui.teamPage} / ${totalPages}</span>
        <button ${ui.teamPage>=totalPages?'disabled':''} onclick="ui.teamPage++; renderDashboardTable();" class="px-3 py-1 rounded-full border border-slate-200 dark:border-slate-700 disabled:opacity-40 hover:border-emerald-500 font-semibold">Next</button>
      </div>
    </div>
  `;
  if (window.lucide) lucide.createIcons();
}

function toggleRowMenu(id) {
  const el = document.getElementById(id);
  if (!el) return;
  const wasHidden = el.classList.contains('hidden');
  closeAllDropdowns();
  if (wasHidden) el.classList.remove('hidden');
}

function toggleSelectEmployee(id, checked) {
  if (checked) ui.teamSelected.add(id);
  else ui.teamSelected.delete(id);
  if (state.activeView === 'dashboard') renderDashboardTable();
  else renderTeamDirectoryTable();
}

function toggleSelectAllEmployees(checked) {
  const filtered = getFilteredEmployees();
  const start = (ui.teamPage - 1) * ui.teamPerPage;
  const pageItems = filtered.slice(start, start + ui.teamPerPage);
  pageItems.forEach(i => checked ? ui.teamSelected.add(i.id) : ui.teamSelected.delete(i.id));
  if (state.activeView === 'dashboard') renderDashboardTable();
  else renderTeamDirectoryTable();
}

function bulkUpdateEmployeeStatus(newStatus) {
  const list = state.dashboardSegment === 'company' || state.activeView === 'team' ? state.employees : state.jobSeekers;
  list.forEach(e => { if (ui.teamSelected.has(e.id)) e.status = newStatus; });
  ui.teamSelected.clear();
  saveState();
  renderCurrentView();
  showToast(`Updated selected members to "${newStatus}"`);
}

function bulkDeleteEmployees() {
  const count = ui.teamSelected.size;
  if (state.dashboardSegment === 'company' || state.activeView === 'team') {
    state.employees = state.employees.filter(e => !ui.teamSelected.has(e.id));
  } else {
    state.jobSeekers = state.jobSeekers.filter(e => !ui.teamSelected.has(e.id));
  }
  ui.teamSelected.clear();
  saveState();
  renderCurrentView();
  showToast(`Deleted ${count} selected record(s)`);
}

/* =========================================================================
   7. VIEW 2: TEAM & PEOPLE DIRECTORY
========================================================================= */
function renderTeamDirectoryView(container) {
  const depts = ['Engineering', 'Product', 'Design', 'HR & People', 'Marketing'];
  const highPerf = state.employees.filter(e => e.productivity === 'High').length;
  const freeCount = state.employees.filter(e => e.status === 'Free for project').length;

  container.innerHTML = `
    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 animate-enter">
      <div>
        <p class="text-xs font-semibold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider">People Operations</p>
        <h1 class="text-2xl sm:text-3xl font-bold text-[#0F172A] dark:text-white mt-0.5">Team &amp; People Directory</h1>
      </div>
      <button onclick="openEmployeeModal()" class="inline-flex items-center gap-2 bg-[#0F172A] hover:bg-emerald-600 dark:bg-emerald-600 text-white text-xs sm:text-sm font-semibold px-5 py-2.5 rounded-full shadow-sm transition-colors">
        <i data-lucide="user-plus" class="w-4 h-4"></i> Add Team Member
      </button>
    </div>

    <!-- KPI Row -->
    <div class="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-5 animate-enter stagger-1">
      <div class="bg-white dark:bg-slate-900 rounded-3xl p-5 shadow-card border border-slate-100 dark:border-slate-800">
        <p class="text-xs font-medium text-slate-400">Active Directory Members</p>
        <p class="text-3xl font-bold text-[#0F172A] dark:text-white mt-1">${state.employees.length}</p>
        <span class="inline-block mt-2 text-[11px] font-semibold text-emerald-600 bg-emerald-50 dark:bg-emerald-950/60 px-2.5 py-0.5 rounded-full">Synced live</span>
      </div>
      <div class="bg-white dark:bg-slate-900 rounded-3xl p-5 shadow-card border border-slate-100 dark:border-slate-800">
        <p class="text-xs font-medium text-slate-400">High Productivity Stars</p>
        <p class="text-3xl font-bold text-[#0F172A] dark:text-white mt-1">${highPerf}</p>
        <span class="inline-block mt-2 text-[11px] font-semibold text-amber-700 bg-amber-100/80 dark:bg-amber-950/60 dark:text-amber-300 px-2.5 py-0.5 rounded-full">Top quartile</span>
      </div>
      <div class="bg-white dark:bg-slate-900 rounded-3xl p-5 shadow-card border border-slate-100 dark:border-slate-800">
        <p class="text-xs font-medium text-slate-400">Available for Projects</p>
        <p class="text-3xl font-bold text-[#0F172A] dark:text-white mt-1">${freeCount}</p>
        <span class="inline-block mt-2 text-[11px] font-semibold text-slate-600 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 px-2.5 py-0.5 rounded-full">Ready to assign</span>
      </div>
    </div>

    <!-- Department Bar Chart (Clickable Cross-Filter) -->
    <div class="bg-white dark:bg-slate-900 rounded-3xl p-6 shadow-card border border-slate-100 dark:border-slate-800 mb-5 animate-enter stagger-2">
      <div class="flex flex-wrap items-center justify-between gap-2 mb-4">
        <div>
          <h2 class="text-base font-bold text-[#0F172A] dark:text-white">Headcount by Department</h2>
          <p class="text-xs text-slate-400">Click any department bar to filter the directory table below</p>
        </div>
        ${ui.teamDeptFilter !== 'All' ? `<button onclick="ui.teamDeptFilter='All'; renderTeamDirectoryView(document.getElementById('viewContainer'));" class="text-xs font-semibold text-emerald-600 hover:underline">Clear Filter (${escapeHtml(ui.teamDeptFilter)})</button>` : ''}
      </div>
      <div class="h-52 w-full">
        <canvas id="deptBarChart"></canvas>
      </div>
    </div>

    <!-- Directory Table Card -->
    <div class="bg-white dark:bg-slate-900 rounded-3xl p-6 shadow-card border border-slate-100 dark:border-slate-800 animate-enter stagger-3">
      <div class="flex flex-wrap items-center justify-between gap-3 mb-4">
        <h2 class="text-base font-bold text-[#0F172A] dark:text-white">All Employees</h2>
        <div class="flex flex-wrap items-center gap-2">
          <input type="text" value="${escapeHtml(ui.teamSearch)}" oninput="ui.teamSearch=this.value; ui.teamPage=1; renderTeamDirectoryTable();" placeholder="Search name, email, role..." class="w-48 px-3.5 py-1.5 text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-full focus:outline-none focus:ring-2 focus:ring-emerald-500/40" />
          <select onchange="ui.teamDeptFilter=this.value; ui.teamPage=1; renderTeamDirectoryTable();" class="text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-full px-3 py-1.5">
            <option value="All">All Departments</option>
            ${depts.map(d => `<option value="${d}" ${ui.teamDeptFilter===d?'selected':''}>${d}</option>`).join('')}
          </select>
        </div>
      </div>
      <div id="dashBulkBar" class="hidden mb-3 px-4 py-2 rounded-2xl bg-emerald-50 dark:bg-emerald-950/50 flex items-center justify-between">
        <span id="dashBulkCount" class="text-xs font-bold text-emerald-800 dark:text-emerald-300">0 selected</span>
        <button onclick="bulkDeleteEmployees()" class="text-xs font-semibold px-3 py-1 rounded-full bg-rose-600 text-white">Delete Selected</button>
      </div>
      <div id="dashboardTableWrap" class="overflow-x-auto"></div>
    </div>
  `;

  renderDeptBarChart(depts);
  renderTeamDirectoryTable();
}

function renderTeamDirectoryTable() {
  const prevSeg = state.dashboardSegment;
  state.dashboardSegment = 'company';
  renderDashboardTable();
  state.dashboardSegment = prevSeg;
}

function renderDeptBarChart(depts) {
  const canvas = document.getElementById('deptBarChart');
  if (!canvas) return;
  destroyChart('deptBar');
  const counts = depts.map(d => state.employees.filter(e => e.department === d).length);
  const isDark = state.theme === 'dark';

  chartInstances['deptBar'] = new Chart(canvas.getContext('2d'), {
    type: 'bar',
    data: {
      labels: depts,
      datasets: [{
        label: 'Employees',
        data: counts,
        backgroundColor: depts.map(d => ui.teamDeptFilter === d ? '#F59E0B' : '#10B981'),
        borderRadius: 10,
        barThickness: 36
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: {
        y: { beginAtZero: true, ticks: { stepSize: 1, color: isDark ? '#94A3B8' : '#64748B' }, grid: { color: isDark ? 'rgba(148,163,184,0.1)' : 'rgba(15,23,42,0.05)' } },
        x: { ticks: { color: isDark ? '#94A3B8' : '#64748B' }, grid: { display: false } }
      },
      onClick: (evt, els) => {
        if (els.length > 0) {
          const dept = depts[els[0].index];
          ui.teamDeptFilter = ui.teamDeptFilter === dept ? 'All' : dept;
          ui.teamPage = 1;
          renderTeamDirectoryView(document.getElementById('viewContainer'));
        }
      }
    }
  });
}

/* =========================================================================
   8. VIEW 3: JOBS & RECRUITMENT PIPELINE
========================================================================= */
function renderJobsView(container) {
  const activeJobs = state.jobs.filter(j => j.status === 'Active').length;
  const totalApplicants = state.jobs.reduce((s, j) => s + Number(j.applicants || 0), 0);

  container.innerHTML = `
    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 animate-enter">
      <div>
        <p class="text-xs font-semibold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider">Talent Acquisition</p>
        <h1 class="text-2xl sm:text-3xl font-bold text-[#0F172A] dark:text-white mt-0.5">Jobs &amp; Recruitment Pipeline</h1>
      </div>
      <button onclick="openJobModal()" class="inline-flex items-center gap-2 bg-[#0F172A] hover:bg-emerald-600 dark:bg-emerald-600 text-white text-xs sm:text-sm font-semibold px-5 py-2.5 rounded-full shadow-sm transition-colors">
        <i data-lucide="plus" class="w-4 h-4"></i> New Job Post
      </button>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-12 gap-5 mb-5">
      <div class="lg:col-span-4 flex flex-col gap-5">
        <div class="bg-white dark:bg-slate-900 rounded-3xl p-5 shadow-card border border-slate-100 dark:border-slate-800 flex-1">
          <p class="text-xs font-medium text-slate-400">Open Active Roles</p>
          <p class="text-3xl font-bold text-[#0F172A] dark:text-white mt-1">${activeJobs}</p>
          <p class="text-xs text-emerald-600 font-semibold mt-2">Across ${state.jobs.length} total postings</p>
        </div>
        <div class="bg-white dark:bg-slate-900 rounded-3xl p-5 shadow-card border border-slate-100 dark:border-slate-800 flex-1">
          <p class="text-xs font-medium text-slate-400">Total Applicants</p>
          <p class="text-3xl font-bold text-[#0F172A] dark:text-white mt-1">${totalApplicants}</p>
          <p class="text-xs text-amber-600 font-semibold mt-2">+14% conversion this week</p>
        </div>
      </div>

      <div class="lg:col-span-8 bg-white dark:bg-slate-900 rounded-3xl p-6 shadow-card border border-slate-100 dark:border-slate-800">
        <div class="flex items-center justify-between mb-3">
          <h2 class="text-base font-bold text-[#0F172A] dark:text-white">Applicants by Open Position</h2>
          <span class="text-xs text-slate-400">Live sync with job posts</span>
        </div>
        <div class="h-52 w-full">
          <canvas id="jobsPipelineChart"></canvas>
        </div>
      </div>
    </div>

    <div class="bg-white dark:bg-slate-900 rounded-3xl p-6 shadow-card border border-slate-100 dark:border-slate-800 animate-enter">
      <div class="flex flex-wrap items-center justify-between gap-3 mb-4">
        <h2 class="text-base font-bold text-[#0F172A] dark:text-white">Job Postings</h2>
        <div class="flex flex-wrap items-center gap-2">
          <input type="text" value="${escapeHtml(ui.jobSearch)}" oninput="ui.jobSearch=this.value; renderJobsTable();" placeholder="Search job title..." class="w-44 px-3.5 py-1.5 text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-full focus:outline-none focus:ring-2 focus:ring-emerald-500/40" />
          <select onchange="ui.jobFilter=this.value; renderJobsTable();" class="text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-full px-3 py-1.5">
            <option value="All" ${ui.jobFilter==='All'?'selected':''}>All Statuses</option>
            <option value="Active" ${ui.jobFilter==='Active'?'selected':''}>Active</option>
            <option value="Paused" ${ui.jobFilter==='Paused'?'selected':''}>Paused</option>
            <option value="Closed" ${ui.jobFilter==='Closed'?'selected':''}>Closed</option>
          </select>
        </div>
      </div>
      <div id="jobsTableWrap" class="overflow-x-auto"></div>
    </div>
  `;

  renderJobsChart();
  renderJobsTable();
}

function renderJobsChart() {
  const canvas = document.getElementById('jobsPipelineChart');
  if (!canvas) return;
  destroyChart('jobsPipeline');
  const isDark = state.theme === 'dark';

  chartInstances['jobsPipeline'] = new Chart(canvas.getContext('2d'), {
    type: 'line',
    data: {
      labels: state.jobs.map(j => j.title.split(' ').slice(0, 2).join(' ')),
      datasets: [{
        label: 'Applicants',
        data: state.jobs.map(j => j.applicants),
        borderColor: '#059669',
        backgroundColor: 'rgba(16, 185, 129, 0.14)',
        fill: true,
        tension: 0.38,
        pointBackgroundColor: '#059669',
        pointRadius: 5,
        pointHoverRadius: 7
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: {
        y: { beginAtZero: true, ticks: { color: isDark ? '#94A3B8' : '#64748B' }, grid: { color: isDark ? 'rgba(148,163,184,0.1)' : 'rgba(15,23,42,0.05)' } },
        x: { ticks: { color: isDark ? '#94A3B8' : '#64748B' }, grid: { display: false } }
      }
    }
  });
}

function renderJobsTable() {
  const wrap = document.getElementById('jobsTableWrap');
  if (!wrap) return;
  const filtered = state.jobs.filter(j => {
    const q = ui.jobSearch.trim().toLowerCase();
    const mq = !q || j.title.toLowerCase().includes(q) || j.department.toLowerCase().includes(q);
    const ms = ui.jobFilter === 'All' || j.status === ui.jobFilter;
    return mq && ms;
  });

  if (filtered.length === 0) {
    wrap.innerHTML = `<div class="py-10 text-center text-xs text-slate-400">No job postings match your filter.</div>`;
    return;
  }

  const statusPill = (s, id) => {
    const map = {
      Active: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-300',
      Paused: 'bg-amber-100 text-amber-800 dark:bg-amber-950/70 dark:text-amber-300',
      Closed: 'bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
    };
    return `<button onclick="cycleJobStatus('${id}')" title="Click to toggle status" class="px-3 py-1 rounded-full text-[11px] font-bold ${map[s] || map.Active}">${escapeHtml(s)}</button>`;
  };

  wrap.innerHTML = `
    <table class="w-full text-left border-collapse min-w-[640px]">
      <thead>
        <tr class="text-[11px] font-semibold text-slate-400 border-b border-slate-100 dark:border-slate-800">
          <th class="py-2.5 px-2">Role Title</th>
          <th class="py-2.5 px-2">Department</th>
          <th class="py-2.5 px-2">Location</th>
          <th class="py-2.5 px-2">Applicants</th>
          <th class="py-2.5 px-2">Salary Range</th>
          <th class="py-2.5 px-2">Status</th>
          <th class="py-2.5 px-2 text-right">Actions</th>
        </tr>
      </thead>
      <tbody class="divide-y divide-slate-100 dark:divide-slate-800 text-xs sm:text-[13px]">
        ${filtered.map(j => `
          <tr class="hover:bg-slate-50/80 dark:hover:bg-slate-800/40 transition-colors">
            <td class="py-3 px-2 font-bold text-[#0F172A] dark:text-white">${escapeHtml(j.title)}<p class="text-[11px] font-normal text-slate-400">${escapeHtml(j.type)} · ${escapeHtml(j.posted)}</p></td>
            <td class="py-3 px-2 text-slate-600 dark:text-slate-300">${escapeHtml(j.department)}</td>
            <td class="py-3 px-2 text-slate-600 dark:text-slate-300">${escapeHtml(j.location)}</td>
            <td class="py-3 px-2 font-bold text-emerald-600 dark:text-emerald-400">${j.applicants}</td>
            <td class="py-3 px-2 text-slate-600 dark:text-slate-300">${escapeHtml(j.salary)}</td>
            <td class="py-3 px-2">${statusPill(j.status, j.id)}</td>
            <td class="py-3 px-2 text-right">
              <button onclick="openJobModal('${j.id}')" class="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 hover:text-emerald-600" title="Edit"><i data-lucide="pencil" class="w-4 h-4"></i></button>
              <button onclick="deleteJob('${j.id}')" class="p-1.5 rounded-lg hover:bg-rose-50 dark:hover:bg-rose-950/40 text-slate-500 hover:text-rose-600" title="Delete"><i data-lucide="trash-2" class="w-4 h-4"></i></button>
            </td>
          </tr>
        `).join('')}
      </tbody>
    </table>
  `;
  if (window.lucide) lucide.createIcons();
}

function cycleJobStatus(id) {
  const job = state.jobs.find(j => j.id === id);
  if (!job) return;
  const order = ['Active', 'Paused', 'Closed'];
  job.status = order[(order.indexOf(job.status) + 1) % order.length];
  saveState();
  renderJobsView(document.getElementById('viewContainer'));
  showToast(`"${job.title}" status changed to ${job.status}`);
}

function deleteJob(id) {
  state.jobs = state.jobs.filter(j => j.id !== id);
  saveState();
  renderJobsView(document.getElementById('viewContainer'));
  showToast('Job posting removed');
}

/* =========================================================================
   9. VIEW 4: ANALYTICS & REPORTS
========================================================================= */
function renderAnalyticsView(container) {
  container.innerHTML = `
    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 animate-enter">
      <div>
        <p class="text-xs font-semibold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider">Executive Insights</p>
        <h1 class="text-2xl sm:text-3xl font-bold text-[#0F172A] dark:text-white mt-0.5">Analytics &amp; Reports</h1>
      </div>
      <div class="inline-flex bg-white dark:bg-slate-900 p-1 rounded-full shadow-pill border border-slate-100 dark:border-slate-800">
        ${['6M', '1Y'].map(r => `
          <button onclick="ui.analyticsRange='${r}'; renderAnalyticsView(document.getElementById('viewContainer'));" class="px-4 py-1.5 rounded-full text-xs font-semibold ${ui.analyticsRange===r ? 'bg-[#0F172A] dark:bg-emerald-600 text-white' : 'text-slate-500'}">${r}</button>
        `).join('')}
      </div>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-2 gap-5 mb-5">
      <div class="bg-white dark:bg-slate-900 rounded-3xl p-6 shadow-card border border-slate-100 dark:border-slate-800">
        <h2 class="text-base font-bold text-[#0F172A] dark:text-white mb-4">Retention vs. Turnover Trend (%)</h2>
        <div class="h-60"><canvas id="retentionTrendChart"></canvas></div>
      </div>
      <div class="bg-white dark:bg-slate-900 rounded-3xl p-6 shadow-card border border-slate-100 dark:border-slate-800">
        <h2 class="text-base font-bold text-[#0F172A] dark:text-white mb-4">Hiring Velocity &amp; Productivity Index</h2>
        <div class="h-60"><canvas id="velocityBarChart"></canvas></div>
      </div>
    </div>

    <div class="bg-white dark:bg-slate-900 rounded-3xl p-6 shadow-card border border-slate-100 dark:border-slate-800">
      <div class="flex items-center justify-between mb-4">
        <h2 class="text-base font-bold text-[#0F172A] dark:text-white">Generated HR Reports</h2>
        <button onclick="addQuickReport()" class="px-4 py-1.5 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold">+ Generate Report</button>
      </div>
      <div class="overflow-x-auto">
        <table class="w-full text-left border-collapse min-w-[560px]">
          <thead>
            <tr class="text-[11px] font-semibold text-slate-400 border-b border-slate-100 dark:border-slate-800">
              <th class="py-2.5 px-2">Report Name</th>
              <th class="py-2.5 px-2">Category</th>
              <th class="py-2.5 px-2">Owner</th>
              <th class="py-2.5 px-2">Health Score</th>
              <th class="py-2.5 px-2">Status</th>
              <th class="py-2.5 px-2 text-right">Action</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-100 dark:divide-slate-800 text-xs sm:text-[13px]">
            ${state.reports.map(r => `
              <tr class="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                <td class="py-3 px-2 font-bold text-[#0F172A] dark:text-white">${escapeHtml(r.name)}<p class="text-[11px] font-normal text-slate-400">${escapeHtml(r.date)}</p></td>
                <td class="py-3 px-2 text-slate-600 dark:text-slate-300">${escapeHtml(r.category)}</td>
                <td class="py-3 px-2 text-slate-600 dark:text-slate-300">${escapeHtml(r.owner)}</td>
                <td class="py-3 px-2 font-bold text-emerald-600">${escapeHtml(r.score)}</td>
                <td class="py-3 px-2"><span class="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400">${escapeHtml(r.status)}</span></td>
                <td class="py-3 px-2 text-right">
                  <button onclick="deleteReport('${r.id}')" class="text-xs font-semibold text-rose-600 hover:underline">Remove</button>
                </td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    </div>
  `;

  renderAnalyticsCharts();
}

function renderAnalyticsCharts() {
  const isDark = state.theme === 'dark';
  const labels = ui.analyticsRange === '6M' ? ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'] : ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const retentionData = ui.analyticsRange === '6M' ? [84, 86, 85, 88, 87, 89] : [82, 83, 84, 85, 86, 85, 87, 88, 86, 89, 90, 91];
  const turnoverData = retentionData.map(v => 100 - v);

  const c1 = document.getElementById('retentionTrendChart');
  if (c1) {
    destroyChart('retentionTrend');
    chartInstances['retentionTrend'] = new Chart(c1.getContext('2d'), {
      type: 'line',
      data: {
        labels,
        datasets: [
          { label: 'Retention %', data: retentionData, borderColor: '#059669', backgroundColor: 'rgba(16,185,129,0.12)', fill: true, tension: 0.35 },
          { label: 'Turnover %', data: turnoverData, borderColor: '#F59E0B', backgroundColor: 'transparent', borderDash: [5, 5], tension: 0.35 }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
          y: { ticks: { color: isDark ? '#94A3B8' : '#64748B' }, grid: { color: isDark ? 'rgba(148,163,184,0.1)' : 'rgba(15,23,42,0.05)' } },
          x: { ticks: { color: isDark ? '#94A3B8' : '#64748B' }, grid: { display: false } }
        }
      }
    });
  }

  const c2 = document.getElementById('velocityBarChart');
  if (c2) {
    destroyChart('velocityBar');
    chartInstances['velocityBar'] = new Chart(c2.getContext('2d'), {
      type: 'bar',
      data: {
        labels: labels.slice(0, 6),
        datasets: [
          { label: 'New Hires', data: [12, 16, 14, 19, 22, 18], backgroundColor: '#10B981', borderRadius: 8 },
          { label: 'Promotions', data: [4, 6, 5, 8, 7, 9], backgroundColor: '#0F172A', borderRadius: 8 }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
          y: { beginAtZero: true, ticks: { color: isDark ? '#94A3B8' : '#64748B' }, grid: { color: isDark ? 'rgba(148,163,184,0.1)' : 'rgba(15,23,42,0.05)' } },
          x: { ticks: { color: isDark ? '#94A3B8' : '#64748B' }, grid: { display: false } }
        }
      }
    });
  }
}

function addQuickReport() {
  const id = 'rep-' + Date.now();
  state.reports.unshift({
    id,
    name: `Live HR Snapshot #${state.reports.length + 1}`,
    category: 'Retention',
    owner: 'Adrian Mercer',
    date: new Date().toISOString().slice(0, 10),
    score: '95%',
    status: 'Published'
  });
  saveState();
  renderAnalyticsView(document.getElementById('viewContainer'));
  showToast('New HR snapshot report generated');
}

function deleteReport(id) {
  state.reports = state.reports.filter(r => r.id !== id);
  saveState();
  renderAnalyticsView(document.getElementById('viewContainer'));
  showToast('Report removed');
}

/* =========================================================================
   10. VIEW 5: CREDITS & WORKSPACE SETTINGS
========================================================================= */
function renderSettingsView(container) {
  container.innerHTML = `
    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 animate-enter">
      <div>
        <p class="text-xs font-semibold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider">Billing &amp; Workspace</p>
        <h1 class="text-2xl sm:text-3xl font-bold text-[#0F172A] dark:text-white mt-0.5">Credits &amp; Workspace Settings</h1>
      </div>
      <div class="flex items-center gap-2.5">
        <button onclick="openTopUpModal()" class="px-5 py-2.5 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-semibold shadow-sm">+ Top-Up Credits</button>
        <button onclick="openResetConfirm()" class="px-5 py-2.5 rounded-full bg-rose-50 dark:bg-rose-950/50 text-rose-600 dark:text-rose-400 hover:bg-rose-100 text-xs sm:text-sm font-semibold">Reset Data Default</button>
      </div>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-12 gap-5">
      <div class="lg:col-span-5 bg-white dark:bg-slate-900 rounded-3xl p-6 shadow-card border border-slate-100 dark:border-slate-800 space-y-4">
        <h2 class="text-base font-bold text-[#0F172A] dark:text-white">Workspace Preferences</h2>
        <div>
          <label class="block text-xs font-semibold text-slate-500 mb-1.5">Organization Name</label>
          <input id="wsNameInput" type="text" value="${escapeHtml(state.companyName)}" class="w-full px-4 py-2.5 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500" />
        </div>
        <div class="flex items-center justify-between py-2 border-t border-slate-100 dark:border-slate-800">
          <div>
            <p class="text-sm font-bold text-slate-800 dark:text-slate-100">Dark Mode Appearance</p>
            <p class="text-xs text-slate-400">Switch between Clean Light &amp; Obsidian Dark</p>
          </div>
          <button onclick="toggleTheme()" class="px-4 py-1.5 rounded-full bg-slate-100 dark:bg-slate-800 text-xs font-bold">${state.theme === 'dark' ? 'Dark On' : 'Light On'}</button>
        </div>
        <button onclick="saveWorkspaceSettings()" class="w-full py-2.5 rounded-full bg-[#0F172A] hover:bg-emerald-600 dark:bg-emerald-600 text-white text-sm font-semibold transition-colors">Save Settings</button>
      </div>

      <div class="lg:col-span-7 bg-white dark:bg-slate-900 rounded-3xl p-6 shadow-card border border-slate-100 dark:border-slate-800">
        <div class="flex items-center justify-between mb-4">
          <h2 class="text-base font-bold text-[#0F172A] dark:text-white">Hero Credits Ledger</h2>
          <span class="text-sm font-extrabold text-emerald-600">${state.credits.toLocaleString('en-US')} credits</span>
        </div>
        <div class="overflow-x-auto">
          <table class="w-full text-left border-collapse min-w-[460px]">
            <thead>
              <tr class="text-[11px] font-semibold text-slate-400 border-b border-slate-100 dark:border-slate-800">
                <th class="py-2 px-2">Description</th>
                <th class="py-2 px-2">Date</th>
                <th class="py-2 px-2">Amount</th>
                <th class="py-2 px-2 text-right">Status</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-100 dark:divide-slate-800 text-xs sm:text-[13px]">
              ${state.transactions.map(t => `
                <tr>
                  <td class="py-3 px-2 font-semibold text-slate-800 dark:text-slate-100">${escapeHtml(t.desc)}</td>
                  <td class="py-3 px-2 text-slate-400">${escapeHtml(t.date)}</td>
                  <td class="py-3 px-2 font-bold ${t.type==='Credit'?'text-emerald-600':'text-amber-600'}">${escapeHtml(t.amount)}</td>
                  <td class="py-3 px-2 text-right"><span class="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">${escapeHtml(t.status)}</span></td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  `;
}

function saveWorkspaceSettings() {
  const inp = document.getElementById('wsNameInput');
  if (inp && inp.value.trim()) {
    state.companyName = inp.value.trim();
    saveState();
    showToast('Workspace settings saved');
  }
}

/* =========================================================================
   11. CRUD MODALS & DETAIL DRAWERS (Employee, Job, Credits, Pro, Search, Reset)
========================================================================= */
function openEmployeeDrawer(id) {
  const list = [...state.employees, ...state.jobSeekers];
  const emp = list.find(e => e.id === id);
  if (!emp) return;

  openDrawer(`
    <div>
      <div class="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800">
        <h3 class="text-base font-bold text-[#0F172A] dark:text-white">Member Profile</h3>
        <button aria-label="Close member details" onclick="closeDrawer()" class="w-8 h-8 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center justify-center text-slate-400"><i data-lucide="x" class="w-4 h-4"></i></button>
      </div>
      <div class="flex items-center gap-4 my-6">
        <img src="${escapeHtml(emp.avatar)}" onerror="this.onerror=null;this.src=getAvatarFallback('${getInitials(emp.name)}')" class="w-16 h-16 rounded-2xl object-cover ring-4 ring-emerald-50 dark:ring-emerald-950" />
        <div>
          <h4 class="text-lg font-bold text-[#0F172A] dark:text-white">${escapeHtml(emp.name)}</h4>
          <p class="text-xs text-slate-500">${escapeHtml(emp.role)} · ${escapeHtml(emp.department || 'General')}</p>
          <p class="text-xs text-emerald-600 font-medium mt-0.5">${escapeHtml(emp.email)}</p>
        </div>
      </div>
      <div class="space-y-3 text-xs sm:text-sm">
        <div class="flex justify-between p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60"><span class="text-slate-400">Tenure / Experience</span><span class="font-bold">${escapeHtml(emp.length)}</span></div>
        <div class="flex justify-between p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60"><span class="text-slate-400">Productivity</span><span class="font-bold">${escapeHtml(emp.productivity)}</span></div>
        <div class="flex justify-between p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60"><span class="text-slate-400">Current Status</span><span class="font-bold">${escapeHtml(emp.status)}</span></div>
        <div class="flex justify-between p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60"><span class="text-slate-400">Compensation</span><span class="font-bold">${escapeHtml(emp.salary || '$120,000')}</span></div>
        <div class="flex justify-between p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60"><span class="text-slate-400">Location</span><span class="font-bold">${escapeHtml(emp.location || 'Remote')}</span></div>
      </div>
    </div>
    <div class="flex gap-2.5 pt-6 border-t border-slate-100 dark:border-slate-800 mt-6">
      <button onclick="closeDrawer(); openEmployeeModal('${emp.id}')" class="flex-1 py-2.5 rounded-full bg-[#0F172A] dark:bg-emerald-600 text-white text-xs font-bold">Edit Member</button>
      <button onclick="closeDrawer(); confirmDeleteEmployee('${emp.id}')" class="px-5 py-2.5 rounded-full bg-rose-50 dark:bg-rose-950/50 text-rose-600 text-xs font-bold">Delete</button>
    </div>
  `);
}

function openEmployeeModal(editId = null) {
  const isCompany = state.dashboardSegment === 'company' || state.activeView === 'team';
  const list = isCompany ? state.employees : state.jobSeekers;
  const emp = editId ? list.find(e => e.id === editId) : null;

  openModal(`
    <div class="p-6">
      <div class="flex items-center justify-between mb-5">
        <h3 class="text-lg font-bold text-[#0F172A] dark:text-white">${emp ? 'Edit Member' : 'Add New Member'}</h3>
        <button aria-label="Close dialog" onclick="closeModal()" class="w-8 h-8 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center justify-center text-slate-400"><i data-lucide="x" class="w-4 h-4"></i></button>
      </div>
      <form onsubmit="submitEmployeeForm(event, '${editId || ''}')" class="space-y-4">
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <div>
            <label class="block text-xs font-semibold text-slate-500 mb-1">Full Name *</label>
            <input id="empName" required value="${escapeHtml(emp?.name || '')}" placeholder="e.g. Jordan Blake" class="w-full px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm focus:ring-2 focus:ring-emerald-500 outline-none" />
          </div>
          <div>
            <label class="block text-xs font-semibold text-slate-500 mb-1">Email *</label>
            <input id="empEmail" type="email" required value="${escapeHtml(emp?.email || '')}" placeholder="jordan@heroes.io" class="w-full px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm focus:ring-2 focus:ring-emerald-500 outline-none" />
          </div>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <div>
            <label class="block text-xs font-semibold text-slate-500 mb-1">Role *</label>
            <input id="empRole" required value="${escapeHtml(emp?.role || '')}" placeholder="e.g. Product Manager" class="w-full px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm focus:ring-2 focus:ring-emerald-500 outline-none" />
          </div>
          <div>
            <label class="block text-xs font-semibold text-slate-500 mb-1">Department</label>
            <select id="empDept" class="w-full px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm">
              ${['Engineering', 'Product', 'Design', 'HR & People', 'Marketing'].map(d => `<option ${emp?.department===d?'selected':''}>${d}</option>`).join('')}
            </select>
          </div>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div>
            <label class="block text-xs font-semibold text-slate-500 mb-1">Tenure</label>
            <input id="empLength" value="${escapeHtml(emp?.length || '6 months 10 days')}" class="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs" />
          </div>
          <div>
            <label class="block text-xs font-semibold text-slate-500 mb-1">Productivity</label>
            <select id="empProd" class="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs">
              ${['High', 'Medium', 'Low'].map(p => `<option ${emp?.productivity===p?'selected':''}>${p}</option>`).join('')}
            </select>
          </div>
          <div>
            <label class="block text-xs font-semibold text-slate-500 mb-1">Status</label>
            <select id="empStatus" class="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs">
              ${['Free for project', 'On project', 'On leave'].map(s => `<option ${emp?.status===s?'selected':''}>${s}</option>`).join('')}
            </select>
          </div>
        </div>
        <div class="flex justify-end gap-2 pt-3">
          <button type="button" onclick="closeModal()" class="px-5 py-2 rounded-full border border-slate-200 dark:border-slate-700 text-xs font-semibold">Cancel</button>
          <button type="submit" class="px-6 py-2 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold">${emp ? 'Save Changes' : 'Add Member'}</button>
        </div>
      </form>
    </div>
  `);
}

function submitEmployeeForm(e, editId) {
  e.preventDefault();
  const isCompany = state.dashboardSegment === 'company' || state.activeView === 'team';
  const list = isCompany ? state.employees : state.jobSeekers;
  const payload = {
    name: document.getElementById('empName').value.trim(),
    email: document.getElementById('empEmail').value.trim(),
    role: document.getElementById('empRole').value.trim(),
    department: document.getElementById('empDept').value,
    length: document.getElementById('empLength').value.trim() || '1 month',
    productivity: document.getElementById('empProd').value,
    status: document.getElementById('empStatus').value
  };

  if (editId) {
    const idx = list.findIndex(x => x.id === editId);
    if (idx > -1) list[idx] = { ...list[idx], ...payload };
    showToast(`${payload.name} updated successfully`);
  } else {
    list.unshift({
      id: (isCompany ? 'emp-' : 'js-') + Date.now(),
      ...payload,
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=140&q=80',
      salary: '$125,000',
      location: 'Remote'
    });
    showToast(`${payload.name} added to team`);
  }
  saveState();
  closeModal();
  renderCurrentView();
}

function confirmDeleteEmployee(id) {
  openModal(`
    <div class="p-6 text-center">
      <div class="w-12 h-12 rounded-2xl bg-rose-50 dark:bg-rose-950/60 text-rose-600 flex items-center justify-center mx-auto mb-3">
        <i data-lucide="trash-2" class="w-6 h-6"></i>
      </div>
      <h3 class="text-base font-bold text-[#0F172A] dark:text-white">Remove Team Member?</h3>
      <p class="text-xs text-slate-500 mt-1 mb-5">This action will immediately update your staff counters and charts.</p>
      <div class="flex justify-center gap-2.5">
        <button onclick="closeModal()" class="px-5 py-2 rounded-full border border-slate-200 dark:border-slate-700 text-xs font-semibold">Cancel</button>
        <button onclick="executeDeleteEmployee('${id}')" class="px-5 py-2 rounded-full bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold">Yes, Delete</button>
      </div>
    </div>
  `);
}

function executeDeleteEmployee(id) {
  state.employees = state.employees.filter(e => e.id !== id);
  state.jobSeekers = state.jobSeekers.filter(e => e.id !== id);
  ui.teamSelected.delete(id);
  saveState();
  closeModal();
  renderCurrentView();
  showToast('Record deleted successfully');
}

/* ----- Create / Edit Job Post Modal ----- */
function openJobModal(editId = null) {
  const job = editId ? state.jobs.find(j => j.id === editId) : null;
  openModal(`
    <div class="p-6">
      <div class="flex items-center justify-between mb-5">
        <h3 class="text-lg font-bold text-[#0F172A] dark:text-white">${job ? 'Edit Job Post' : 'Create New Job Post'}</h3>
        <button aria-label="Close dialog" onclick="closeModal()" class="w-8 h-8 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center justify-center text-slate-400"><i data-lucide="x" class="w-4 h-4"></i></button>
      </div>
      <form onsubmit="submitJobForm(event, '${editId || ''}')" class="space-y-4">
        <div>
          <label class="block text-xs font-semibold text-slate-500 mb-1">Job Title *</label>
          <input id="jobTitle" required value="${escapeHtml(job?.title || '')}" placeholder="e.g. Principal UI Engineer" class="w-full px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm" />
        </div>
        <div class="grid grid-cols-2 gap-3">
          <div>
            <label class="block text-xs font-semibold text-slate-500 mb-1">Department</label>
            <select id="jobDept" class="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm">
              ${['Engineering', 'Product', 'Design', 'HR & People', 'Marketing'].map(d => `<option ${job?.department===d?'selected':''}>${d}</option>`).join('')}
            </select>
          </div>
          <div>
            <label class="block text-xs font-semibold text-slate-500 mb-1">Location</label>
            <input id="jobLoc" value="${escapeHtml(job?.location || 'Remote')}" class="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm" />
          </div>
        </div>
        <div class="grid grid-cols-2 gap-3">
          <div>
            <label class="block text-xs font-semibold text-slate-500 mb-1">Salary Range</label>
            <input id="jobSal" value="${escapeHtml(job?.salary || '$120k – $150k')}" class="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm" />
          </div>
          <div>
            <label class="block text-xs font-semibold text-slate-500 mb-1">Status</label>
            <select id="jobStatus" class="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm">
              ${['Active', 'Paused', 'Closed'].map(s => `<option ${job?.status===s?'selected':''}>${s}</option>`).join('')}
            </select>
          </div>
        </div>
        <div class="flex justify-end gap-2 pt-3">
          <button type="button" onclick="closeModal()" class="px-5 py-2 rounded-full border border-slate-200 dark:border-slate-700 text-xs font-semibold">Cancel</button>
          <button type="submit" class="px-6 py-2 rounded-full bg-[#0F172A] hover:bg-emerald-600 dark:bg-emerald-600 text-white text-xs font-bold">${job ? 'Save Job' : 'Publish (-15 Credits)'}</button>
        </div>
      </form>
    </div>
  `);
}

function submitJobForm(e, editId) {
  e.preventDefault();
  const payload = {
    title: document.getElementById('jobTitle').value.trim(),
    department: document.getElementById('jobDept').value,
    location: document.getElementById('jobLoc').value.trim() || 'Remote',
    salary: document.getElementById('jobSal').value.trim() || '$120k – $150k',
    status: document.getElementById('jobStatus').value
  };
  if (editId) {
    const idx = state.jobs.findIndex(j => j.id === editId);
    if (idx > -1) state.jobs[idx] = { ...state.jobs[idx], ...payload };
    showToast('Job post updated');
  } else {
    state.jobs.unshift({ id: 'job-' + Date.now(), ...payload, type: 'Full-time', applicants: 1, posted: 'Just now' });
    state.credits = Math.max(0, state.credits - 15);
    state.transactions.unshift({ id: 'tx-' + Date.now(), desc: `New Job Post: ${payload.title}`, date: 'Today', amount: '-15', type: 'Debit', status: 'Completed' });
    showToast(`Published "${payload.title}" (-15 hero credits)`);
  }
  saveState();
  closeModal();
  renderCurrentView();
}

/* ----- Top-Up Hero Credits Modal ----- */
function openTopUpModal() {
  openModal(`
    <div class="p-6">
      <div class="flex items-center justify-between mb-4">
        <h3 class="text-lg font-bold text-[#0F172A] dark:text-white">Top-Up Hero Credits</h3>
        <button aria-label="Close dialog" onclick="closeModal()" class="w-8 h-8 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center justify-center text-slate-400"><i data-lucide="x" class="w-4 h-4"></i></button>
      </div>
      <p class="text-xs text-slate-500 mb-4">Current balance: <strong class="text-emerald-600">${state.credits} hero credits</strong></p>
      <div class="grid grid-cols-3 gap-3 mb-5">
        ${[100, 250, 500].map(amt => `
          <button onclick="addCredits(${amt})" class="p-4 rounded-2xl border border-slate-200 dark:border-slate-700 hover:border-emerald-500 hover:bg-emerald-50/50 dark:hover:bg-emerald-950/30 text-center transition-all">
            <p class="text-xl font-extrabold text-[#0F172A] dark:text-white">+${amt}</p>
            <p class="text-[11px] text-slate-400 mt-0.5">credits</p>
          </button>
        `).join('')}
      </div>
    </div>
  `);
}

function addCredits(amt) {
  state.credits += amt;
  state.transactions.unshift({ id: 'tx-' + Date.now(), desc: `Instant Credit Top-Up (+${amt})`, date: 'Today', amount: `+${amt}`, type: 'Credit', status: 'Completed' });
  saveState();
  closeModal();
  renderCurrentView();
  showToast(`Added +${amt} hero credits to your balance`);
}

/* ----- Heroes Pro Upgrade Modal ----- */
function openProModal() {
  openModal(`
    <div class="p-6">
      <div class="promo-emerald-card rounded-2xl p-5 text-white mb-5">
        <span class="text-[11px] font-bold uppercase tracking-wider bg-white/20 px-2.5 py-0.5 rounded-full">Heroes Pro</span>
        <h3 class="text-xl font-bold mt-2">Become super-HR with AI superpowers</h3>
        <p class="text-xs text-emerald-50 mt-1">Join 230k+ HR leaders automating sourcing, retention forecasts, and payroll.</p>
      </div>
      <ul class="space-y-2.5 text-xs sm:text-sm text-slate-600 dark:text-slate-300 mb-6">
        <li class="flex items-center gap-2"><i data-lucide="check-circle-2" class="w-4 h-4 text-emerald-500"></i> Unlimited AI candidate matching &amp; heatmaps</li>
        <li class="flex items-center gap-2"><i data-lucide="check-circle-2" class="w-4 h-4 text-emerald-500"></i> Real-time turnover risk alerts &amp; executive exports</li>
        <li class="flex items-center gap-2"><i data-lucide="check-circle-2" class="w-4 h-4 text-emerald-500"></i> 500 bonus Hero Credits every month</li>
      </ul>
      <div class="flex justify-end gap-2">
        <button onclick="closeModal()" class="px-5 py-2 rounded-full border border-slate-200 dark:border-slate-700 text-xs font-semibold">Maybe Later</button>
        <button onclick="addCredits(500)" class="px-6 py-2 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold">Activate Pro Trial (+500 Credits)</button>
      </div>
    </div>
  `);
}

/* ----- Global Quick Search Modal ----- */
function openGlobalSearch() {
  openModal(`
    <div class="p-5">
      <div class="flex items-center gap-3 pb-3 border-b border-slate-100 dark:border-slate-800">
        <i data-lucide="search" class="w-5 h-5 text-emerald-500"></i>
        <input id="globalSearchInput" autofocus oninput="runGlobalSearch(this.value)" placeholder="Search employees, jobs, or jump to a page..." class="flex-1 bg-transparent text-sm outline-none text-slate-900 dark:text-white" />
        <button onclick="closeModal()" class="text-xs text-slate-400 px-2 py-1 rounded-lg bg-slate-100 dark:bg-slate-800">ESC</button>
      </div>
      <div id="globalSearchResults" class="mt-3 max-h-72 overflow-y-auto space-y-1.5 text-xs">
        <p class="text-slate-400 px-2 py-4 text-center">Type a name, role, or job title...</p>
      </div>
    </div>
  `);
}

function runGlobalSearch(q) {
  const box = document.getElementById('globalSearchResults');
  if (!box) return;
  const term = q.trim().toLowerCase();
  if (!term) {
    box.innerHTML = `<p class="text-slate-400 px-2 py-4 text-center">Type a name, role, or job title...</p>`;
    return;
  }
  const empHits = state.employees.filter(e => e.name.toLowerCase().includes(term) || e.role.toLowerCase().includes(term));
  const jobHits = state.jobs.filter(j => j.title.toLowerCase().includes(term));
  const items = [
    ...empHits.map(e => `<button onclick="closeModal(); openEmployeeDrawer('${e.id}')" class="w-full text-left px-3 py-2 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center justify-between"><span class="font-bold text-slate-800 dark:text-slate-100">${escapeHtml(e.name)}</span><span class="text-slate-400">${escapeHtml(e.role)}</span></button>`),
    ...jobHits.map(j => `<button onclick="closeModal(); switchView('jobs')" class="w-full text-left px-3 py-2 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center justify-between"><span class="font-bold text-emerald-600">${escapeHtml(j.title)}</span><span class="text-slate-400">Job Post</span></button>`)
  ];
  box.innerHTML = items.length ? items.join('') : `<p class="text-slate-400 px-2 py-4 text-center">No results found for "${escapeHtml(q)}"</p>`;
}

/* ----- Reset Data Default Confirmation ----- */
function openResetConfirm() {
  openModal(`
    <div class="p-6 text-center">
      <div class="w-12 h-12 rounded-2xl bg-amber-50 dark:bg-amber-950/60 text-amber-600 flex items-center justify-center mx-auto mb-3">
        <i data-lucide="rotate-ccw" class="w-6 h-6"></i>
      </div>
      <h3 class="text-base font-bold text-[#0F172A] dark:text-white">Reset to Default Demo Data?</h3>
      <p class="text-xs text-slate-500 mt-1 mb-5">All custom edits, new members, and credit changes will be restored to initial defaults.</p>
      <div class="flex justify-center gap-2.5">
        <button onclick="closeModal()" class="px-5 py-2 rounded-full border border-slate-200 dark:border-slate-700 text-xs font-semibold">Cancel</button>
        <button onclick="executeResetData()" class="px-5 py-2 rounded-full bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold">Reset Now</button>
      </div>
    </div>
  `);
}

function executeResetData() {
  try { localStorage.removeItem(STORAGE_KEY); } catch (e) {}
  state = structuredClone(DEFAULT_DATA);
  ui.teamSelected.clear();
  ui.teamSearch = '';
  ui.teamFilter = 'All';
  ui.teamDeptFilter = 'All';
  ui.heatmapLevelFilter = null;
  applyTheme();
  closeModal();
  renderSidebar();
  renderCurrentView();
  showToast('Demo data restored to default');
}

/* =========================================================================
   12. BOOTSTRAP ON WINDOW LOAD
========================================================================= */
window.onload = function () {
  applyTheme();
  renderSidebar();
  renderCurrentView();
};
