(() => {
  'use strict';

  const STORAGE_KEY = 'brutal_keep_state_v1';

  const COLORS = [
    { id: 'white', name: 'Frost', hex: '#f8fbff' },
    { id: 'sand', name: 'Ice', hex: '#eff6ff' },
    { id: 'sky', name: 'Mist', hex: '#dbeafe' },
    { id: 'cyan', name: 'Glacier', hex: '#bfdbfe' },
    { id: 'mint', name: 'Breeze', hex: '#a5c8ff' },
    { id: 'yellow', name: 'Azure', hex: '#93c5fd' },
    { id: 'lime', name: 'Cornflower', hex: '#7bb4ff' },
    { id: 'lavender', name: 'Periwinkle', hex: '#60a5fa' },
    { id: 'peach', name: 'Cerulean', hex: '#3b82f6' },
    { id: 'pink', name: 'Cobalt', hex: '#2563eb' },
    { id: 'coral', name: 'Sapphire', hex: '#1d4ed8' },
    { id: 'violet', name: 'Midnight', hex: '#1e3a8a' },
  ];

  const DRAW_COLORS = ['#0a1f44', '#1e3a8a', '#1d4ed8', '#2563eb', '#3b82f6', '#60a5fa', '#93c5fd', '#bfdbfe'];

  // Sample SVG doodle encoded cleanly as data URI (monochromatic blue edition)
  function makeSampleDoodle() {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 200">
      <rect width="420" height="200" fill="#eff6ff"/>
      <path d="M0 40H420M0 80H420M0 120H420M0 160H420M40 0V200M80 0V200M120 0V200M160 0V200M200 0V200M240 0V200M280 0V200M320 0V200M360 0V200" stroke="#0a1f44" stroke-opacity="0.09" stroke-width="1"/>
      <rect x="28" y="34" width="120" height="106" rx="10" fill="#60a5fa" stroke="#0a1f44" stroke-width="4"/>
      <rect x="24" y="30" width="120" height="106" rx="10" fill="#bfdbfe" stroke="#0a1f44" stroke-width="4"/>
      <rect x="24" y="30" width="120" height="24" rx="8" fill="#1d4ed8" stroke="#0a1f44" stroke-width="4"/>
      <circle cx="52" cy="88" r="10" fill="#0a1f44"/>
      <circle cx="116" cy="88" r="10" fill="#0a1f44"/>
      <path d="M58 110 Q84 128 110 110" fill="none" stroke="#0a1f44" stroke-width="5" stroke-linecap="round"/>
      <path d="M172 86 L218 86 M206 72 L222 86 L206 100" fill="none" stroke="#1d4ed8" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
      <rect x="246" y="42" width="144" height="86" rx="12" fill="#2563eb" stroke="#0a1f44" stroke-width="4"/>
      <text x="318" y="80" font-family="system-ui,sans-serif" font-size="20" font-weight="900" text-anchor="middle" fill="#ffffff">SHIP</text>
      <text x="318" y="106" font-family="system-ui,sans-serif" font-size="20" font-weight="900" text-anchor="middle" fill="#dbeafe">BOLD!</text>
      <path d="M268 158 Q318 142 368 158" fill="none" stroke="#3b82f6" stroke-width="6" stroke-linecap="round"/>
    </svg>`;
    return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
  }

  function uid() {
    return 'n_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 7);
  }

  function createDefaultState() {
    const now = Date.now();
    const hour = 3600 * 1000;
    return {
      labels: ['Design', 'Work', 'Personal', 'Ideas'],
      viewMode: 'grid',
      theme: 'light',
      sidebarCollapsed: false,
      notes: [
        {
          id: uid(),
          title: 'Design loud. Ship bold.',
          body: 'Core rules for the new interface:\n• Thick 2.5px #111 borders\n• Hard zero-blur offset drop shadows\n• Electric cyan, canary yellow & hot pink accents\n• Tactile press physics on every button',
          type: 'text',
          items: [],
          color: 'yellow',
          pinned: true,
          archived: false,
          trashed: false,
          labels: ['Design', 'Ideas'],
          images: [],
          drawings: [],
          reminder: null,
          reminderNotified: false,
          createdAt: now - 4 * hour,
          updatedAt: now - 1 * hour,
        },
        {
          id: uid(),
          title: 'Sprint Launch Checklist',
          body: '',
          type: 'list',
          items: [
            { id: uid(), text: 'Finalize neo-brutalist color tokens', done: true },
            { id: uid(), text: 'Build interactive checklists & progress bar', done: true },
            { id: uid(), text: 'Add freehand drawing pad modal', done: false },
            { id: uid(), text: 'Test dark mode contrast & shadows', done: false },
            { id: uid(), text: 'Export JSON backup copy', done: false },
          ],
          color: 'cyan',
          pinned: true,
          archived: false,
          trashed: false,
          labels: ['Work'],
          images: [],
          drawings: [],
          reminder: now + 3 * hour,
          reminderNotified: false,
          createdAt: now - 10 * hour,
          updatedAt: now - 2 * hour,
        },
        {
          id: uid(),
          title: 'Landing Page Doodle',
          body: 'Quick layout sketch for the hero card window.',
          type: 'text',
          items: [],
          color: 'white',
          pinned: false,
          archived: false,
          trashed: false,
          labels: ['Design'],
          images: [],
          drawings: [makeSampleDoodle()],
          reminder: null,
          reminderNotified: false,
          createdAt: now - 18 * hour,
          updatedAt: now - 6 * hour,
        },
        {
          id: uid(),
          title: 'Weekend Groceries',
          body: '',
          type: 'list',
          items: [
            { id: uid(), text: 'Specialty coffee beans', done: false },
            { id: uid(), text: 'Sourdough loaf', done: false },
            { id: uid(), text: 'Avocados & cherry tomatoes', done: true },
            { id: uid(), text: 'Sparkling water', done: false },
          ],
          color: 'lime',
          pinned: false,
          archived: false,
          trashed: false,
          labels: ['Personal'],
          images: [],
          drawings: [],
          reminder: now + 26 * hour,
          reminderNotified: false,
          createdAt: now - 24 * hour,
          updatedAt: now - 5 * hour,
        },
        {
          id: uid(),
          title: 'Keyboard Shortcuts',
          body: '• / or Ctrl+K — Focus search\n• C — New note\n• G — Toggle Grid / List\n• D — Toggle Dark / Light\n• Esc — Close modals or clear selection',
          type: 'text',
          items: [],
          color: 'lavender',
          pinned: false,
          archived: false,
          trashed: false,
          labels: ['Ideas'],
          images: [],
          drawings: [],
          reminder: null,
          reminderNotified: false,
          createdAt: now - 36 * hour,
          updatedAt: now - 12 * hour,
        },
        {
          id: uid(),
          title: 'Q1 Reading List',
          body: '1. The Design of Everyday Things\n2. Grid Systems in Graphic Design\n3. Show Your Work\n4. Designing Data-Intensive Applications',
          type: 'text',
          items: [],
          color: 'peach',
          pinned: false,
          archived: true,
          trashed: false,
          labels: ['Personal'],
          images: [],
          drawings: [],
          reminder: null,
          reminderNotified: false,
          createdAt: now - 72 * hour,
          updatedAt: now - 48 * hour,
        },
      ],
    };
  }

  let state = loadState();
  let activeNav = 'notes'; // 'notes' | 'reminders' | 'archive' | 'trash' | 'label:<name>'
  let searchQuery = '';
  let filterOpen = false;
  let filters = { type: null, color: null, label: null };
  let selectedIds = new Set();
  let dragSourceId = null;

  // Draft for Composer
  let composerOpen = false;
  let composerDraft = createEmptyDraft();
  let imageTarget = 'composer'; // 'composer' | 'editor'
  let drawTarget = 'composer'; // 'composer' | 'editor'

  // Active Editor Modal note
  let editingNoteId = null;
  let editorHistory = [];
  let editorHistoryIdx = -1;

  // Confirm callback
  let confirmCallback = null;

  // Drawing canvas state
  let drawColor = '#0a1f44';
  let drawSize = 5;
  let drawEraser = false;
  let drawStrokes = [];
  let isDrawing = false;
  let currentStroke = null;

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return createDefaultState();
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed.notes)) return createDefaultState();
      parsed.labels = Array.isArray(parsed.labels) ? parsed.labels : [];
      parsed.viewMode = parsed.viewMode === 'list' ? 'list' : 'grid';
      parsed.theme = parsed.theme === 'dark' ? 'dark' : 'light';
      return parsed;
    } catch {
      return createDefaultState();
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      showToast('Storage almost full — try removing large images.');
    }
  }

  function createEmptyDraft() {
    return {
      title: '',
      body: '',
      type: 'text',
      items: [],
      color: 'white',
      pinned: false,
      labels: activeNav.startsWith('label:') ? [activeNav.slice(6)] : [],
      images: [],
      drawings: [],
      reminder: null,
      reminderRepeat: 'none',
    };
  }

  // ===== DOM SHORTCUTS =====
  const $ = (id) => document.getElementById(id);

  const els = {
    sidebar: $('sidebar'),
    mobileBackdrop: $('mobile-backdrop'),
    sidebarLabels: $('sidebar-labels'),
    searchInput: $('search-input'),
    searchClearBtn: $('search-clear-btn'),
    filterBar: $('filter-bar'),
    filterColors: $('filter-colors'),
    filterLabelsRow: $('filter-labels-row'),
    filterLabels: $('filter-labels'),
    trashBanner: $('trash-banner'),
    composerSection: $('composer-section'),
    composerCollapsed: $('composer-collapsed'),
    composerExpanded: $('composer-expanded'),
    composerTitle: $('composer-title'),
    composerBody: $('composer-body'),
    composerChecklist: $('composer-checklist'),
    composerImages: $('composer-images'),
    composerChips: $('composer-chips'),
    composerPinBtn: $('composer-pin-btn'),
    viewHeader: $('view-header'),
    viewTitle: $('view-title'),
    viewCountBadge: $('view-count-badge'),
    pinnedSection: $('pinned-section'),
    pinnedGrid: $('pinned-grid'),
    othersSection: $('others-section'),
    othersLabel: $('others-label'),
    othersGrid: $('others-grid'),
    emptyState: $('empty-state'),
    emptyTitle: $('empty-title'),
    emptyDesc: $('empty-desc'),
    bulkBar: $('bulk-bar'),
    bulkCount: $('bulk-count'),
    popoverMount: $('popover-mount'),
    toastContainer: $('toast-container'),
    // Modals
    editorModal: $('editor-modal'),
    editorWindow: $('editor-window'),
    editorChromeTitle: $('editor-chrome-title'),
    editorTitle: $('editor-title'),
    editorBody: $('editor-body'),
    editorChecklist: $('editor-checklist'),
    editorImages: $('editor-images'),
    editorChips: $('editor-chips'),
    editorPinBtn: $('editor-pin-btn'),
    editorTimestamps: $('editor-timestamps'),
    editorArchiveBtn: $('editor-archive-btn'),
    editorRestoreBtn: $('editor-restore-btn'),
    editorDeleteForeverBtn: $('editor-delete-forever-btn'),
    editorToolbarIcons: $('editor-toolbar-icons'),
    labelsModal: $('labels-modal'),
    newLabelInput: $('new-label-input'),
    labelManageList: $('label-manage-list'),
    drawModal: $('draw-modal'),
    drawCanvas: $('draw-canvas'),
    drawCanvasWrap: $('draw-canvas-wrap'),
    drawColors: $('draw-colors'),
    drawSize: $('draw-size'),
    drawEraserBtn: $('draw-eraser-btn'),
    confirmModal: $('confirm-modal'),
    confirmTitle: $('confirm-title'),
    confirmMessage: $('confirm-message'),
    confirmOkBtn: $('confirm-ok-btn'),
    imageFileInput: $('image-file-input'),
    importJsonInput: $('import-json-input'),
  };

  // ===== THEME & VIEW =====
  function applyTheme() {
    document.documentElement.classList.toggle('dark', state.theme === 'dark');
    const icon = $('theme-toggle-icon');
    if (state.theme === 'dark') {
      icon.innerHTML = '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>';
    } else {
      icon.innerHTML = '<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z"/>';
    }
  }

  function applyViewMode() {
    const isList = state.viewMode === 'list';
    els.pinnedGrid.classList.toggle('list-view', isList);
    els.othersGrid.classList.toggle('list-view', isList);
    const icon = $('view-toggle-icon');
    if (isList) {
      icon.innerHTML = '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>';
      $('view-toggle-btn').title = 'Switch to grid view (G)';
    } else {
      icon.innerHTML = '<rect x="3" y="4" width="18" height="6" rx="1"/><rect x="3" y="14" width="18" height="6" rx="1"/>';
      $('view-toggle-btn').title = 'Switch to list view (G)';
    }
  }

  // ===== UTILITIES =====
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  const REPEAT_OPTIONS = [
    { id: 'none', label: 'Does not repeat', short: '' },
    { id: 'daily', label: 'Daily', short: 'Daily' },
    { id: 'weekdays', label: 'Weekdays (Mon–Fri)', short: 'Weekdays' },
    { id: 'weekly', label: 'Weekly', short: 'Weekly' },
    { id: 'monthly', label: 'Monthly', short: 'Monthly' },
    { id: 'yearly', label: 'Yearly', short: 'Yearly' },
  ];

  function getRepeatLabel(repeat) {
    const found = REPEAT_OPTIONS.find((r) => r.id === repeat);
    return found ? found.short : '';
  }

  function getNextReminderTime(ts, repeat) {
    if (!ts || !repeat || repeat === 'none') return null;
    const d = new Date(ts);
    const now = Date.now();
    let safety = 0;
    while (d.getTime() <= now && safety < 500) {
      safety++;
      if (repeat === 'daily') {
        d.setDate(d.getDate() + 1);
      } else if (repeat === 'weekdays') {
        d.setDate(d.getDate() + 1);
        while (d.getDay() === 0 || d.getDay() === 6) d.setDate(d.getDate() + 1);
      } else if (repeat === 'weekly') {
        d.setDate(d.getDate() + 7);
      } else if (repeat === 'monthly') {
        const origDay = new Date(ts).getDate();
        d.setDate(1);
        d.setMonth(d.getMonth() + 1);
        const lastDay = new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate();
        d.setDate(Math.min(origDay, lastDay));
      } else if (repeat === 'yearly') {
        d.setFullYear(d.getFullYear() + 1);
      } else {
        return null;
      }
    }
    return d.getTime();
  }

  function formatReminder(ts, repeat) {
    if (!ts) return '';
    const d = new Date(ts);
    const now = new Date();
    const isToday = d.toDateString() === now.toDateString();
    const tmr = new Date(now);
    tmr.setDate(now.getDate() + 1);
    const isTomorrow = d.toDateString() === tmr.toDateString();
    const time = d.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
    let base = isToday
      ? `Today, ${time}`
      : (isTomorrow ? `Tomorrow, ${time}` : d.toLocaleDateString([], { month: 'short', day: 'numeric' }) + `, ${time}`);
    const rLbl = getRepeatLabel(repeat);
    if (rLbl) base += ` · ${rLbl}`;
    return base;
  }

  function formatShortTime(ts) {
    return new Date(ts).toLocaleString([], {
      month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit',
    });
  }

  function autoGrow(textarea) {
    textarea.style.height = 'auto';
    textarea.style.height = Math.min(Math.max(textarea.scrollHeight, 52), 340) + 'px';
  }

  function getNoteById(id) {
    return state.notes.find((n) => n.id === id) || null;
  }

  // ===== TOASTS =====
  function showToast(msg, actionLabel, onAction, duration = 4200) {
    const el = document.createElement('div');
    el.className = 'toast';
    const text = document.createElement('span');
    text.textContent = msg;
    el.appendChild(text);

    if (actionLabel && typeof onAction === 'function') {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'brutal-btn brutal-btn-primary';
      btn.style.cssText = 'padding:4px 10px;font-size:11px;box-shadow:none;';
      btn.textContent = actionLabel;
      btn.addEventListener('click', () => {
        onAction();
        el.remove();
      });
      el.appendChild(btn);
    }

    els.toastContainer.appendChild(el);
    setTimeout(() => {
      if (el.isConnected) el.remove();
    }, duration);
  }

  const ICON_ALARM = '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" style="flex-shrink:0;" aria-hidden="true"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 1.5"/><path d="M5 3 2 6"/><path d="m22 6-3-3"/></svg>';
  const ICON_REPEAT = '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" style="flex-shrink:0;" aria-hidden="true"><path d="m17 2 4 4-4 4"/><path d="M3 11v-1a4 4 0 0 1 4-4h14"/><path d="m7 22-4-4 4-4"/><path d="M21 13v1a4 4 0 0 1-4 4H3"/></svg>';

  function showReminderToast(note) {
    const isRecurring = note.reminderRepeat && note.reminderRepeat !== 'none';
    const isList = note.type === 'list' && Array.isArray(note.items) && note.items.length > 0;
    const rLbl = getRepeatLabel(note.reminderRepeat);
    const el = document.createElement('div');
    el.className = 'toast reminder-toast';
    el.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
        <span style="display:inline-flex;align-items:center;gap:5px;font-family:var(--font-mono);font-size:10px;letter-spacing:0.06em;">${isRecurring ? `${ICON_REPEAT} ${escapeHtml(rLbl.toUpperCase())} REMINDER` : `${ICON_ALARM} REMINDER DUE`}</span>
        <button class="icon-btn" type="button" style="width:22px;height:22px;color:#111;" aria-label="Dismiss">✕</button>
      </div>
      <div style="font-size:14px;font-weight:800;">${escapeHtml(note.title || 'Untitled note')}</div>
      <div style="display:flex;gap:6px;flex-wrap:wrap;">
        <button class="brutal-btn" data-act="snooze10" style="padding:4px 8px;font-size:11px;">+10 min</button>
        <button class="brutal-btn" data-act="snooze60" style="padding:4px 8px;font-size:11px;">+1 hr</button>
        <button class="brutal-btn brutal-btn-lime" data-act="done" style="padding:4px 8px;font-size:11px;">${isRecurring ? 'Next' : 'Done'}</button>
        ${isRecurring && isList ? '<button class="brutal-btn brutal-btn-primary" data-act="done-reset" style="padding:4px 8px;font-size:11px;">Next &amp; Reset</button>' : ''}
      </div>
    `;
    el.querySelector('[aria-label="Dismiss"]').addEventListener('click', () => el.remove());
    el.querySelector('[data-act="snooze10"]').addEventListener('click', () => {
      note.reminder = Date.now() + 10 * 60 * 1000;
      note.reminderNotified = false;
      saveState(); renderAll(); el.remove();
      showToast('Snoozed for 10 minutes');
    });
    el.querySelector('[data-act="snooze60"]').addEventListener('click', () => {
      note.reminder = Date.now() + 60 * 60 * 1000;
      note.reminderNotified = false;
      saveState(); renderAll(); el.remove();
      showToast('Snoozed for 1 hour');
    });
    el.querySelector('[data-act="done"]').addEventListener('click', () => {
      if (isRecurring) {
        note.reminder = getNextReminderTime(note.reminder, note.reminderRepeat);
        note.reminderNotified = false;
        saveState(); renderAll(); el.remove();
        showToast(`Next reminder: ${formatReminder(note.reminder, note.reminderRepeat)}`);
      } else {
        note.reminder = null;
        note.reminderRepeat = 'none';
        note.reminderNotified = false;
        saveState(); renderAll(); el.remove();
        showToast('Reminder cleared');
      }
    });
    const resetBtn = el.querySelector('[data-act="done-reset"]');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        note.items.forEach((it) => { it.done = false; });
        note.reminder = getNextReminderTime(note.reminder, note.reminderRepeat);
        note.reminderNotified = false;
        note.updatedAt = Date.now();
        saveState(); renderAll(); el.remove();
        showToast(`Checklist reset · Next: ${formatReminder(note.reminder, note.reminderRepeat)}`);
      });
    }
    els.toastContainer.appendChild(el);
  }

  // ===== POPOVER SYSTEM =====
  function closePopovers() {
    els.popoverMount.innerHTML = '';
  }

  function openPopover(anchorEl, contentEl) {
    closePopovers();
    const pop = document.createElement('div');
    pop.className = 'popover';
    pop.appendChild(contentEl);
    els.popoverMount.appendChild(pop);

    const rect = anchorEl.getBoundingClientRect();
    const popRect = pop.getBoundingClientRect();
    let left = rect.left;
    let top = rect.bottom + 6;
    if (left + popRect.width > window.innerWidth - 12) {
      left = Math.max(12, window.innerWidth - popRect.width - 12);
    }
    if (top + popRect.height > window.innerHeight - 12) {
      top = Math.max(12, rect.top - popRect.height - 6);
    }
    pop.style.left = left + 'px';
    pop.style.top = top + 'px';
  }

  function openColorPopover(anchorEl, currentColor, onSelect) {
    const wrap = document.createElement('div');
    wrap.innerHTML = '<p class="popover-title">Note color</p>';
    const grid = document.createElement('div');
    grid.className = 'color-palette';
    COLORS.forEach((c) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'color-swatch' + (currentColor === c.id ? ' active' : '');
      btn.style.background = c.hex;
      btn.title = c.name;
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        onSelect(c.id);
        closePopovers();
      });
      grid.appendChild(btn);
    });
    wrap.appendChild(grid);
    openPopover(anchorEl, wrap);
  }

  function openLabelPopover(anchorEl, selectedLabels, onToggle) {
    const wrap = document.createElement('div');
    wrap.innerHTML = '<p class="popover-title">Assign labels</p>';
    const input = document.createElement('input');
    input.type = 'text';
    input.className = 'brutal-input';
    input.placeholder = 'Search or create label...';
    wrap.appendChild(input);

    const list = document.createElement('div');
    list.className = 'label-popover-list';
    wrap.appendChild(list);

    function renderList() {
      const q = input.value.trim();
      const ql = q.toLowerCase();
      list.innerHTML = '';
      const filtered = state.labels.filter((l) => !ql || l.toLowerCase().includes(ql));
      filtered.forEach((lbl) => {
        const row = document.createElement('label');
        row.className = 'label-popover-row';
        const cb = document.createElement('input');
        cb.type = 'checkbox';
        cb.className = 'checklist-checkbox';
        cb.checked = selectedLabels.includes(lbl);
        cb.addEventListener('change', (e) => {
          e.stopPropagation();
          onToggle(lbl);
        });
        const span = document.createElement('span');
        span.textContent = lbl;
        row.appendChild(cb);
        row.appendChild(span);
        list.appendChild(row);
      });

      if (q && !state.labels.some((l) => l.toLowerCase() === ql)) {
        const createBtn = document.createElement('button');
        createBtn.type = 'button';
        createBtn.className = 'brutal-btn brutal-btn-lime';
        createBtn.style.cssText = 'width:100%;margin-top:6px;padding:6px 10px;font-size:12px;';
        createBtn.textContent = `+ Create "${q}"`;
        createBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          state.labels.push(q);
          saveState();
          onToggle(q);
          input.value = '';
          renderSidebar();
          renderList();
        });
        list.appendChild(createBtn);
      }
    }

    input.addEventListener('input', renderList);
    input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        const q = input.value.trim();
        if (q && !state.labels.some((l) => l.toLowerCase() === q.toLowerCase())) {
          state.labels.push(q);
          saveState();
          onToggle(q);
          input.value = '';
          renderSidebar();
          renderList();
        }
      }
    });
    renderList();
    openPopover(anchorEl, wrap);
    setTimeout(() => input.focus(), 20);
  }

  function openReminderPopover(anchorEl, currentTs, currentRepeat, onSet) {
    if (typeof currentRepeat === 'function') {
      onSet = currentRepeat;
      currentRepeat = 'none';
    }
    const wrap = document.createElement('div');
    wrap.style.minWidth = '248px';
    wrap.innerHTML = '<p class="popover-title">Remind me</p>';

    const now = new Date();
    const laterToday = new Date(now);
    laterToday.setHours(now.getHours() + 3, 0, 0, 0);
    if (laterToday <= now) laterToday.setTime(now.getTime() + 60 * 60 * 1000);

    const tomorrow = new Date(now);
    tomorrow.setDate(now.getDate() + 1);
    tomorrow.setHours(9, 0, 0, 0);

    const nextWeek = new Date(now);
    nextWeek.setDate(now.getDate() + 7);
    nextWeek.setHours(9, 0, 0, 0);

    const repeatLabel = document.createElement('p');
    repeatLabel.className = 'popover-title';
    repeatLabel.style.marginTop = '8px';
    repeatLabel.textContent = 'Repeat';

    const repeatSelect = document.createElement('select');
    repeatSelect.className = 'brutal-input';
    repeatSelect.setAttribute('aria-label', 'Repeat frequency');
    REPEAT_OPTIONS.forEach((opt) => {
      const o = document.createElement('option');
      o.value = opt.id;
      o.textContent = opt.label;
      if ((currentRepeat || 'none') === opt.id) o.selected = true;
      repeatSelect.appendChild(o);
    });

    const presets = [
      { label: 'Later today', ts: laterToday.getTime() },
      { label: 'Tomorrow, 9:00 AM', ts: tomorrow.getTime() },
      { label: 'Next week, 9:00 AM', ts: nextWeek.getTime() },
    ];

    presets.forEach((p) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'popover-menu-item';
      btn.textContent = p.label;
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        onSet(p.ts, repeatSelect.value);
        closePopovers();
      });
      wrap.appendChild(btn);
    });

    const divider = document.createElement('div');
    divider.className = 'sidebar-divider';
    wrap.appendChild(divider);

    const customLabel = document.createElement('p');
    customLabel.className = 'popover-title';
    customLabel.textContent = 'Pick date & time';
    wrap.appendChild(customLabel);

    const dtInput = document.createElement('input');
    dtInput.type = 'datetime-local';
    dtInput.className = 'brutal-input';
    const baseDate = currentTs ? new Date(currentTs) : tomorrow;
    const localIso = new Date(baseDate.getTime() - baseDate.getTimezoneOffset() * 60000).toISOString().slice(0, 16);
    dtInput.value = localIso;
    wrap.appendChild(dtInput);

    wrap.appendChild(repeatLabel);
    wrap.appendChild(repeatSelect);

    const row = document.createElement('div');
    row.style.cssText = 'display:flex;gap:6px;margin-top:8px;justify-content:space-between;';
    if (currentTs) {
      const clearBtn = document.createElement('button');
      clearBtn.type = 'button';
      clearBtn.className = 'brutal-btn brutal-btn-pink';
      clearBtn.style.cssText = 'padding:5px 10px;font-size:11px;';
      clearBtn.textContent = 'Remove';
      clearBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        onSet(null, 'none');
        closePopovers();
      });
      row.appendChild(clearBtn);
    }
    const saveBtn = document.createElement('button');
    saveBtn.type = 'button';
    saveBtn.className = 'brutal-btn brutal-btn-cyan';
    saveBtn.style.cssText = 'padding:5px 10px;font-size:11px;margin-left:auto;';
    saveBtn.textContent = 'Save Reminder';
    saveBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      if (dtInput.value) {
        onSet(new Date(dtInput.value).getTime(), repeatSelect.value);
        closePopovers();
      }
    });
    row.appendChild(saveBtn);
    wrap.appendChild(row);
    openPopover(anchorEl, wrap);
  }

  function openMoreMenuPopover(anchorEl, note, onAfterAction) {
    const wrap = document.createElement('div');
    const items = [
      {
        label: 'Make a copy',
        act: () => {
          const copy = JSON.parse(JSON.stringify(note));
          copy.id = uid();
          copy.pinned = false;
          copy.title = copy.title ? `${copy.title} (Copy)` : '';
          copy.createdAt = Date.now();
          copy.updatedAt = Date.now();
          state.notes.unshift(copy);
          saveState();
          renderAll();
          showToast('Note duplicated');
        },
      },
      {
        label: note.type === 'list' ? 'Hide checkboxes' : 'Show checkboxes',
        act: () => {
          toggleNoteType(note);
          note.updatedAt = Date.now();
          saveState();
          renderAll();
          if (onAfterAction) onAfterAction();
        },
      },
      {
        label: 'Export as Markdown',
        act: () => {
          const lines = [];
          if (note.title) lines.push(`# ${note.title}`, '');
          if (note.type === 'list') {
            note.items.forEach((it) => lines.push(`- [${it.done ? 'x' : ' '}] ${it.text}`));
          } else if (note.body) {
            lines.push(note.body);
          }
          if (note.labels.length) lines.push('', `Labels: ${note.labels.join(', ')}`);
          const blob = new Blob([lines.join('\n')], { type: 'text/markdown' });
          const a = document.createElement('a');
          a.href = URL.createObjectURL(blob);
          a.download = `${(note.title || 'note').toLowerCase().replace(/[^a-z0-9]+/g, '-')}.md`;
          a.click();
          URL.revokeObjectURL(a.href);
          showToast('Exported Markdown file');
        },
      },
      {
        label: 'Delete note',
        danger: true,
        act: () => {
          trashNote(note.id);
          if (editingNoteId === note.id) closeEditorModal();
        },
      },
    ];

    items.forEach((it) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'popover-menu-item' + (it.danger ? ' danger' : '');
      btn.textContent = it.label;
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        closePopovers();
        it.act();
      });
      wrap.appendChild(btn);
    });
    openPopover(anchorEl, wrap);
  }

  function toggleNoteType(obj) {
    if (obj.type === 'text') {
      const lines = (obj.body || '').split('\n').map((l) => l.trim()).filter(Boolean);
      obj.items = lines.length
        ? lines.map((l) => ({ id: uid(), text: l.replace(/^[-*•]\s*/, ''), done: false }))
        : [{ id: uid(), text: '', done: false }];
      obj.body = '';
      obj.type = 'list';
    } else {
      obj.body = (obj.items || []).map((it) => (it.done ? `[x] ${it.text}` : it.text)).join('\n');
      obj.items = [];
      obj.type = 'text';
    }
  }

  // ===== NOTE ACTIONS =====
  function trashNote(id) {
    const note = getNoteById(id);
    if (!note) return;
    const prevPinned = note.pinned;
    const prevArchived = note.archived;
    note.trashed = true;
    note.pinned = false;
    note.archived = false;
    selectedIds.delete(id);
    saveState();
    renderAll();
    showToast('Note moved to Trash', 'Undo', () => {
      note.trashed = false;
      note.pinned = prevPinned;
      note.archived = prevArchived;
      saveState();
      renderAll();
    });
  }

  function restoreNote(id) {
    const note = getNoteById(id);
    if (!note) return;
    note.trashed = false;
    saveState();
    renderAll();
    showToast('Note restored');
  }

  function deleteNoteForever(id) {
    state.notes = state.notes.filter((n) => n.id !== id);
    selectedIds.delete(id);
    saveState();
    renderAll();
    showToast('Note permanently deleted');
  }

  function toggleArchive(id) {
    const note = getNoteById(id);
    if (!note) return;
    const wasArchived = note.archived;
    note.archived = !wasArchived;
    if (note.archived) note.pinned = false;
    selectedIds.delete(id);
    saveState();
    renderAll();
    showToast(note.archived ? 'Note archived' : 'Note unarchived', 'Undo', () => {
      note.archived = wasArchived;
      saveState();
      renderAll();
    });
  }

  function openConfirm(title, message, okLabel, onConfirm) {
    els.confirmTitle.textContent = title;
    els.confirmMessage.textContent = message;
    els.confirmOkBtn.textContent = okLabel;
    confirmCallback = onConfirm;
    els.confirmModal.classList.remove('hidden');
  }

  function closeConfirm() {
    els.confirmModal.classList.add('hidden');
    confirmCallback = null;
  }

  // ===== FILTERING =====
  function getFilteredNotes() {
    const q = searchQuery.trim().toLowerCase();
    return state.notes.filter((n) => {
      if (activeNav === 'trash') {
        if (!n.trashed) return false;
      } else if (activeNav === 'archive') {
        if (n.trashed || !n.archived) return false;
      } else if (activeNav === 'reminders') {
        if (n.trashed || !n.reminder) return false;
      } else if (activeNav.startsWith('label:')) {
        const lbl = activeNav.slice(6);
        if (n.trashed || !n.labels.includes(lbl)) return false;
      } else {
        if (n.trashed || n.archived) return false;
      }

      if (filters.type === 'lists' && n.type !== 'list') return false;
      if (filters.type === 'images' && !(n.images && n.images.length)) return false;
      if (filters.type === 'drawings' && !(n.drawings && n.drawings.length)) return false;
      if (filters.type === 'reminders' && !n.reminder) return false;
      if (filters.color && n.color !== filters.color) return false;
      if (filters.label && !n.labels.includes(filters.label)) return false;

      if (q) {
        const hay = [
          n.title || '',
          n.body || '',
          ...(n.labels || []),
          ...(n.items || []).map((it) => it.text),
        ].join(' ').toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }

  // ===== RENDERING =====
  function renderAll() {
    renderSidebar();
    renderFilterBar();
    renderBulkBar();
    renderNotes();
  }

  function renderSidebar() {
    const activeNotes = state.notes.filter((n) => !n.trashed && !n.archived);
    const reminderNotes = state.notes.filter((n) => !n.trashed && n.reminder);
    const archivedNotes = state.notes.filter((n) => !n.trashed && n.archived);
    const trashedNotes = state.notes.filter((n) => n.trashed);

    $('count-notes').textContent = activeNotes.length;
    $('count-reminders').textContent = reminderNotes.length;
    $('count-archive').textContent = archivedNotes.length;
    $('count-trash').textContent = trashedNotes.length;

    // Stats card
    $('stat-total').textContent = state.notes.filter((n) => !n.trashed).length;
    let totalTasks = 0, doneTasks = 0;
    state.notes.filter((n) => !n.trashed).forEach((n) => {
      (n.items || []).forEach((it) => {
        totalTasks++;
        if (it.done) doneTasks++;
      });
    });
    $('stat-tasks').textContent = `${doneTasks}/${totalTasks}`;

    // Nav active states
    document.querySelectorAll('.sidebar .nav-item[data-nav]').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.nav === activeNav);
    });

    // Dynamic Labels
    els.sidebarLabels.innerHTML = '';
    state.labels.forEach((lbl) => {
      const cnt = state.notes.filter((n) => !n.trashed && n.labels.includes(lbl)).length;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'nav-item' + (activeNav === `label:${lbl}` ? ' active' : '');
      btn.dataset.nav = `label:${lbl}`;
      btn.innerHTML = `
        <span class="nav-icon"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7"/></svg></span>
        <span class="nav-label">${escapeHtml(lbl)}</span>
        <span class="nav-count">${cnt}</span>
      `;
      btn.addEventListener('click', () => switchNav(`label:${lbl}`));
      els.sidebarLabels.appendChild(btn);
    });
  }

  function renderFilterBar() {
    const hasActiveFilter = Boolean(filters.type || filters.color || filters.label);
    els.filterBar.classList.toggle('hidden', !(filterOpen || hasActiveFilter || searchQuery.trim()));

    document.querySelectorAll('[data-filter-type]').forEach((btn) => {
      btn.classList.toggle('active', filters.type === btn.dataset.filterType);
    });

    els.filterColors.innerHTML = '';
    COLORS.forEach((c) => {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.className = 'color-filter-dot' + (filters.color === c.id ? ' active' : '');
      dot.style.background = c.hex;
      dot.title = c.name;
      dot.addEventListener('click', () => {
        filters.color = filters.color === c.id ? null : c.id;
        renderAll();
      });
      els.filterColors.appendChild(dot);
    });

    if (state.labels.length) {
      els.filterLabelsRow.classList.remove('hidden');
      els.filterLabels.innerHTML = '';
      state.labels.forEach((lbl) => {
        const chip = document.createElement('button');
        chip.type = 'button';
        chip.className = 'filter-chip' + (filters.label === lbl ? ' active' : '');
        chip.textContent = lbl;
        chip.addEventListener('click', () => {
          filters.label = filters.label === lbl ? null : lbl;
          renderAll();
        });
        els.filterLabels.appendChild(chip);
      });
    } else {
      els.filterLabelsRow.classList.add('hidden');
    }
  }

  function renderBulkBar() {
    const count = selectedIds.size;
    els.bulkBar.classList.toggle('hidden', count === 0);
    els.bulkCount.textContent = `${count} selected`;
    document.body.classList.toggle('has-selection', count > 0);
  }

  function renderNotes() {
    const filtered = getFilteredNotes();

    // Composer visibility
    const showComposer = activeNav === 'notes' || activeNav === 'reminders' || activeNav.startsWith('label:');
    els.composerSection.classList.toggle('hidden', !showComposer || activeNav === 'trash');
    document.body.classList.toggle('hide-mobile-create', !showComposer || activeNav === 'trash');
    els.trashBanner.classList.toggle('hidden', activeNav !== 'trash');

    // View header
    if (activeNav === 'notes' && !searchQuery.trim() && !filters.type && !filters.color && !filters.label) {
      els.viewHeader.classList.add('hidden');
    } else {
      els.viewHeader.classList.remove('hidden');
      const titleMap = {
        notes: 'Search Results',
        reminders: 'Reminders',
        archive: 'Archive',
        trash: 'Trash',
      };
      els.viewTitle.textContent = activeNav.startsWith('label:') ? `# ${activeNav.slice(6)}` : (titleMap[activeNav] || 'Notes');
      els.viewCountBadge.textContent = `${filtered.length} ${filtered.length === 1 ? 'note' : 'notes'}`;
    }

    const pinned = activeNav === 'notes' ? filtered.filter((n) => n.pinned) : [];
    const others = activeNav === 'notes' ? filtered.filter((n) => !n.pinned) : filtered;

    els.pinnedGrid.innerHTML = '';
    els.othersGrid.innerHTML = '';

    pinned.forEach((n, idx) => {
      const card = createNoteCard(n);
      card.style.setProperty('--i', Math.min(idx, 10));
      els.pinnedGrid.appendChild(card);
    });
    others.forEach((n, idx) => {
      const card = createNoteCard(n);
      card.style.setProperty('--i', Math.min(pinned.length + idx, 14));
      els.othersGrid.appendChild(card);
    });

    els.pinnedSection.classList.toggle('hidden', pinned.length === 0);
    els.othersLabel.classList.toggle('hidden', pinned.length === 0 || others.length === 0);
    els.othersSection.classList.toggle('hidden', others.length === 0);

    // Empty state
    if (filtered.length === 0) {
      els.emptyState.classList.remove('hidden');
      if (searchQuery.trim() || filters.type || filters.color || filters.label) {
        els.emptyTitle.textContent = 'No matching notes';
        els.emptyDesc.textContent = 'Try adjusting your search query or clearing filters.';
      } else if (activeNav === 'reminders') {
        els.emptyTitle.textContent = 'No upcoming reminders';
        els.emptyDesc.textContent = 'Click the bell icon on any note to schedule a reminder.';
      } else if (activeNav === 'archive') {
        els.emptyTitle.textContent = 'Archive is empty';
        els.emptyDesc.textContent = 'Archived notes stay tucked away here for safekeeping.';
      } else if (activeNav === 'trash') {
        els.emptyTitle.textContent = 'Trash is clean';
        els.emptyDesc.textContent = 'Deleted notes appear here before permanent removal.';
      } else {
        els.emptyTitle.textContent = 'No notes here yet';
        els.emptyDesc.textContent = 'Capture a thought, checklist, reminder, or doodle above.';
      }
    } else {
      els.emptyState.classList.add('hidden');
    }
  }

  function createNoteCard(note) {
    const card = document.createElement('article');
    card.className = `note-card note-color-${note.color || 'white'}`;
    if (note.pinned) card.classList.add('pinned');
    if (selectedIds.has(note.id)) card.classList.add('selected');
    card.dataset.id = note.id;
    card.draggable = !note.trashed;

    // Drag & Drop Reorder
    card.addEventListener('dragstart', (e) => {
      dragSourceId = note.id;
      card.classList.add('dragging');
      e.dataTransfer.effectAllowed = 'move';
    });
    card.addEventListener('dragend', () => {
      dragSourceId = null;
      card.classList.remove('dragging');
      document.querySelectorAll('.note-card.drag-over').forEach((c) => c.classList.remove('drag-over'));
    });
    card.addEventListener('dragover', (e) => {
      if (!dragSourceId || dragSourceId === note.id) return;
      e.preventDefault();
      card.classList.add('drag-over');
    });
    card.addEventListener('dragleave', () => card.classList.remove('drag-over'));
    card.addEventListener('drop', (e) => {
      e.preventDefault();
      card.classList.remove('drag-over');
      if (!dragSourceId || dragSourceId === note.id) return;
      const fromIdx = state.notes.findIndex((n) => n.id === dragSourceId);
      const toIdx = state.notes.findIndex((n) => n.id === note.id);
      if (fromIdx === -1 || toIdx === -1) return;
      const [moved] = state.notes.splice(fromIdx, 1);
      state.notes.splice(toIdx, 0, moved);
      saveState();
      renderNotes();
    });

    // Multi-select badge
    const selectBtn = document.createElement('button');
    selectBtn.type = 'button';
    selectBtn.className = 'note-select-badge';
    selectBtn.title = 'Select note';
    selectBtn.setAttribute('aria-label', 'Select note');
    selectBtn.innerHTML = selectedIds.has(note.id)
      ? '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.4"><polyline points="20 6 9 17 4 12"/></svg>'
      : '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><polyline points="20 6 9 17 4 12"/></svg>';
    selectBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      if (selectedIds.has(note.id)) selectedIds.delete(note.id);
      else selectedIds.add(note.id);
      renderBulkBar();
      renderNotes();
    });
    card.appendChild(selectBtn);

    // Media preview (first drawing or image)
    const media = [...(note.images || []), ...(note.drawings || [])];
    if (media.length > 0) {
      const img = document.createElement('img');
      img.className = 'note-card-media';
      img.src = media[0];
      img.alt = note.title || 'Attached media';
      card.appendChild(img);
    } else if (note.pinned) {
      const chrome = document.createElement('div');
      chrome.className = 'note-card-chrome';
      chrome.innerHTML = `<span>PINNED_NOTE</span><span class="window-dots"><span class="window-dot" style="width:8px;height:8px;"></span><span class="window-dot dot-close" style="width:8px;height:8px;"></span></span>`;
      card.appendChild(chrome);
    }

    // Pin button
    if (!note.trashed) {
      const pinBtn = document.createElement('button');
      pinBtn.type = 'button';
      pinBtn.className = 'note-card-pin';
      pinBtn.title = note.pinned ? 'Unpin note' : 'Pin note';
      if (note.pinned && media.length === 0) pinBtn.style.top = '30px';
      pinBtn.innerHTML = '<svg width="15" height="15" viewBox="0 0 24 24" fill="' + (note.pinned ? 'currentColor' : 'none') + '" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"><path d="M12 17v5"/><path d="M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z"/></svg>';
      pinBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        note.pinned = !note.pinned;
        if (note.pinned) note.archived = false;
        saveState();
        renderAll();
      });
      card.appendChild(pinBtn);
    }

    // Inner body
    const inner = document.createElement('div');
    inner.className = 'note-card-inner';

    if (note.title) {
      const h = document.createElement('h3');
      h.className = 'note-card-title';
      h.textContent = note.title;
      inner.appendChild(h);
    }

    if (note.type === 'list' && Array.isArray(note.items)) {
      const total = note.items.length;
      const done = note.items.filter((i) => i.done).length;
      if (total > 0) {
        const prog = document.createElement('div');
        prog.className = 'checklist-progress';
        prog.title = `${done} of ${total} completed`;
        const bar = document.createElement('div');
        bar.className = 'checklist-progress-bar';
        bar.style.width = `${Math.round((done / total) * 100)}%`;
        prog.appendChild(bar);
        inner.appendChild(prog);
      }

      const listWrap = document.createElement('div');
      listWrap.className = 'note-card-checklist';
      const sorted = [...note.items.filter((i) => !i.done), ...note.items.filter((i) => i.done)];
      const visible = sorted.slice(0, 6);
      visible.forEach((item) => {
        const row = document.createElement('div');
        row.className = 'note-card-item';
        const cb = document.createElement('input');
        cb.type = 'checkbox';
        cb.className = 'checklist-checkbox';
        cb.checked = item.done;
        cb.addEventListener('click', (e) => e.stopPropagation());
        cb.addEventListener('change', () => {
          item.done = cb.checked;
          note.updatedAt = Date.now();
          saveState();
          renderAll();
        });
        const span = document.createElement('span');
        span.className = 'note-item-text' + (item.done ? ' checked' : '');
        span.textContent = item.text || 'Empty item';
        row.appendChild(cb);
        row.appendChild(span);
        listWrap.appendChild(row);
      });
      if (sorted.length > 6) {
        const more = document.createElement('div');
        more.className = 'note-more-items';
        more.textContent = `+ ${sorted.length - 6} more items`;
        listWrap.appendChild(more);
      }
      inner.appendChild(listWrap);
    } else if (note.body) {
      const p = document.createElement('p');
      p.className = 'note-card-body';
      p.textContent = note.body;
      inner.appendChild(p);
    }

    // Extra media count badge
    if (media.length > 1) {
      const mBadge = document.createElement('div');
      mBadge.className = 'note-more-items';
      mBadge.textContent = `📎 +${media.length - 1} more attachment${media.length > 2 ? 's' : ''}`;
      inner.appendChild(mBadge);
    }

    // Chips: Reminder + Labels
    if (note.reminder || (note.labels && note.labels.length)) {
      const chips = document.createElement('div');
      chips.className = 'note-chips';

      if (note.reminder) {
        const overdue = note.reminder < Date.now();
        const isRec = note.reminderRepeat && note.reminderRepeat !== 'none';
        const rChip = document.createElement('span');
        rChip.className = 'note-meta-chip ' + (overdue ? 'reminder-overdue' : 'reminder-soon');
        rChip.innerHTML = `${isRec ? ICON_REPEAT : ICON_ALARM}<span>${escapeHtml(formatReminder(note.reminder, note.reminderRepeat))}</span>`;
        if (!note.trashed) {
          const rm = document.createElement('button');
          rm.type = 'button';
          rm.className = 'chip-remove';
          rm.title = 'Remove reminder';
          rm.textContent = '×';
          rm.addEventListener('click', (e) => {
            e.stopPropagation();
            note.reminder = null;
            note.reminderRepeat = 'none';
            note.reminderNotified = false;
            saveState();
            renderAll();
          });
          rChip.appendChild(rm);
        }
        chips.appendChild(rChip);
      }

      (note.labels || []).forEach((lbl) => {
        const lChip = document.createElement('span');
        lChip.className = 'note-meta-chip';
        lChip.textContent = `#${lbl}`;
        lChip.title = `Filter by ${lbl}`;
        lChip.addEventListener('click', (e) => {
          e.stopPropagation();
          switchNav(`label:${lbl}`);
        });
        chips.appendChild(lChip);
      });
      inner.appendChild(chips);
    }

    card.appendChild(inner);

    // Toolbar
    const tb = document.createElement('div');
    tb.className = 'note-card-toolbar';
    tb.addEventListener('click', (e) => e.stopPropagation());

    if (note.trashed) {
      tb.innerHTML = `
        <div class="toolbar-icons">
          <button class="note-icon-btn" data-act="restore" title="Restore"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/></svg></button>
          <button class="note-icon-btn" data-act="delete-forever" title="Delete forever"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/></svg></button>
        </div>
      `;
      tb.querySelector('[data-act="restore"]').addEventListener('click', () => restoreNote(note.id));
      tb.querySelector('[data-act="delete-forever"]').addEventListener('click', () => {
        openConfirm('DELETE_FOREVER', 'Permanently delete this note? This cannot be undone.', 'Delete Forever', () => deleteNoteForever(note.id));
      });
    } else {
      tb.innerHTML = `
        <div class="toolbar-icons">
          <button class="note-icon-btn" data-act="remind" title="Remind me"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg></button>
          <button class="note-icon-btn" data-act="color" title="Color"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><circle cx="13.5" cy="6.5" r=".8"/><circle cx="17.5" cy="10.5" r=".8"/><circle cx="8.5" cy="7.5" r=".8"/><circle cx="6.5" cy="12.5" r=".8"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/></svg></button>
          <button class="note-icon-btn" data-act="label" title="Labels"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7"/></svg></button>
          <button class="note-icon-btn" data-act="archive" title="${note.archived ? 'Unarchive' : 'Archive'}"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><rect x="2" y="4" width="20" height="5" rx="1"/><path d="M4 9v9a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9"/><path d="M10 13h4"/></svg></button>
          <button class="note-icon-btn" data-act="more" title="More"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8"><circle cx="12" cy="5" r="1.2"/><circle cx="12" cy="12" r="1.2"/><circle cx="12" cy="19" r="1.2"/></svg></button>
        </div>
      `;
      tb.querySelector('[data-act="remind"]').addEventListener('click', (e) => {
        openReminderPopover(e.currentTarget, note.reminder, note.reminderRepeat || 'none', (ts, repeat) => {
          note.reminder = ts;
          note.reminderRepeat = ts ? (repeat || 'none') : 'none';
          note.reminderNotified = false;
          saveState();
          renderAll();
        });
      });
      tb.querySelector('[data-act="color"]').addEventListener('click', (e) => {
        openColorPopover(e.currentTarget, note.color, (col) => {
          note.color = col;
          saveState();
          renderNotes();
        });
      });
      tb.querySelector('[data-act="label"]').addEventListener('click', (e) => {
        openLabelPopover(e.currentTarget, note.labels, (lbl) => {
          if (note.labels.includes(lbl)) note.labels = note.labels.filter((l) => l !== lbl);
          else note.labels.push(lbl);
          saveState();
          renderAll();
        });
      });
      tb.querySelector('[data-act="archive"]').addEventListener('click', () => toggleArchive(note.id));
      tb.querySelector('[data-act="more"]').addEventListener('click', (e) => {
        openMoreMenuPopover(e.currentTarget, note);
      });
    }

    card.appendChild(tb);

    // Click card to open editor (or toggle selection when in selection mode)
    card.addEventListener('click', () => {
      if (selectedIds.size > 0) {
        if (selectedIds.has(note.id)) selectedIds.delete(note.id);
        else selectedIds.add(note.id);
        renderBulkBar();
        renderNotes();
      } else {
        openEditorModal(note.id);
      }
    });

    return card;
  }

  // ===== NAVIGATION =====
  function switchNav(nav) {
    activeNav = nav;
    selectedIds.clear();
    els.sidebar.classList.remove('mobile-open');
    els.mobileBackdrop.classList.add('hidden');
    closePopovers();
    renderAll();
  }

  // ===== COMPOSER =====
  function openComposer(mode = 'text') {
    if (!composerOpen) {
      composerOpen = true;
      composerDraft = createEmptyDraft();
    }
    if (mode === 'list') {
      composerDraft.type = 'list';
      if (composerDraft.items.length === 0) {
        composerDraft.items.push({ id: uid(), text: '', done: false });
      }
    }
    els.composerCollapsed.classList.add('hidden');
    els.composerExpanded.classList.remove('hidden');
    document.body.classList.add('composer-open');
    if (window.innerWidth <= 768) {
      const cb = $('composer-backdrop');
      if (cb) cb.classList.remove('hidden');
    }
    renderComposer();
    setTimeout(() => {
      if (composerDraft.type === 'list') {
        const first = els.composerChecklist.querySelector('.checklist-text-input');
        if (first) first.focus();
      } else {
        els.composerBody.focus();
      }
    }, 20);
  }

  function closeComposer(save = true) {
    if (!composerOpen) return;
    if (save) {
      composerDraft.title = els.composerTitle.value.trim();
      composerDraft.body = els.composerBody.value.trim();
      const validItems = composerDraft.items.filter((i) => i.text.trim() !== '');
      const hasContent = composerDraft.title
        || composerDraft.body
        || validItems.length > 0
        || composerDraft.images.length > 0
        || composerDraft.drawings.length > 0;
      if (hasContent) {
        const now = Date.now();
        state.notes.unshift({
          id: uid(),
          title: composerDraft.title,
          body: composerDraft.type === 'text' ? composerDraft.body : '',
          type: composerDraft.type,
          items: composerDraft.type === 'list' ? validItems : [],
          color: composerDraft.color,
          pinned: composerDraft.pinned,
          archived: false,
          trashed: false,
          labels: [...composerDraft.labels],
          images: [...composerDraft.images],
          drawings: [...composerDraft.drawings],
          reminder: composerDraft.reminder,
          reminderNotified: false,
          createdAt: now,
          updatedAt: now,
        });
        saveState();
        showToast('Note saved');
      }
    }
    composerOpen = false;
    composerDraft = createEmptyDraft();
    els.composerTitle.value = '';
    els.composerBody.value = '';
    els.composerExpanded.classList.add('hidden');
    els.composerCollapsed.classList.remove('hidden');
    document.body.classList.remove('composer-open');
    const cb = $('composer-backdrop');
    if (cb) cb.classList.add('hidden');
    closePopovers();
    renderAll();
  }

  function renderComposer() {
    els.composerExpanded.className = `composer-expanded note-color-${composerDraft.color}`;
    els.composerTitle.value = composerDraft.title;
    els.composerBody.value = composerDraft.body;
    els.composerPinBtn.style.background = composerDraft.pinned ? '#0a1f44' : '';
    els.composerPinBtn.style.color = composerDraft.pinned ? '#93c5fd' : '';

    if (composerDraft.type === 'list') {
      els.composerBody.classList.add('hidden');
      els.composerChecklist.classList.remove('hidden');
      renderChecklistEditor(els.composerChecklist, composerDraft.items, () => {});
    } else {
      els.composerBody.classList.remove('hidden');
      els.composerChecklist.classList.add('hidden');
      autoGrow(els.composerBody);
    }

    renderMediaGrid(els.composerImages, composerDraft, () => renderComposer());
    renderChipsRow(els.composerChips, composerDraft, () => renderComposer());
  }

  function renderChecklistEditor(container, items, onChange) {
    container.innerHTML = '';
    items.forEach((item, idx) => {
      const row = document.createElement('div');
      row.className = 'checklist-row';

      const cb = document.createElement('input');
      cb.type = 'checkbox';
      cb.className = 'checklist-checkbox';
      cb.checked = item.done;
      cb.addEventListener('change', () => {
        item.done = cb.checked;
        input.classList.toggle('done', item.done);
        onChange();
      });

      const input = document.createElement('input');
      input.type = 'text';
      input.className = 'checklist-text-input' + (item.done ? ' done' : '');
      input.value = item.text;
      input.placeholder = 'List item...';
      input.addEventListener('input', () => {
        item.text = input.value;
      });
      input.addEventListener('change', onChange);
      input.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          const newItem = { id: uid(), text: '', done: false };
          items.splice(idx + 1, 0, newItem);
          renderChecklistEditor(container, items, onChange);
          onChange();
          const inputs = container.querySelectorAll('.checklist-text-input');
          if (inputs[idx + 1]) inputs[idx + 1].focus();
        } else if (e.key === 'Backspace' && input.value === '' && items.length > 1) {
          e.preventDefault();
          items.splice(idx, 1);
          renderChecklistEditor(container, items, onChange);
          onChange();
          const inputs = container.querySelectorAll('.checklist-text-input');
          if (inputs[Math.max(0, idx - 1)]) inputs[Math.max(0, idx - 1)].focus();
        }
      });

      const rm = document.createElement('button');
      rm.type = 'button';
      rm.className = 'note-icon-btn';
      rm.title = 'Remove item';
      rm.textContent = '×';
      rm.addEventListener('click', () => {
        items.splice(idx, 1);
        renderChecklistEditor(container, items, onChange);
        onChange();
      });

      row.appendChild(cb);
      row.appendChild(input);
      row.appendChild(rm);
      container.appendChild(row);
    });

    const addBtn = document.createElement('button');
    addBtn.type = 'button';
    addBtn.className = 'add-item-btn';
    addBtn.textContent = '+ List item';
    addBtn.addEventListener('click', () => {
      items.push({ id: uid(), text: '', done: false });
      renderChecklistEditor(container, items, onChange);
      const inputs = container.querySelectorAll('.checklist-text-input');
      if (inputs[inputs.length - 1]) inputs[inputs.length - 1].focus();
    });
    container.appendChild(addBtn);
  }

  function renderMediaGrid(container, obj, onRefresh) {
    const all = [
      ...(obj.images || []).map((src, i) => ({ kind: 'images', src, i })),
      ...(obj.drawings || []).map((src, i) => ({ kind: 'drawings', src, i })),
    ];
    container.innerHTML = '';
    if (all.length === 0) {
      container.classList.add('hidden');
      return;
    }
    container.classList.remove('hidden');
    all.forEach((m) => {
      const box = document.createElement('div');
      box.className = 'img-preview-box';
      const img = document.createElement('img');
      img.src = m.src;
      img.alt = m.kind === 'drawings' ? 'Drawing' : 'Image';
      const rm = document.createElement('button');
      rm.type = 'button';
      rm.className = 'img-remove-btn';
      rm.title = 'Remove attachment';
      rm.textContent = '×';
      rm.addEventListener('click', (e) => {
        e.stopPropagation();
        obj[m.kind].splice(m.i, 1);
        onRefresh();
      });
      box.appendChild(img);
      box.appendChild(rm);
      container.appendChild(box);
    });
  }

  function renderChipsRow(container, obj, onRefresh) {
    container.innerHTML = '';
    if (obj.reminder) {
      const overdue = obj.reminder < Date.now();
      const isRec = obj.reminderRepeat && obj.reminderRepeat !== 'none';
      const chip = document.createElement('span');
      chip.className = 'note-meta-chip ' + (overdue ? 'reminder-overdue' : 'reminder-soon');
      chip.innerHTML = `${isRec ? ICON_REPEAT : ICON_ALARM}<span>${escapeHtml(formatReminder(obj.reminder, obj.reminderRepeat))}</span>`;
      const rm = document.createElement('button');
      rm.type = 'button';
      rm.className = 'chip-remove';
      rm.textContent = '×';
      rm.addEventListener('click', () => {
        obj.reminder = null;
        obj.reminderRepeat = 'none';
        onRefresh();
      });
      chip.appendChild(rm);
      container.appendChild(chip);
    }
    (obj.labels || []).forEach((lbl) => {
      const chip = document.createElement('span');
      chip.className = 'note-meta-chip';
      chip.textContent = `#${lbl}`;
      const rm = document.createElement('button');
      rm.type = 'button';
      rm.className = 'chip-remove';
      rm.textContent = '×';
      rm.addEventListener('click', () => {
        obj.labels = obj.labels.filter((l) => l !== lbl);
        onRefresh();
      });
      chip.appendChild(rm);
      container.appendChild(chip);
    });
  }

  // ===== NOTE EDITOR MODAL =====
  function pushEditorSnapshot(note) {
    const snap = JSON.stringify({
      title: note.title,
      body: note.body,
      type: note.type,
      items: note.items,
      color: note.color,
    });
    if (editorHistory[editorHistoryIdx] === snap) return;
    editorHistory = editorHistory.slice(0, editorHistoryIdx + 1);
    editorHistory.push(snap);
    if (editorHistory.length > 30) editorHistory.shift();
    editorHistoryIdx = editorHistory.length - 1;
  }

  function openEditorModal(id) {
    const note = getNoteById(id);
    if (!note) return;
    editingNoteId = id;
    editorHistory = [];
    editorHistoryIdx = -1;
    pushEditorSnapshot(note);
    renderEditorModal();
    els.editorModal.classList.remove('hidden');
  }

  function closeEditorModal() {
    if (editingNoteId) {
      const note = getNoteById(editingNoteId);
      if (note) {
        note.title = els.editorTitle.value;
        if (note.type === 'text') note.body = els.editorBody.value;
        note.updatedAt = Date.now();
        saveState();
      }
    }
    editingNoteId = null;
    els.editorModal.classList.add('hidden');
    closePopovers();
    renderAll();
  }

  function renderEditorModal() {
    const note = getNoteById(editingNoteId);
    if (!note) return;
    els.editorWindow.className = `modal-window note-color-${note.color || 'white'}`;
    els.editorChromeTitle.textContent = note.trashed ? 'TRASHED_NOTE.KEEP' : (note.archived ? 'ARCHIVED_NOTE.KEEP' : 'EDIT_NOTE.KEEP');
    els.editorTitle.value = note.title || '';
    els.editorBody.value = note.body || '';
    els.editorTitle.readOnly = note.trashed;
    els.editorBody.readOnly = note.trashed;

    els.editorPinBtn.classList.toggle('hidden', note.trashed);
    els.editorPinBtn.style.background = note.pinned ? '#0a1f44' : '';
    els.editorPinBtn.style.color = note.pinned ? '#93c5fd' : '';

    els.editorToolbarIcons.classList.toggle('hidden', note.trashed);
    els.editorRestoreBtn.classList.toggle('hidden', !note.trashed);
    els.editorDeleteForeverBtn.classList.toggle('hidden', !note.trashed);

    if (note.type === 'list') {
      els.editorBody.classList.add('hidden');
      els.editorChecklist.classList.remove('hidden');
      renderChecklistEditor(els.editorChecklist, note.items, () => {
        note.updatedAt = Date.now();
        pushEditorSnapshot(note);
        saveState();
      });
    } else {
      els.editorBody.classList.remove('hidden');
      els.editorChecklist.classList.add('hidden');
      autoGrow(els.editorBody);
    }

    renderMediaGrid(els.editorImages, note, () => {
      saveState();
      renderEditorModal();
    });
    renderChipsRow(els.editorChips, note, () => {
      saveState();
      renderEditorModal();
    });

    const words = (note.type === 'list'
      ? (note.items || []).map((i) => i.text).join(' ')
      : `${note.title} ${note.body}`
    ).trim().split(/\s+/).filter(Boolean).length;
    els.editorTimestamps.textContent = `${words} words • Edited ${formatShortTime(note.updatedAt)}`;
  }

  // ===== IMAGE UPLOAD & PASTE =====
  function handleImageFiles(files) {
    Array.from(files).forEach((file) => {
      if (!file.type.startsWith('image/')) return;
      const reader = new FileReader();
      reader.onload = (e) => {
        const img = new Image();
        img.onload = () => {
          const maxW = 1000;
          const scale = Math.min(1, maxW / img.width);
          const canvas = document.createElement('canvas');
          canvas.width = Math.round(img.width * scale);
          canvas.height = Math.round(img.height * scale);
          canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
          const dataUrl = canvas.toDataURL('image/jpeg', 0.8);
          if (imageTarget === 'editor' && editingNoteId) {
            const note = getNoteById(editingNoteId);
            if (note) {
              note.images.push(dataUrl);
              note.updatedAt = Date.now();
              saveState();
              renderEditorModal();
            }
          } else {
            if (!composerOpen) openComposer('text');
            composerDraft.images.push(dataUrl);
            renderComposer();
          }
        };
        img.src = e.target.result;
      };
      reader.readAsDataURL(file);
    });
  }

  // ===== DRAWING PAD =====
  function openDrawModal(target) {
    drawTarget = target;
    drawStrokes = [];
    drawEraser = false;
    drawColor = '#111111';
    els.drawEraserBtn.classList.remove('brutal-btn-primary');
    renderDrawSwatches();
    els.drawModal.classList.remove('hidden');
    requestAnimationFrame(() => {
      const wrap = els.drawCanvasWrap.getBoundingClientRect();
      els.drawCanvas.width = Math.max(600, Math.round(wrap.width * 1.5));
      els.drawCanvas.height = Math.max(338, Math.round(wrap.height * 1.5));
      redrawCanvas();
    });
  }

  function renderDrawSwatches() {
    els.drawColors.innerHTML = '';
    DRAW_COLORS.forEach((hex) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'draw-swatch' + (!drawEraser && drawColor === hex ? ' active' : '');
      btn.style.background = hex;
      btn.addEventListener('click', () => {
        drawEraser = false;
        drawColor = hex;
        els.drawEraserBtn.classList.remove('brutal-btn-primary');
        renderDrawSwatches();
      });
      els.drawColors.appendChild(btn);
    });
  }

  function redrawCanvas() {
    const ctx = els.drawCanvas.getContext('2d');
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, els.drawCanvas.width, els.drawCanvas.height);
    drawStrokes.forEach((s) => {
      if (s.points.length < 2) return;
      ctx.beginPath();
      ctx.strokeStyle = s.eraser ? '#ffffff' : s.color;
      ctx.lineWidth = s.size;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.moveTo(s.points[0].x, s.points[0].y);
      for (let i = 1; i < s.points.length; i++) {
        ctx.lineTo(s.points[i].x, s.points[i].y);
      }
      ctx.stroke();
    });
  }

  function canvasPoint(e) {
    const rect = els.drawCanvas.getBoundingClientRect();
    const scaleX = els.drawCanvas.width / rect.width;
    const scaleY = els.drawCanvas.height / rect.height;
    return {
      x: (e.clientX - rect.left) * scaleX,
      y: (e.clientY - rect.top) * scaleY,
    };
  }

  els.drawCanvas.addEventListener('pointerdown', (e) => {
    isDrawing = true;
    currentStroke = {
      color: drawColor,
      size: Number(els.drawSize.value) * (drawEraser ? 3 : 1.5),
      eraser: drawEraser,
      points: [canvasPoint(e)],
    };
    drawStrokes.push(currentStroke);
    els.drawCanvas.setPointerCapture(e.pointerId);
  });

  els.drawCanvas.addEventListener('pointermove', (e) => {
    if (!isDrawing || !currentStroke) return;
    currentStroke.points.push(canvasPoint(e));
    redrawCanvas();
  });

  els.drawCanvas.addEventListener('pointerup', () => {
    isDrawing = false;
    currentStroke = null;
  });

  // ===== LABEL MANAGER =====
  function openLabelsModal() {
    renderLabelManager();
    els.labelsModal.classList.remove('hidden');
    setTimeout(() => els.newLabelInput.focus(), 30);
  }

  function renderLabelManager() {
    els.labelManageList.innerHTML = '';
    if (state.labels.length === 0) {
      els.labelManageList.innerHTML = '<p style="font-size:13px;color:var(--ink-subtle);margin:6px 0;">No labels yet. Add your first one above!</p>';
      return;
    }
    state.labels.forEach((lbl, idx) => {
      const row = document.createElement('div');
      row.className = 'label-manage-row';

      const input = document.createElement('input');
      input.type = 'text';
      input.className = 'brutal-input';
      input.value = lbl;
      input.maxLength = 32;
      input.addEventListener('change', () => {
        const next = input.value.trim();
        if (!next || next === lbl) { input.value = lbl; return; }
        if (state.labels.some((l, i) => i !== idx && l.toLowerCase() === next.toLowerCase())) {
          showToast('Label already exists');
          input.value = lbl;
          return;
        }
        state.labels[idx] = next;
        state.notes.forEach((n) => {
          n.labels = (n.labels || []).map((l) => (l === lbl ? next : l));
        });
        if (activeNav === `label:${lbl}`) activeNav = `label:${next}`;
        saveState();
        renderAll();
        renderLabelManager();
      });

      const delBtn = document.createElement('button');
      delBtn.type = 'button';
      delBtn.className = 'brutal-btn brutal-btn-pink';
      delBtn.style.padding = '6px 10px';
      delBtn.textContent = 'Delete';
      delBtn.addEventListener('click', () => {
        state.labels.splice(idx, 1);
        state.notes.forEach((n) => {
          n.labels = (n.labels || []).filter((l) => l !== lbl);
        });
        if (activeNav === `label:${lbl}`) activeNav = 'notes';
        if (filters.label === lbl) filters.label = null;
        saveState();
        renderAll();
        renderLabelManager();
      });

      row.appendChild(input);
      row.appendChild(delBtn);
      els.labelManageList.appendChild(row);
    });
  }

  function addNewLabelFromModal() {
    const val = els.newLabelInput.value.trim();
    if (!val) return;
    if (state.labels.some((l) => l.toLowerCase() === val.toLowerCase())) {
      showToast('Label already exists');
      return;
    }
    state.labels.push(val);
    els.newLabelInput.value = '';
    saveState();
    renderAll();
    renderLabelManager();
  }

  // ===== BACKUP MENU =====
  function openBackupMenu(anchorEl) {
    const wrap = document.createElement('div');
    const items = [
      {
        label: 'Export JSON backup',
        act: () => {
          const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
          const a = document.createElement('a');
          a.href = URL.createObjectURL(blob);
          a.download = `brutal-keep-backup-${new Date().toISOString().slice(0, 10)}.json`;
          a.click();
          URL.revokeObjectURL(a.href);
          showToast('Backup downloaded');
        },
      },
      {
        label: 'Import JSON backup',
        act: () => els.importJsonInput.click(),
      },
      {
        label: 'Reset demo notes',
        danger: true,
        act: () => {
          openConfirm('RESET_WORKSPACE', 'Replace all current notes with the starter demo set?', 'Reset', () => {
            state = createDefaultState();
            activeNav = 'notes';
            selectedIds.clear();
            saveState();
            applyTheme();
            applyViewMode();
            renderAll();
            showToast('Demo notes restored');
          });
        },
      },
    ];
    items.forEach((it) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'popover-menu-item' + (it.danger ? ' danger' : '');
      btn.textContent = it.label;
      btn.addEventListener('click', () => {
        closePopovers();
        it.act();
      });
      wrap.appendChild(btn);
    });
    openPopover(anchorEl, wrap);
  }

  // ===== EVENT WIRING =====
  $('menu-toggle-btn').addEventListener('click', () => {
    if (window.innerWidth <= 768) {
      const open = els.sidebar.classList.toggle('mobile-open');
      els.mobileBackdrop.classList.toggle('hidden', !open);
    } else {
      state.sidebarCollapsed = !state.sidebarCollapsed;
      els.sidebar.classList.toggle('collapsed', state.sidebarCollapsed);
      saveState();
    }
  });

  els.mobileBackdrop.addEventListener('click', () => {
    els.sidebar.classList.remove('mobile-open');
    els.mobileBackdrop.classList.add('hidden');
  });

  $('brand-home').addEventListener('click', () => switchNav('notes'));

  document.querySelectorAll('.sidebar .nav-item[data-nav]').forEach((btn) => {
    btn.addEventListener('click', () => switchNav(btn.dataset.nav));
  });

  $('edit-labels-btn').addEventListener('click', openLabelsModal);
  $('labels-close-x').addEventListener('click', () => els.labelsModal.classList.add('hidden'));
  $('labels-done-btn').addEventListener('click', () => els.labelsModal.classList.add('hidden'));
  $('add-label-btn').addEventListener('click', addNewLabelFromModal);
  els.newLabelInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') addNewLabelFromModal();
  });

  // Search
  els.searchInput.addEventListener('input', () => {
    searchQuery = els.searchInput.value;
    els.searchClearBtn.classList.toggle('hidden', !searchQuery);
    renderAll();
  });

  els.searchClearBtn.addEventListener('click', () => {
    searchQuery = '';
    els.searchInput.value = '';
    els.searchClearBtn.classList.add('hidden');
    renderAll();
  });

  $('filter-toggle-btn').addEventListener('click', () => {
    filterOpen = !filterOpen;
    renderFilterBar();
  });

  document.querySelectorAll('[data-filter-type]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const t = btn.dataset.filterType;
      filters.type = filters.type === t ? null : t;
      renderAll();
    });
  });

  $('clear-filters-btn').addEventListener('click', () => {
    filters = { type: null, color: null, label: null };
    searchQuery = '';
    els.searchInput.value = '';
    els.searchClearBtn.classList.add('hidden');
    renderAll();
  });

  // Topbar toggles
  $('view-toggle-btn').addEventListener('click', () => {
    state.viewMode = state.viewMode === 'grid' ? 'list' : 'grid';
    saveState();
    applyViewMode();
  });

  $('theme-toggle-btn').addEventListener('click', () => {
    state.theme = state.theme === 'dark' ? 'light' : 'dark';
    saveState();
    applyTheme();
  });

  $('backup-menu-btn').addEventListener('click', (e) => {
    e.stopPropagation();
    openBackupMenu(e.currentTarget);
  });

  // Trash empty
  $('empty-trash-btn').addEventListener('click', () => {
    const count = state.notes.filter((n) => n.trashed).length;
    if (!count) return;
    openConfirm('EMPTY_TRASH', `Permanently delete all ${count} note${count > 1 ? 's' : ''} in Trash?`, 'Empty Trash', () => {
      state.notes = state.notes.filter((n) => !n.trashed);
      saveState();
      renderAll();
      showToast('Trash emptied');
    });
  });

  // Composer events
  els.composerCollapsed.addEventListener('click', (e) => {
    if (e.target.closest('button')) return;
    openComposer('text');
  });
  $('quick-list-btn').addEventListener('click', () => openComposer('list'));
  $('quick-draw-btn').addEventListener('click', () => {
    openComposer('text');
    openDrawModal('composer');
  });
  $('quick-image-btn').addEventListener('click', () => {
    imageTarget = 'composer';
    els.imageFileInput.click();
  });

  els.composerTitle.addEventListener('input', () => { composerDraft.title = els.composerTitle.value; });
  els.composerBody.addEventListener('input', () => {
    composerDraft.body = els.composerBody.value;
    autoGrow(els.composerBody);
  });
  els.composerPinBtn.addEventListener('click', () => {
    composerDraft.pinned = !composerDraft.pinned;
    renderComposer();
  });
  $('composer-remind-btn').addEventListener('click', (e) => {
    e.stopPropagation();
    openReminderPopover(e.currentTarget, composerDraft.reminder, composerDraft.reminderRepeat || 'none', (ts, repeat) => {
      composerDraft.reminder = ts;
      composerDraft.reminderRepeat = ts ? (repeat || 'none') : 'none';
      renderComposer();
    });
  });
  $('composer-color-btn').addEventListener('click', (e) => {
    e.stopPropagation();
    openColorPopover(e.currentTarget, composerDraft.color, (col) => {
      composerDraft.color = col;
      renderComposer();
    });
  });
  $('composer-label-btn').addEventListener('click', (e) => {
    e.stopPropagation();
    openLabelPopover(e.currentTarget, composerDraft.labels, (lbl) => {
      if (composerDraft.labels.includes(lbl)) composerDraft.labels = composerDraft.labels.filter((l) => l !== lbl);
      else composerDraft.labels.push(lbl);
      renderComposer();
    });
  });
  $('composer-image-btn').addEventListener('click', () => {
    imageTarget = 'composer';
    els.imageFileInput.click();
  });
  $('composer-draw-btn').addEventListener('click', () => openDrawModal('composer'));
  $('composer-checklist-toggle').addEventListener('click', () => {
    toggleNoteType(composerDraft);
    renderComposer();
  });
  $('composer-archive-btn').addEventListener('click', () => {
    composerDraft.title = els.composerTitle.value.trim();
    composerDraft.body = els.composerBody.value.trim();
    const validItems = composerDraft.items.filter((i) => i.text.trim() !== '');
    if (composerDraft.title || composerDraft.body || validItems.length || composerDraft.images.length || composerDraft.drawings.length) {
      const now = Date.now();
      state.notes.unshift({
        id: uid(),
        ...composerDraft,
        items: composerDraft.type === 'list' ? validItems : [],
        pinned: false,
        archived: true,
        trashed: false,
        reminderNotified: false,
        createdAt: now,
        updatedAt: now,
      });
      saveState();
      showToast('Note saved to Archive');
    }
    closeComposer(false);
  });
  $('composer-cancel-btn').addEventListener('click', () => closeComposer(false));
  $('composer-save-btn').addEventListener('click', () => closeComposer(true));

  // Editor modal events
  els.editorTitle.addEventListener('input', () => {
    const note = getNoteById(editingNoteId);
    if (note) { note.title = els.editorTitle.value; note.updatedAt = Date.now(); }
  });
  els.editorBody.addEventListener('input', () => {
    const note = getNoteById(editingNoteId);
    if (note) { note.body = els.editorBody.value; note.updatedAt = Date.now(); autoGrow(els.editorBody); }
  });
  els.editorTitle.addEventListener('change', () => {
    const note = getNoteById(editingNoteId);
    if (note) pushEditorSnapshot(note);
  });
  els.editorBody.addEventListener('change', () => {
    const note = getNoteById(editingNoteId);
    if (note) pushEditorSnapshot(note);
  });
  els.editorPinBtn.addEventListener('click', () => {
    const note = getNoteById(editingNoteId);
    if (!note) return;
    note.pinned = !note.pinned;
    if (note.pinned) note.archived = false;
    saveState();
    renderEditorModal();
  });
  $('editor-remind-btn').addEventListener('click', (e) => {
    e.stopPropagation();
    const note = getNoteById(editingNoteId);
    if (!note) return;
    openReminderPopover(e.currentTarget, note.reminder, note.reminderRepeat || 'none', (ts, repeat) => {
      note.reminder = ts;
      note.reminderRepeat = ts ? (repeat || 'none') : 'none';
      note.reminderNotified = false;
      saveState();
      renderEditorModal();
    });
  });
  $('editor-color-btn').addEventListener('click', (e) => {
    e.stopPropagation();
    const note = getNoteById(editingNoteId);
    if (!note) return;
    openColorPopover(e.currentTarget, note.color, (col) => {
      note.color = col;
      pushEditorSnapshot(note);
      saveState();
      renderEditorModal();
    });
  });
  $('editor-label-btn').addEventListener('click', (e) => {
    e.stopPropagation();
    const note = getNoteById(editingNoteId);
    if (!note) return;
    openLabelPopover(e.currentTarget, note.labels, (lbl) => {
      if (note.labels.includes(lbl)) note.labels = note.labels.filter((l) => l !== lbl);
      else note.labels.push(lbl);
      saveState();
      renderEditorModal();
    });
  });
  $('editor-image-btn').addEventListener('click', () => {
    imageTarget = 'editor';
    els.imageFileInput.click();
  });
  $('editor-draw-btn').addEventListener('click', () => openDrawModal('editor'));
  $('editor-checklist-toggle').addEventListener('click', () => {
    const note = getNoteById(editingNoteId);
    if (!note) return;
    toggleNoteType(note);
    pushEditorSnapshot(note);
    saveState();
    renderEditorModal();
  });
  $('editor-undo-btn').addEventListener('click', () => {
    if (editorHistoryIdx <= 0) return;
    editorHistoryIdx--;
    const note = getNoteById(editingNoteId);
    if (!note) return;
    Object.assign(note, JSON.parse(editorHistory[editorHistoryIdx]));
    saveState();
    renderEditorModal();
  });
  $('editor-redo-btn').addEventListener('click', () => {
    if (editorHistoryIdx >= editorHistory.length - 1) return;
    editorHistoryIdx++;
    const note = getNoteById(editingNoteId);
    if (!note) return;
    Object.assign(note, JSON.parse(editorHistory[editorHistoryIdx]));
    saveState();
    renderEditorModal();
  });
  els.editorArchiveBtn.addEventListener('click', () => {
    const id = editingNoteId;
    closeEditorModal();
    if (id) toggleArchive(id);
  });
  $('editor-more-btn').addEventListener('click', (e) => {
    e.stopPropagation();
    const note = getNoteById(editingNoteId);
    if (note) openMoreMenuPopover(e.currentTarget, note, () => renderEditorModal());
  });
  els.editorRestoreBtn.addEventListener('click', () => {
    const id = editingNoteId;
    closeEditorModal();
    if (id) restoreNote(id);
  });
  els.editorDeleteForeverBtn.addEventListener('click', () => {
    const id = editingNoteId;
    openConfirm('DELETE_FOREVER', 'Permanently delete this note?', 'Delete Forever', () => {
      closeEditorModal();
      if (id) deleteNoteForever(id);
    });
  });
  $('editor-close-btn').addEventListener('click', closeEditorModal);
  $('editor-close-x').addEventListener('click', closeEditorModal);
  els.editorModal.addEventListener('click', (e) => {
    if (e.target === els.editorModal) closeEditorModal();
  });

  // Bulk bar actions
  $('bulk-clear-btn').addEventListener('click', () => {
    selectedIds.clear();
    renderBulkBar();
    renderNotes();
  });
  $('bulk-pin-btn').addEventListener('click', () => {
    const notes = [...selectedIds].map(getNoteById).filter(Boolean);
    const allPinned = notes.every((n) => n.pinned);
    notes.forEach((n) => {
      n.pinned = !allPinned;
      if (n.pinned) n.archived = false;
    });
    selectedIds.clear();
    saveState();
    renderAll();
  });
  $('bulk-color-btn').addEventListener('click', (e) => {
    e.stopPropagation();
    openColorPopover(e.currentTarget, null, (col) => {
      selectedIds.forEach((id) => {
        const n = getNoteById(id);
        if (n) n.color = col;
      });
      saveState();
      renderAll();
    });
  });
  $('bulk-label-btn').addEventListener('click', (e) => {
    e.stopPropagation();
    const first = getNoteById([...selectedIds][0]);
    const common = first ? [...first.labels] : [];
    openLabelPopover(e.currentTarget, common, (lbl) => {
      selectedIds.forEach((id) => {
        const n = getNoteById(id);
        if (!n) return;
        if (n.labels.includes(lbl)) n.labels = n.labels.filter((l) => l !== lbl);
        else n.labels.push(lbl);
      });
      saveState();
      renderAll();
    });
  });
  $('bulk-archive-btn').addEventListener('click', () => {
    selectedIds.forEach((id) => {
      const n = getNoteById(id);
      if (n) { n.archived = true; n.pinned = false; }
    });
    const cnt = selectedIds.size;
    selectedIds.clear();
    saveState();
    renderAll();
    showToast(`Archived ${cnt} note${cnt > 1 ? 's' : ''}`);
  });
  $('bulk-delete-btn').addEventListener('click', () => {
    selectedIds.forEach((id) => {
      const n = getNoteById(id);
      if (n) { n.trashed = true; n.pinned = false; n.archived = false; }
    });
    const cnt = selectedIds.size;
    selectedIds.clear();
    saveState();
    renderAll();
    showToast(`Moved ${cnt} note${cnt > 1 ? 's' : ''} to Trash`);
  });

  // Drawing modal buttons
  els.drawEraserBtn.addEventListener('click', () => {
    drawEraser = !drawEraser;
    els.drawEraserBtn.classList.toggle('brutal-btn-primary', drawEraser);
    renderDrawSwatches();
  });
  $('draw-grid-btn').addEventListener('click', () => els.drawCanvasWrap.classList.toggle('show-grid'));
  $('draw-undo-btn').addEventListener('click', () => {
    drawStrokes.pop();
    redrawCanvas();
  });
  $('draw-clear-btn').addEventListener('click', () => {
    drawStrokes = [];
    redrawCanvas();
  });
  $('draw-close-x').addEventListener('click', () => els.drawModal.classList.add('hidden'));
  $('draw-cancel-btn').addEventListener('click', () => els.drawModal.classList.add('hidden'));
  $('draw-save-btn').addEventListener('click', () => {
    const dataUrl = els.drawCanvas.toDataURL('image/png');
    if (drawTarget === 'editor' && editingNoteId) {
      const note = getNoteById(editingNoteId);
      if (note) {
        note.drawings.push(dataUrl);
        note.updatedAt = Date.now();
        saveState();
        renderEditorModal();
      }
    } else {
      if (!composerOpen) openComposer('text');
      composerDraft.drawings.push(dataUrl);
      renderComposer();
    }
    els.drawModal.classList.add('hidden');
    showToast('Drawing attached');
  });

  // Confirm modal buttons
  $('confirm-close-x').addEventListener('click', closeConfirm);
  $('confirm-cancel-btn').addEventListener('click', closeConfirm);
  els.confirmOkBtn.addEventListener('click', () => {
    const fn = confirmCallback;
    closeConfirm();
    if (fn) fn();
  });

  // File inputs
  els.imageFileInput.addEventListener('change', () => {
    if (els.imageFileInput.files.length) handleImageFiles(els.imageFileInput.files);
    els.imageFileInput.value = '';
  });

  els.importJsonInput.addEventListener('change', () => {
    const file = els.importJsonInput.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const parsed = JSON.parse(e.target.result);
        if (!Array.isArray(parsed.notes)) throw new Error('Invalid');
        state = parsed;
        saveState();
        applyTheme();
        applyViewMode();
        renderAll();
        showToast(`Imported ${parsed.notes.length} notes`);
      } catch {
        showToast('Invalid backup JSON file');
      }
    };
    reader.readAsText(file);
    els.importJsonInput.value = '';
  });

  // Paste image anywhere in composer or editor
  document.addEventListener('paste', (e) => {
    const items = e.clipboardData && e.clipboardData.items;
    if (!items) return;
    const imgFiles = [];
    for (const it of items) {
      if (it.type.startsWith('image/')) imgFiles.push(it.getAsFile());
    }
    if (imgFiles.length) {
      imageTarget = editingNoteId ? 'editor' : 'composer';
      handleImageFiles(imgFiles);
    }
  });

  // Close popovers on outside click
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.popover') && !e.target.closest('button')) {
      closePopovers();
    }
  });

  // Close modals on backdrop click
  els.labelsModal.addEventListener('click', (e) => {
    if (e.target === els.labelsModal) els.labelsModal.classList.add('hidden');
  });
  els.drawModal.addEventListener('click', (e) => {
    if (e.target === els.drawModal) els.drawModal.classList.add('hidden');
  });
  els.confirmModal.addEventListener('click', (e) => {
    if (e.target === els.confirmModal) closeConfirm();
  });

  // Global keyboard shortcuts
  document.addEventListener('keydown', (e) => {
    const tag = (e.target.tagName || '').toLowerCase();
    const isTyping = tag === 'input' || tag === 'textarea' || e.target.isContentEditable;

    if (e.key === 'Escape') {
      if (els.popoverMount.innerHTML) { closePopovers(); return; }
      if (!els.confirmModal.classList.contains('hidden')) { closeConfirm(); return; }
      if (!els.drawModal.classList.contains('hidden')) { els.drawModal.classList.add('hidden'); return; }
      if (!els.labelsModal.classList.contains('hidden')) { els.labelsModal.classList.add('hidden'); return; }
      if (!els.editorModal.classList.contains('hidden')) { closeEditorModal(); return; }
      if (composerOpen) { closeComposer(true); return; }
      if (selectedIds.size > 0) { selectedIds.clear(); renderBulkBar(); renderNotes(); return; }
    }

    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      els.searchInput.focus();
      return;
    }

    if (isTyping) return;

    if (e.key === '/') {
      e.preventDefault();
      els.searchInput.focus();
    } else if (e.key.toLowerCase() === 'c' && !e.ctrlKey && !e.metaKey) {
      e.preventDefault();
      openComposer('text');
    } else if (e.key.toLowerCase() === 'g' && !e.ctrlKey && !e.metaKey) {
      state.viewMode = state.viewMode === 'grid' ? 'list' : 'grid';
      saveState();
      applyViewMode();
    } else if (e.key.toLowerCase() === 'd' && !e.ctrlKey && !e.metaKey) {
      state.theme = state.theme === 'dark' ? 'light' : 'dark';
      saveState();
      applyTheme();
    }
  });

  // Reminder checker loop
  function checkReminders() {
    const now = Date.now();
    let changed = false;
    state.notes.forEach((n) => {
      if (!n.trashed && n.reminder && !n.reminderNotified && n.reminder <= now) {
        n.reminderNotified = true;
        changed = true;
        showReminderToast(n);
      }
    });
    if (changed) saveState();
  }

  // Mobile bottom quick-capture bar
  const mobNoteBtn = $('mob-note-btn');
  const mobListBtn = $('mob-list-btn');
  const mobDrawBtn = $('mob-draw-btn');
  const mobImageBtn = $('mob-image-btn');
  const composerBackdrop = $('composer-backdrop');
  if (mobNoteBtn) mobNoteBtn.addEventListener('click', () => openComposer('text'));
  if (mobListBtn) mobListBtn.addEventListener('click', () => openComposer('list'));
  if (mobDrawBtn) mobDrawBtn.addEventListener('click', () => {
    openComposer('text');
    openDrawModal('composer');
  });
  if (mobImageBtn) mobImageBtn.addEventListener('click', () => {
    imageTarget = 'composer';
    els.imageFileInput.click();
  });
  if (composerBackdrop) composerBackdrop.addEventListener('click', () => closeComposer(true));

  // ===== INIT =====
  if (state.sidebarCollapsed && window.innerWidth > 768) {
    els.sidebar.classList.add('collapsed');
  }
  applyTheme();
  applyViewMode();

  // Handle PWA shortcut query params
  const params = new URLSearchParams(window.location.search);
  const shortcutView = params.get('view');
  const shortcutAction = params.get('action');
  if (shortcutView === 'reminders') activeNav = 'reminders';
  renderAll();
  if (shortcutAction === 'new') openComposer('text');
  else if (shortcutAction === 'list') openComposer('list');

  // Register offline-first service worker (HTTPS or localhost)
  if ('serviceWorker' in navigator && (window.location.protocol === 'https:' || window.location.hostname === 'localhost')) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    });
  }

  // Global tactile click ripple effect (blue monochromatic edition)
  document.addEventListener('pointerdown', (e) => {
    const target = e.target.closest('.brutal-btn, .icon-btn, .nav-item, .filter-chip, .note-icon-btn');
    if (!target) return;
    target.classList.add('ripple-host');
    const rect = target.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height, 24);
    const ripple = document.createElement('span');
    ripple.className = 'brutal-ripple';
    ripple.style.width = `${size}px`;
    ripple.style.height = `${size}px`;
    ripple.style.left = `${e.clientX - rect.left - size / 2}px`;
    ripple.style.top = `${e.clientY - rect.top - size / 2}px`;
    target.appendChild(ripple);
    setTimeout(() => ripple.remove(), 560);
  });

  // Cinematic boot loader curtain exit
  const loader = $('app-loader');
  if (loader) {
    const hideLoader = () => {
      loader.classList.add('is-leaving');
      setTimeout(() => loader.remove(), 750);
    };
    setTimeout(hideLoader, 760);
  }

  setInterval(checkReminders, 15000);
})();
