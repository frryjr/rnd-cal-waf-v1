const MENU_LIST = [
  { id: 'home',   label: 'Beranda',       file: 'index.html',        active: true },
  { id: 'menu-1', label: '1. Wafer HBS',  file: 'pages/menu-1.html', active: true },
  { id: 'menu-2', label: '2. Menu 2',     file: 'pages/menu-2.html', active: false },
  { id: 'menu-3', label: '3. Menu 3',     file: 'pages/menu-3.html', active: false },
  { id: 'menu-4', label: '4. Menu 4',     file: 'pages/menu-4.html', active: false },
  { id: 'menu-5', label: '5. Menu 5',     file: 'pages/menu-5.html', active: false },
  { id: 'menu-6', label: '6. Menu 6',     file: 'pages/menu-6.html', active: false },
  { id: 'menu-7', label: '7. Menu 7',     file: 'pages/menu-7.html', active: false },
  { id: 'menu-8', label: '8. Menu 8',     file: 'pages/menu-8.html', active: false },
  { id: 'menu-9', label: '9. Menu 9',     file: 'pages/menu-9.html', active: false },
];

// Ikon SVG minimalis gaya Mobbin
const ICONS = {
  home: `<svg class="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>`,
  calc: `<svg class="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="16" height="20" x="4" y="2" rx="2"/><line x1="8" x2="16" y1="6" y2="6"/><line x1="16" x2="16" y1="14" y2="18"/><path d="M16 10h.01"/><path d="M12 10h.01"/><path d="M8 10h.01"/><path d="M12 14h.01"/><path d="M8 14h.01"/><path d="M12 18h.01"/><path d="M8 18h.01"/></svg>`,
  lock: `<svg class="w-3.5 h-3.5 shrink-0 opacity-50" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>`,
  search: `<svg class="w-3.5 h-3.5 text-neutral-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>`,
  menu: `<svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/></svg>`,
  close: `<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>`,
};

function renderSidebar() {
  const container = document.getElementById('sidebar-container');
  if (!container) return;

  const currentId = container.dataset.active || 'home';
  const isSubPage = window.location.pathname.includes('/pages/');
  const prefix = isSubPage ? '../' : '';

  const mainItems = MENU_LIST.filter((item) => item.id === 'home');
  const moduleItems = MENU_LIST.filter((item) => item.id !== 'home');

  const activeModulesCount = moduleItems.filter((item) => item.active).length;
  const totalModulesCount = moduleItems.length;
  const progressPercent = Math.round((activeModulesCount / totalModulesCount) * 100);

  const buildNavItem = (item) => {
    const isCurrent = item.id === currentId;
    const href = item.active ? `${prefix}${item.file}` : '#';
    const icon = item.id === 'home' ? ICONS.home : (item.active ? ICONS.calc : ICONS.lock);

    if (!item.active) {
      return `
        <div data-menu-label="${item.label.toLowerCase()}" class="menu-item group flex items-center justify-between px-3 py-2 rounded-xl text-[13px] text-neutral-400 cursor-not-allowed select-none">
          <div class="flex items-center gap-2.5 truncate">
            ${icon}
            <span class="truncate">${item.label}</span>
          </div>
          <span class="text-[10px] font-medium text-neutral-400 bg-neutral-100 px-2 py-0.5 rounded-full">Soon</span>
        </div>`;
    }

    const activeClass = isCurrent
      ? 'bg-neutral-950 text-white font-medium shadow-sm'
      : 'text-neutral-600 hover:text-neutral-950 hover:bg-neutral-100 font-medium';

    return `
      <a href="${href}" data-menu-label="${item.label.toLowerCase()}" class="menu-item flex items-center justify-between px-3 py-2 rounded-xl text-[13px] transition-all duration-150 ${activeClass}">
        <div class="flex items-center gap-2.5 truncate">
          ${icon}
          <span class="truncate">${item.label}</span>
        </div>
        ${isCurrent ? '<span class="w-1.5 h-1.5 rounded-full bg-white shrink-0"></span>' : ''}
      </a>`;
  };

  container.innerHTML = `
    <!-- Header Mobile -->
    <div class="lg:hidden sticky top-0 z-30 bg-white/85 backdrop-blur-md border-b border-neutral-200/80 px-4 py-3 flex items-center justify-between">
      <div class="flex items-center gap-2.5">
        <div class="w-7 h-7 rounded-lg bg-neutral-950 text-white flex items-center justify-center text-xs font-bold tracking-tighter">DK</div>
        <span class="font-semibold text-sm tracking-tight text-neutral-950">Dashboard Kerja</span>
      </div>
      <button id="menuToggleBtn" aria-label="Buka menu" class="p-2 rounded-xl border border-neutral-200 text-neutral-700 hover:bg-neutral-100 active:scale-95 transition">
        ${ICONS.menu}
      </button>
    </div>

    <!-- Overlay Mobile -->
    <div id="sidebarOverlay" class="fixed inset-0 bg-neutral-950/30 backdrop-blur-[2px] z-40 hidden lg:hidden transition-opacity"></div>

    <!-- Sidebar -->
    <aside id="sidebarDrawer" class="fixed inset-y-0 left-0 z-50 w-64 bg-white border-r border-neutral-200/80 flex flex-col transform -translate-x-full lg:translate-x-0 transition-transform duration-200 ease-out">
      
      <!-- Brand Header -->
      <div class="px-4 pt-5 pb-4 flex items-center justify-between">
        <a href="${prefix}index.html" class="flex items-center gap-2.5 group">
          <div class="w-8 h-8 rounded-xl bg-neutral-950 text-white flex items-center justify-center text-xs font-bold tracking-tighter group-hover:scale-105 transition-transform">
            DK
          </div>
          <div>
            <p class="text-[13px] font-semibold tracking-tight text-neutral-950 leading-tight">Dashboard Kerja</p>
            <p class="text-[11px] text-neutral-400 leading-tight mt-0.5">Workspace Kalkulator</p>
          </div>
        </a>
        <button id="menuCloseBtn" aria-label="Tutup menu" class="lg:hidden p-1.5 rounded-lg text-neutral-400 hover:text-neutral-950 hover:bg-neutral-100 transition">
          ${ICONS.close}
        </button>
      </div>

      <!-- Quick Search ala Mobbin -->
      <div class="px-4 pb-3">
        <div class="relative flex items-center">
          <span class="absolute left-3 pointer-events-none">${ICONS.search}</span>
          <input
            id="sidebarSearch"
            type="text"
            placeholder="Cari modul..."
            autocomplete="off"
            class="w-full pl-8 pr-3 py-1.5 text-xs text-neutral-900 placeholder:text-neutral-400 bg-neutral-100/80 border border-transparent rounded-xl focus:bg-white focus:border-neutral-300 focus:outline-none transition"
          />
        </div>
      </div>

      <!-- Navigation -->
      <nav class="flex-1 px-3 py-1 overflow-y-auto sidebar-scroll space-y-5">
        <div>
          <p class="px-3 mb-1.5 text-[10px] font-semibold uppercase tracking-wider text-neutral-400">Utama</p>
          <div class="space-y-0.5">
            ${mainItems.map(buildNavItem).join('')}
          </div>
        </div>

        <div>
          <div class="px-3 mb-1.5 flex items-center justify-between">
            <p class="text-[10px] font-semibold uppercase tracking-wider text-neutral-400">Kalkulator</p>
            <span class="text-[10px] font-medium text-neutral-400">${activeModulesCount}/${totalModulesCount}</span>
          </div>
          <div id="moduleNavList" class="space-y-0.5">
            ${moduleItems.map(buildNavItem).join('')}
          </div>
          <p id="searchEmptyState" class="hidden px-3 py-2 text-xs text-neutral-400">Modul tidak ditemukan.</p>
        </div>
      </nav>

      <!-- Footer Progress Card -->
      <div class="p-3 border-t border-neutral-100">
        <div class="p-3 rounded-xl bg-neutral-50 border border-neutral-200/70">
          <div class="flex items-center justify-between text-[11px] mb-1.5">
            <span class="font-medium text-neutral-700">Status Modul</span>
            <span class="text-neutral-500 font-medium">${activeModulesCount} dari ${totalModulesCount}</span>
          </div>
          <div class="w-full h-1.5 bg-neutral-200 rounded-full overflow-hidden">
            <div class="h-full bg-neutral-950 rounded-full transition-all duration-300" style="width: ${progressPercent}%"></div>
          </div>
          <p class="mt-2 text-[10px] text-neutral-400">v1.0 &middot; GitHub Pages</p>
        </div>
      </div>
    </aside>
  `;

  // Drawer Mobile Logic
  const drawer = document.getElementById('sidebarDrawer');
  const overlay = document.getElementById('sidebarOverlay');
  const toggleDrawer = (open) => {
    drawer.classList.toggle('-translate-x-full', !open);
    overlay.classList.toggle('hidden', !open);
  };

  document.getElementById('menuToggleBtn')?.addEventListener('click', () => toggleDrawer(true));
  document.getElementById('menuCloseBtn')?.addEventListener('click', () => toggleDrawer(false));
  overlay?.addEventListener('click', () => toggleDrawer(false));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') toggleDrawer(false);
  });

  // Live Filter Search Logic
  const searchInput = document.getElementById('sidebarSearch');
  const emptyState = document.getElementById('searchEmptyState');
  searchInput?.addEventListener('input', (e) => {
    const keyword = e.target.value.toLowerCase().trim();
    const items = document.querySelectorAll('#moduleNavList .menu-item');
    let visibleCount = 0;

    items.forEach((el) => {
      const match = el.dataset.menuLabel.includes(keyword);
      el.classList.toggle('hidden', !match);
      if (match) visibleCount++;
    });

    emptyState?.classList.toggle('hidden', visibleCount > 0);
  });
}

renderSidebar();
