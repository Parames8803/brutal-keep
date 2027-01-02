(() => {
  'use strict';

  const STORAGE_KEY = 'brutal_learn_state_v1';

  const DEFAULT_DOMAINS = [
    'AI & LLMs',
    'Cloud & DevOps',
    'Full-Stack Web',
    'Cybersecurity',
    'System Design',
    'Data & ML',
    'Kubernetes',
    'Rust & Go',
    'Mobile Dev',
    'Web3 & Infra',
  ];

  // Rich Starter Library (used automatically until user adds Gemini API keys)
  const STARTER_TASKS = [
    {
      domain: 'AI & LLMs',
      type: 'practical',
      difficulty: 'Intermediate',
      estMinutes: 30,
      title: 'Build a Grounded Search Q&A Script with Structured JSON Output',
      summary: 'Configure a lightweight CLI script that queries a modern Gemini model with live Google Search grounding and parses citations.',
      whyNow: 'Grounding LLM outputs with live web search is the fastest way to eliminate stale training-data answers without maintaining a custom scraper or vector index.',
      description: 'In this hands-on lab, you will set up a minimal Node.js script using the official @google/genai SDK, enable Google Search grounding, extract source URLs from tool steps, and verify that every factual claim cites a verifiable source.',
      steps: [
        { title: 'Initialize the workspace', detail: 'Create a new directory and install the current @google/genai SDK (avoid deprecated legacy packages).', command: 'mkdir grounded-qa && cd grounded-qa && npm init -y && npm install @google/genai' },
        { title: 'Export your Gemini API key', detail: 'Set your key as an environment variable so it stays out of source control.', command: 'export GEMINI_API_KEY="YOUR_KEY_HERE"' },
        { title: 'Call the Interactions API with Google Search', detail: 'Pass tools: [{ type: "google_search" }] and log both interaction.output_text and the returned google_search_result sources.', command: 'node -e \'import("@google/genai").then(async ({GoogleGenAI})=>{const ai=new GoogleGenAI({});const r=await ai.interactions.create({model:"gemini-helium",input:"Top 3 recent release highlights in WebAssembly?",tools:[{type:"google_search"}]});console.log(r.output_text);})\'' },
        { title: 'Inspect grounding citations & add fallback handling', detail: 'Iterate over r.steps to extract verified URLs, handle HTTP 429 with exponential backoff or key rotation, and render clickable citations.' },
      ],
      takeaways: [
        'Use @google/genai with current model IDs like gemini-helium instead of legacy SDKs.',
        'Search grounding attaches verifiable live citations directly inside response steps.',
        'Always design retry/backoff or key rotation for high-throughput learning workflows.',
      ],
      sources: [{ title: 'Google AI Studio Docs — Google Search Grounding', url: 'https://aistudio.google.com/docs/google-search' }],
    },
    {
      domain: 'AI & LLMs',
      type: 'theoretical',
      difficulty: 'Intermediate',
      estMinutes: 20,
      title: 'How Context Caching vs. RAG vs. Long Context Trade Off in Production',
      summary: 'Analyze latency, cost-per-token, freshness, and recall accuracy across the three dominant LLM grounding architectures.',
      whyNow: 'With million-token context windows becoming cheap and fast, teams increasingly debate when to skip vector databases in favor of prefix caching or hybrid search.',
      description: 'Before provisioning a vector database, you should know how long-context attention, prompt/context caching, and hybrid RAG behave under real traffic. Compare how each handles rapidly changing documentation, multi-hop questions, and strict latency budgets.',
      steps: [
        { title: 'Map the 3 strategies side by side', detail: 'Write a 3-column comparison: (1) Long Context + Caching, (2) Dense + BM25 Hybrid RAG, (3) Live Web Search Grounding. Compare latency, update speed, and infra complexity.' },
        { title: 'Calculate break-even token cost', detail: 'Estimate cost for 10,000 queries/day against a 50K-token product manual with vs. without context caching enabled.' },
        { title: 'Identify failure modes', detail: 'Document one scenario where RAG loses critical cross-document context and one scenario where stuffing the full corpus hurts precision or cost.' },
        { title: 'Write a decision rule', detail: 'Create a 4-line checklist your team can use before choosing a retrieval pattern for any new AI feature.' },
      ],
      takeaways: [
        'Static corpora under ~200K tokens often work best with context caching.',
        'Live or frequently changing data should favor search tools or incremental hybrid indexing.',
        'Measure recall@k and end-to-end latency together—not embedding similarity alone.',
      ],
      sources: [{ title: 'Google AI Studio — Context Caching Guide', url: 'https://aistudio.google.com/docs/caching' }],
    },
    {
      domain: 'Cloud & DevOps',
      type: 'practical',
      difficulty: 'Intermediate',
      estMinutes: 35,
      title: 'Configure Zero-Downtime Blue/Green Traffic Splits on Cloud Run',
      summary: 'Deploy two tagged revisions of a service, smoke-test the candidate URL privately, and shift traffic incrementally.',
      whyNow: 'Modern serverless platforms make instant revision rollbacks and canary percentages effortless without maintaining a separate load balancer fleet.',
      description: 'Learn how to deploy a canary revision with --no-traffic, assign a preview tag URL for automated integration tests, shift 10% -> 50% -> 100% traffic, and roll back in one command if error rates spike.',
      steps: [
        { title: 'Deploy v2 with zero production traffic', detail: 'Push a new revision tagged "canary" without disturbing live users.', command: 'gcloud run deploy my-svc --source . --no-traffic --tag=canary --region=us-east1' },
        { title: 'Smoke-test the tagged canary URL', detail: 'Run curl health checks directly against the canary revision URL printed by gcloud.', command: 'curl -fsS https://canary---my-svc-HASH.a.run.app/healthz' },
        { title: 'Gradually shift traffic 10% -> 100%', detail: 'Monitor HTTP 5xx latency in logs before promoting the revision to full traffic.', command: 'gcloud run services update-traffic my-svc --to-revisions=LATEST=10 --region=us-east1' },
        { title: 'Practice an instant rollback', detail: 'Re-pin 100% traffic to the previous healthy revision to verify rollback speed.' },
      ],
      takeaways: [
        'Always verify candidate revisions via tagged preview URLs before exposing production users.',
        'Revisions are immutable, making rollbacks near-instant and deterministic.',
      ],
      sources: [{ title: 'Cloud Run Rollouts & Traffic Splitting', url: 'https://cloud.google.com/run/docs/rollouts-rollbacks-traffic-migration' }],
    },
    {
      domain: 'Full-Stack Web',
      type: 'practical',
      difficulty: 'Beginner',
      estMinutes: 25,
      title: 'Ship an Offline-First PWA with Network-First HTML Caching',
      summary: 'Configure a Web App Manifest, maskable icons, and a service worker that keeps static assets instant while serving fresh deploys.',
      whyNow: 'Modern mobile browsers treat well-built PWAs as first-class installable apps with home-screen shortcuts, standalone chrome, and instant offline startup.',
      description: 'Walk through the exact caching strategy that prevents the #1 PWA bug—users getting stuck on stale HTML after a deploy—by combining network-first navigation caching with cache-first versioned static assets.',
      steps: [
        { title: 'Create manifest.json with standalone display', detail: 'Define name, short_name, start_url, display: "standalone", theme_color, and 192px/512px maskable icons.' },
        { title: 'Add app shortcuts for thumb-first workflows', detail: 'Register 2 shortcuts (e.g., ?action=refresh and ?view=saved) so long-pressing the app icon jumps straight in.' },
        { title: 'Implement sw.js lifecycle cleanup', detail: 'Delete outdated cache keys during the activate event and call self.clients.claim() so updates take effect cleanly.' },
        { title: 'Verify with DevTools Lighthouse / Application tab', detail: 'Check Manifest validity, Service Worker status, and toggle Offline mode to confirm the app shell still renders.' },
      ],
      takeaways: [
        'Always use network-first for HTML navigations and cache-first for immutable assets.',
        'Bump CACHE_NAME on every release to evict stale bundles cleanly.',
      ],
      sources: [{ title: 'MDN — Progressive Web Apps Guide', url: 'https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps' }],
    },
    {
      domain: 'Cybersecurity',
      type: 'theoretical',
      difficulty: 'Intermediate',
      estMinutes: 20,
      title: 'Defending Against Prompt Injection & Indirect Tool-Use Hijacking',
      summary: 'Understand how untrusted web pages, emails, and RAG chunks can hijack AI agents and how least-privilege sandboxing stops it.',
      whyNow: 'As LLM apps gain access to live search, browsers, GitHub, and cloud CLIs, indirect prompt injection has become the #1 real-world agent security threat.',
      description: 'Trace a realistic indirect prompt injection chain from an untrusted HTML document into an agent tool call, then study layered defenses: data/instruction separation, tool allowlists, human-in-the-loop approvals, and scoped short-lived credentials.',
      steps: [
        { title: 'Trace an attack scenario', detail: 'Sketch how hidden instructions inside a fetched document could trick an agent into exfiltrating env vars via a markdown image or API call.' },
        { title: 'Apply least-privilege boundaries', detail: 'Separate read-only research tools from state-mutating tools and require explicit confirmation for destructive actions.' },
        { title: 'Sanitize & validate tool arguments', detail: 'Enforce strict JSON schemas and domain allowlists outside the LLM—never trust the model to self-enforce security rules.' },
        { title: 'Audit your own API key handling', detail: 'Verify keys are never committed to Git, logged to console, or shipped in public server bundles.' },
      ],
      takeaways: [
        'System prompts are guidance, not hard security boundaries.',
        'Real protection comes from deterministic sandboxing, scoped tokens, and output validation.',
      ],
      sources: [{ title: 'OWASP Top 10 for LLM Applications', url: 'https://genai.owasp.org/llm-top-10/' }],
    },
    {
      domain: 'System Design',
      type: 'theoretical',
      difficulty: 'Advanced',
      estMinutes: 25,
      title: 'Designing Rate Limiters & Multi-Key Rotation with Token Buckets',
      summary: 'Master sliding-window logs, token buckets, exponential backoff with jitter, and circuit-breaker cooldowns for API pools.',
      whyNow: 'AI workloads and third-party APIs enforce strict per-minute token and request quotas, making smart client/gateway throttling essential for uptime.',
      description: 'Dissect how token buckets smooth traffic bursts compared to fixed windows, how jitter avoids thundering-herd retries during 429 storms, and how a healthy key pool rotates around degraded credentials automatically.',
      steps: [
        { title: 'Compare fixed window vs. sliding window vs. token bucket', detail: 'Note the boundary burst flaw in fixed windows and why token buckets allow controlled short spikes.' },
        { title: 'Design a cooldown state machine for API keys', detail: 'Model states: READY -> ACTIVE -> COOLDOWN (on 429) -> HALF_OPEN probe -> READY or INVALID (on 401/403).' },
        { title: 'Add exponential backoff with full jitter', detail: 'Compute sleep = random(0, min(cap, base * 2^attempt)) so concurrent callers desynchronize cleanly.' },
        { title: 'Apply it mentally to this very app', detail: 'Open the API Key Pool modal in Brutal Learn and observe Round-Robin vs. Failover strategy choices.' },
      ],
      takeaways: [
        'Never retry 429 errors instantly in a tight loop—always honor Retry-After or apply jittered backoff.',
        'Separate transient quota exhaustion (cooldown) from permanent credential failure (invalid).',
      ],
      sources: [{ title: 'AWS Architecture Blog — Exponential Backoff and Jitter', url: 'https://aws.amazon.com/blogs/architecture/exponential-backoff-and-jitter/' }],
    },
    {
      domain: 'Kubernetes',
      type: 'practical',
      difficulty: 'Intermediate',
      estMinutes: 30,
      title: 'Debug CrashLoopBackOff with Ephemeral Debug Containers',
      summary: 'Use kubectl debug to inspect minimal distroless pods without rebuilding images or installing SSH/curl in production.',
      whyNow: 'Distroless and scratch container images drastically shrink attack surface—making ephemeral debug containers an essential daily SRE skill.',
      description: 'Learn how to attach a troubleshooting container sharing the target pod network/PID namespace so you can diagnose DNS, TLS, and exit-code failures safely in seconds.',
      steps: [
        { title: 'Inspect previous container logs & events', detail: 'Always check the previous crashed instance before attaching a shell.', command: 'kubectl logs <pod-name> --previous && kubectl describe pod <pod-name>' },
        { title: 'Attach an ephemeral debug container', detail: 'Share the process namespace with the failing container using a lightweight toolkit image.', command: 'kubectl debug -it <pod-name> --image=busybox:1.36 --target=<container-name>' },
        { title: 'Check DNS & upstream TCP reachability', detail: 'Verify CoreDNS resolution and port connectivity from inside the pod network namespace.', command: 'nslookup kubernetes.default.svc.cluster.local' },
        { title: 'Document root cause & harden probes', detail: 'Tune startupProbe vs. readinessProbe so slow-starting apps are not killed prematurely.' },
      ],
      takeaways: [
        'Use distroless images in production and ephemeral containers for live debugging.',
        'Always inspect --previous logs and describe Events first for CrashLoopBackOff.',
      ],
      sources: [{ title: 'Kubernetes Docs — Ephemeral Containers', url: 'https://kubernetes.io/docs/concepts/workloads/pods/ephemeral-containers/' }],
    },
    {
      domain: 'Data & ML',
      type: 'practical',
      difficulty: 'Intermediate',
      estMinutes: 25,
      title: 'Build a Fast Local Dataset Audit with DuckDB SQL',
      summary: 'Query Parquet and CSV datasets directly from disk in milliseconds with zero server setup or pandas memory blowups.',
      whyNow: 'In-process analytical engines like DuckDB let engineers explore multi-gigabyte datasets directly on a laptop without spinning up a cloud warehouse.',
      description: 'Install DuckDB CLI, profile schema types, detect nulls/outliers, and compute summary percentiles straight over raw CSV or Parquet files.',
      steps: [
        { title: 'Run DuckDB in-memory against a sample file', detail: 'DuckDB queries local CSV, JSON, and Parquet natively using standard SQL.', command: 'duckdb -c "SUMMARIZE SELECT * FROM read_csv_auto(\'data.csv\');"' },
        { title: 'Find duplicate keys & null rates', detail: 'Write a quick GROUP BY HAVING COUNT(*) > 1 check before feeding any dataset into a model or dashboard.' },
        { title: 'Export cleaned output as compressed Parquet', detail: 'Convert bloated CSVs to typed columnar Parquet for 5-10x faster downstream reads.', command: 'duckdb -c "COPY (SELECT DISTINCT * FROM read_csv_auto(\'data.csv\')) TO \'clean.parquet\' (FORMAT PARQUET);"' },
        { title: 'Note one insight in your Task Notes', detail: 'Record the size reduction ratio and query latency difference.' },
      ],
      takeaways: [
        'SUMMARIZE gives instant min, max, percentiles, unique counts, and null ratios in one query.',
        'Converting raw CSV to Parquet early saves massive time and memory across ML pipelines.',
      ],
      sources: [{ title: 'DuckDB Official Documentation', url: 'https://duckdb.org/docs/' }],
    },
    {
      domain: 'Rust & Go',
      type: 'theoretical',
      difficulty: 'Intermediate',
      estMinutes: 20,
      title: 'Structured Concurrency: Go errgroup vs. Rust Tokio JoinSet',
      summary: 'Compare cancellation propagation, error handling, and memory overhead between Go goroutines and Rust async tasks.',
      whyNow: 'Modern backend services fan out dozens of I/O calls per request; leaking orphaned goroutines or futures silently drains memory and API quota.',
      description: 'Walk through how structured concurrency ties child task lifetimes to a parent scope so one failed request cancels sibling work immediately and deterministically.',
      steps: [
        { title: 'Sketch a fan-out scenario', detail: 'Imagine querying 4 downstream APIs in parallel with a 500ms global deadline.' },
        { title: 'Trace Go errgroup.WithContext', detail: 'When task #2 returns an error, the derived context cancels immediately—if tasks respect ctx.Done().' },
        { title: 'Trace Rust tokio::task::JoinSet', detail: 'Dropping a JoinSet aborts pending tasks automatically, making cancellation explicit at scope exit.' },
        { title: 'Compare error handling ergonomics', detail: 'Write down when you want fail-fast cancellation vs. partial best-effort results.' },
      ],
      takeaways: [
        'Never spawn fire-and-forget background tasks inside request handlers without a cancellation handle.',
        'Pass context/cancellation tokens through every network call and respect them promptly.',
      ],
      sources: [{ title: 'Go x/sync/errgroup Package Docs', url: 'https://pkg.go.dev/golang.org/x/sync/errgroup' }],
    },
    {
      domain: 'Mobile Dev',
      type: 'practical',
      difficulty: 'Beginner',
      estMinutes: 20,
      title: 'Fix Mobile Viewport Overflow & Safe-Area Inset Bugs',
      summary: 'Master 100dvh, env(safe-area-inset-*), min-width: 0 on flex children, and 16px input rules to eliminate awkward mobile glitches.',
      whyNow: 'Notches, dynamic browser address bars, and gesture bars make classic 100vh and rigid flexbars clip or jump across modern iOS and Android devices.',
      description: 'Audit any responsive web app for the four most common mobile CSS bugs and fix them permanently using modern viewport units and safe-area insets.',
      steps: [
        { title: 'Replace 100vh with 100dvh', detail: 'Prevent bottom buttons from disappearing behind mobile Safari/Chrome toolbars.' },
        { title: 'Add min-width: 0 to flex text/search containers', detail: 'Stops long placeholders or inputs from forcing icon buttons off the right edge of the viewport.' },
        { title: 'Set font-size: 16px on mobile inputs', detail: 'Eliminates jarring iOS Safari auto-zoom whenever a user taps a search box or textarea.' },
        { title: 'Pad fixed bottom docks with env(safe-area-inset-bottom)', detail: 'Combine with viewport-fit=cover so bottom bars never collide with the home indicator.' },
      ],
      takeaways: [
        'Flex items default to min-width: auto—always set min-width: 0 when they must shrink.',
        'Test at 390px and 360px widths with touch controls always visible (no hover-only actions).',
      ],
      sources: [{ title: 'MDN — CSS Viewport Units (dvh)', url: 'https://developer.mozilla.org/en-US/docs/Web/CSS/length#relative_length_units_based_on_viewport' }],
    },
  ];

  function uid(prefix = 't') {
    return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;
  }

  function createDefaultState() {
    const seed = cloneTaskFromTemplate(STARTER_TASKS[0]);
    return {
      domains: [...DEFAULT_DOMAINS],
      activeDomain: DEFAULT_DOMAINS[0],
      taskType: 'mix', // 'mix' | 'theoretical' | 'practical'
      difficulty: 'Intermediate',
      theme: 'light',
      sidebarCollapsed: false,
      // Gemini rotating key pool
      apiKeys: [], // { id, key, requests, errors, cooldownUntil, lastUsed, lastError }
      rotationStrategy: 'round-robin', // 'round-robin' | 'failover'
      roundRobinIndex: 0,
      model: 'gemini-helium',
      useGrounding: true,
      // Learning records
      currentTaskId: seed.id,
      tasks: [seed],
      streak: { count: 1, lastDate: new Date().toDateString() },
    };
  }

  function cloneTaskFromTemplate(tpl) {
    return {
      id: uid(),
      domain: tpl.domain,
      type: tpl.type,
      difficulty: tpl.difficulty,
      estMinutes: tpl.estMinutes || 25,
      title: tpl.title,
      summary: tpl.summary,
      whyNow: tpl.whyNow,
      description: tpl.description,
      steps: (tpl.steps || []).map((s) => ({
        title: s.title,
        detail: s.detail,
        command: s.command || '',
        done: false,
      })),
      takeaways: [...(tpl.takeaways || [])],
      sources: [...(tpl.sources || [])],
      saved: false,
      completed: false,
      notes: '',
      sourceMode: 'starter', // 'starter' | 'gemini'
      modelUsed: null,
      generatedAt: Date.now(),
    };
  }

  let state = loadState();
  let activeNav = 'learn'; // 'learn' | 'history' | 'saved' | 'completed' | 'domain:<name>'
  let searchQuery = '';
  let isGenerating = false;
  let confirmCallback = null;

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return createDefaultState();
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed.domains) || !parsed.domains.length) parsed.domains = [...DEFAULT_DOMAINS];
      if (!Array.isArray(parsed.apiKeys)) parsed.apiKeys = [];
      if (!Array.isArray(parsed.tasks)) parsed.tasks = [];
      if (!parsed.model || /gemini-2\.5|gemini-2\.0|gemini-1\.5/.test(parsed.model)) {
        parsed.model = 'gemini-helium';
      }
      if (!parsed.rotationStrategy) parsed.rotationStrategy = 'round-robin';
      if (typeof parsed.useGrounding !== 'boolean') parsed.useGrounding = true;
      if (!parsed.streak) parsed.streak = { count: 1, lastDate: new Date().toDateString() };
      return parsed;
    } catch {
      return createDefaultState();
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      showToast('Storage almost full — export a JSON backup and clear old history.');
    }
  }

  // ===== DOM SHORTCUTS =====
  const $ = (id) => document.getElementById(id);
  const els = {
    sidebar: $('sidebar'),
    mobileBackdrop: $('mobile-backdrop'),
    sidebarDomains: $('sidebar-domains'),
    domainStrip: $('domain-strip'),
    searchInput: $('search-input'),
    searchClearBtn: $('search-clear-btn'),
    difficultySelect: $('difficulty-select'),
    refreshTaskBtn: $('refresh-task-btn'),
    refreshIcon: $('refresh-icon'),
    refreshBtnLabel: $('refresh-btn-label'),
    mobRefreshBtn: $('mob-refresh-btn'),
    learnControls: $('learn-controls'),
    starterBanner: $('starter-banner'),
    learnStage: $('learn-stage'),
    viewHeader: $('view-header'),
    viewTitle: $('view-title'),
    viewCountBadge: $('view-count-badge'),
    taskListSection: $('task-list-section'),
    taskListGrid: $('task-list-grid'),
    emptyState: $('empty-state'),
    emptyTitle: $('empty-title'),
    emptyDesc: $('empty-desc'),
    keysStatusPill: $('keys-status-pill'),
    keysModal: $('keys-modal'),
    newKeysInput: $('new-keys-input'),
    rotationStrategy: $('rotation-strategy'),
    geminiModelSelect: $('gemini-model-select'),
    groundingToggle: $('grounding-toggle'),
    keysList: $('keys-list'),
    modalKeyCount: $('modal-key-count'),
    domainModal: $('domain-modal'),
    newDomainInput: $('new-domain-input'),
    confirmModal: $('confirm-modal'),
    confirmTitle: $('confirm-title'),
    confirmMessage: $('confirm-message'),
    confirmOkBtn: $('confirm-ok-btn'),
    importJsonInput: $('import-json-input'),
    popoverMount: $('popover-mount'),
    toastContainer: $('toast-container'),
  };

  // ===== HELPERS =====
  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function maskKey(key) {
    if (!key || key.length < 10) return '••••••••';
    return `${key.slice(0, 5)}••••${key.slice(-4)}`;
  }

  function formatDateShort(ts) {
    return new Date(ts).toLocaleDateString([], { month: 'short', day: 'numeric', year: 'numeric' });
  }

  function getTaskById(id) {
    return state.tasks.find((t) => t.id === id) || null;
  }

  function applyTheme() {
    document.documentElement.classList.toggle('dark', state.theme === 'dark');
    const icon = $('theme-toggle-icon');
    if (state.theme === 'dark') {
      icon.innerHTML = '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>';
    } else {
      icon.innerHTML = '<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z"/>';
    }
  }

  function showToast(msg, duration = 3800) {
    const el = document.createElement('div');
    el.className = 'toast';
    el.textContent = msg;
    els.toastContainer.appendChild(el);
    setTimeout(() => { if (el.isConnected) el.remove(); }, duration);
  }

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
    if (left + popRect.width > window.innerWidth - 12) left = Math.max(12, window.innerWidth - popRect.width - 12);
    if (top + popRect.height > window.innerHeight - 12) top = Math.max(12, rect.top - popRect.height - 6);
    pop.style.left = `${left}px`;
    pop.style.top = `${top}px`;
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

  // ===== ROTATING GEMINI API KEY ENGINE =====
  function getAvailableKeys() {
    const now = Date.now();
    return state.apiKeys.filter((k) => !k.invalid && (!k.cooldownUntil || k.cooldownUntil <= now));
  }

  function pickOrderedKeys() {
    const available = getAvailableKeys();
    if (available.length === 0) return [];
    const ordered = [];
    const startIdx = state.rotationStrategy === 'round-robin'
      ? state.roundRobinIndex % available.length
      : 0;
    for (let i = 0; i < available.length; i++) {
      ordered.push(available[(startIdx + i) % available.length]);
    }
    return ordered;
  }

  function buildPrompt(domain, taskType, difficulty, avoidTitles) {
    const todayStr = new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
    const typeRule = taskType === 'mix'
      ? 'Pick either "theoretical" OR "practical" (prefer alternating from the most recent task).'
      : `MUST be strictly "${taskType}".`;
    const avoidBlock = avoidTitles.length
      ? `\nDO NOT repeat or closely resemble any of these previous tasks:\n- ${avoidTitles.slice(0, 12).join('\n- ')}\n`
      : '';

    return `You are an elite technical mentor generating ONE fresh self-learning task as of ${todayStr}.
Domain: ${domain}
Difficulty: ${difficulty}
Type requirement: ${typeRule}
${avoidBlock}
Use Google Search grounding so every concept, version, CLI flag, tool, and recommendation reflects CURRENT, TILL-DATE updates and news up to ${todayStr}.

Return ONLY a valid JSON object (no markdown fences, no commentary outside JSON) with this exact schema:
{
  "title": "Sharp, specific task title (max 85 chars)",
  "type": "theoretical" or "practical",
  "estMinutes": integer between 15 and 60,
  "summary": "1-2 crisp sentences explaining what the learner will accomplish",
  "whyNow": "1-2 sentences tying this task to recent releases, updates, or current industry relevance as of ${todayStr}",
  "description": "Clear, thorough multi-sentence technical explanation of the task, architecture, or concept",
  "steps": [
    {
      "title": "Actionable step title",
      "detail": "Exact explanation of what to configure, verify, or study in this step",
      "command": "Optional shell command, config snippet, or short code example (empty string if none)"
    }
  ],
  "takeaways": ["3 to 4 crisp takeaways / verification outcomes"]
}
Provide 4 to 6 concrete, well-ordered steps.`;
  }

  function extractJsonObject(rawText) {
    let cleaned = String(rawText || '').trim();
    cleaned = cleaned.replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/i, '').trim();
    try {
      return JSON.parse(cleaned);
    } catch {
      const start = cleaned.indexOf('{');
      const end = cleaned.lastIndexOf('}');
      if (start !== -1 && end > start) {
        return JSON.parse(cleaned.slice(start, end + 1));
      }
      throw new Error('Could not parse JSON task from Gemini response.');
    }
  }

  function extractSourcesFromSteps(steps) {
    const seen = new Set();
    const sources = [];
    (steps || []).forEach((st) => {
      if (st.type === 'google_search_result' && Array.isArray(st.result)) {
        st.result.forEach((item) => {
          const url = item.url || item.uri;
          if (!url || seen.has(url)) return;
          seen.add(url);
          sources.push({
            title: item.title || new URL(url).hostname,
            url,
          });
        });
      }
      if (st.type === 'model_output' && Array.isArray(st.content)) {
        st.content.forEach((c) => {
          (c.annotations || []).forEach((ann) => {
            const url = ann.source || ann.url || ann.uri;
            if (url && /^https?:\/\//i.test(url) && !seen.has(url)) {
              seen.add(url);
              sources.push({ title: ann.title || url, url });
            }
          });
        });
      }
    });
    return sources.slice(0, 6);
  }

  async function callGeminiWithKey(keyEntry, promptText) {
    const body = {
      model: state.model || 'gemini-helium',
      input: promptText,
      store: false,
    };
    if (state.useGrounding) {
      body.tools = [{ type: 'google_search' }];
    }

    const res = await fetch('https://generativelanguage.googleapis.com/v1beta/interactions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-goog-api-key': keyEntry.key,
      },
      body: JSON.stringify(body),
    });

    if (!res.ok) {
      const errText = await res.text().catch(() => '');
      const err = new Error(`HTTP ${res.status}: ${errText.slice(0, 180) || res.statusText}`);
      err.status = res.status;
      throw err;
    }
    return res.json();
  }

  async function generateTaskWithRotation(domain, taskType, difficulty) {
    const orderedKeys = pickOrderedKeys();
    if (orderedKeys.length === 0) {
      return generateFromStarterLibrary(domain, taskType, difficulty);
    }

    const avoidTitles = state.tasks
      .filter((t) => t.domain.toLowerCase() === domain.toLowerCase())
      .map((t) => t.title);
    const promptText = buildPrompt(domain, taskType, difficulty, avoidTitles);

    let lastErr = null;
    for (let i = 0; i < orderedKeys.length; i++) {
      const keyEntry = orderedKeys[i];
      try {
        keyEntry.requests = (keyEntry.requests || 0) + 1;
        keyEntry.lastUsed = Date.now();
        keyEntry.lastError = '';
        if (state.rotationStrategy === 'round-robin') {
          state.roundRobinIndex = (state.roundRobinIndex + 1) % Math.max(1, state.apiKeys.length);
        }
        saveState();

        const data = await callGeminiWithKey(keyEntry, promptText);
        const textParts = [];
        (data.steps || []).forEach((st) => {
          if (st.type === 'model_output' && Array.isArray(st.content)) {
            st.content.forEach((c) => {
              if (c.type === 'text' && c.text) textParts.push(c.text);
            });
          }
        });
        const outputText = textParts.join('\n').trim() || data.output_text || '';
        const parsed = extractJsonObject(outputText);
        const sources = extractSourcesFromSteps(data.steps || []);

        const task = {
          id: uid(),
          domain,
          type: parsed.type === 'theoretical' ? 'theoretical' : 'practical',
          difficulty,
          estMinutes: Number(parsed.estMinutes) || 25,
          title: String(parsed.title || `${domain} Task`),
          summary: String(parsed.summary || ''),
          whyNow: String(parsed.whyNow || ''),
          description: String(parsed.description || ''),
          steps: Array.isArray(parsed.steps)
            ? parsed.steps.map((s) => ({
                title: String(s.title || 'Step'),
                detail: String(s.detail || ''),
                command: s.command ? String(s.command) : '',
                done: false,
              }))
            : [],
          takeaways: Array.isArray(parsed.takeaways) ? parsed.takeaways.map(String) : [],
          sources,
          saved: false,
          completed: false,
          notes: '',
          sourceMode: 'gemini',
          modelUsed: state.model,
          keyLabel: maskKey(keyEntry.key),
          generatedAt: Date.now(),
        };
        saveState();
        return task;
      } catch (err) {
        lastErr = err;
        keyEntry.errors = (keyEntry.errors || 0) + 1;
        keyEntry.lastError = err.message || 'Request failed';
        if (err.status === 429 || err.status === 503) {
          keyEntry.cooldownUntil = Date.now() + 60 * 1000;
          showToast(`Rate limit on ${maskKey(keyEntry.key)} — rotating to next key...`);
        } else if (err.status === 401 || err.status === 403) {
          keyEntry.invalid = true;
          showToast(`Key ${maskKey(keyEntry.key)} rejected (${err.status}) — rotating...`);
        }
        saveState();
        renderKeysModal();
      }
    }

    throw lastErr || new Error('All configured Gemini API keys are cooling down or failed.');
  }

  function generateFromStarterLibrary(domain, taskType, difficulty) {
    const seenTitles = new Set(state.tasks.map((t) => t.title));
    let candidates = STARTER_TASKS.filter((t) => t.domain === domain);
    if (taskType !== 'mix') {
      const typed = candidates.filter((t) => t.type === taskType);
      if (typed.length) candidates = typed;
    }
    let unseen = candidates.filter((t) => !seenTitles.has(t.title));
    if (unseen.length === 0) {
      // Fall back to other domains with matching type if starter pool exhausted
      let pool = taskType === 'mix' ? STARTER_TASKS : STARTER_TASKS.filter((t) => t.type === taskType);
      unseen = pool.filter((t) => !seenTitles.has(t.title));
      if (unseen.length === 0) unseen = candidates.length ? candidates : STARTER_TASKS;
    }
    const chosen = unseen[Math.floor(Math.random() * unseen.length)];
    const cloned = cloneTaskFromTemplate(chosen);
    cloned.domain = domain;
    cloned.difficulty = difficulty;
    if (taskType !== 'mix') cloned.type = taskType;
    return cloned;
  }

  async function refreshCurrentTask() {
    if (isGenerating) return;
    isGenerating = true;
    activeNav = 'learn';
    setGeneratingUI(true);
    renderLoadingSkeleton();

    try {
      const newTask = await generateTaskWithRotation(state.activeDomain, state.taskType, state.difficulty);
      state.tasks.unshift(newTask);
      if (state.tasks.length > 100) state.tasks = state.tasks.slice(0, 100);
      state.currentTaskId = newTask.id;
      saveState();
      showToast(newTask.sourceMode === 'gemini'
        ? `Generated live task via ${newTask.keyLabel}`
        : 'New starter task loaded — add Gemini keys for live updates!');
    } catch (err) {
      showToast(`Generation failed: ${err.message}`, 5200);
    } finally {
      isGenerating = false;
      setGeneratingUI(false);
      renderAll();
    }
  }

  function setGeneratingUI(busy) {
    els.refreshIcon.classList.toggle('spin', busy);
    els.refreshBtnLabel.textContent = busy ? 'Generating...' : 'Refresh Task';
    els.refreshTaskBtn.disabled = busy;
    els.mobRefreshBtn.disabled = busy;
  }

  function renderLoadingSkeleton() {
    els.learnStage.classList.remove('hidden');
    els.taskListSection.classList.add('hidden');
    els.viewHeader.classList.add('hidden');
    els.emptyState.classList.add('hidden');
    els.learnStage.innerHTML = `
      <div class="hero-task-card">
        <div class="window-chrome">
          <span>GENERATING_${escapeHtml(state.activeDomain.toUpperCase().replace(/[^A-Z0-9]+/g, '_'))}.LEARN</span>
          <span class="window-dots"><span class="window-dot dot-min"></span><span class="window-dot dot-max"></span><span class="window-dot dot-close"></span></span>
        </div>
        <div class="hero-task-body">
          <div style="display:flex;gap:8px;">
            <div class="skeleton-block" style="width:100px;height:24px;border-radius:999px;"></div>
            <div class="skeleton-block" style="width:110px;height:24px;border-radius:999px;"></div>
          </div>
          <div class="skeleton-block" style="width:82%;height:34px;"></div>
          <div class="skeleton-block" style="width:100%;height:18px;"></div>
          <div class="skeleton-block" style="width:94%;height:84px;border-radius:12px;"></div>
          <div class="skeleton-block" style="width:100%;height:56px;border-radius:10px;"></div>
          <div class="skeleton-block" style="width:100%;height:56px;border-radius:10px;"></div>
          <div style="font-family:var(--font-mono);font-size:12px;font-weight:700;color:var(--ink-subtle);">
            ${state.apiKeys.length ? `Querying ${escapeHtml(state.model)}${state.useGrounding ? ' with live Google Search grounding' : ''}...` : 'Picking a fresh starter task...'}
          </div>
        </div>
      </div>
    `;
  }

  // ===== RENDERING =====
  function renderAll() {
    renderHeaderAndStats();
    renderDomains();
    renderControls();
    if (activeNav === 'learn') {
      els.learnControls.classList.remove('hidden');
      els.learnStage.classList.remove('hidden');
      els.viewHeader.classList.add('hidden');
      els.taskListSection.classList.add('hidden');
      els.emptyState.classList.add('hidden');
      renderHeroTask();
    } else {
      els.learnControls.classList.toggle('hidden', !activeNav.startsWith('domain:'));
      els.learnStage.classList.add('hidden');
      renderTaskListView();
    }
  }

  function renderHeaderAndStats() {
    const healthyKeys = getAvailableKeys().length;
    const totalKeys = state.apiKeys.length;
    els.keysStatusPill.textContent = totalKeys ? `${healthyKeys}/${totalKeys} KEYS` : 'ADD KEYS';
    els.starterBanner.classList.toggle('hidden', totalKeys > 0 || activeNav !== 'learn');

    const completedCount = state.tasks.filter((t) => t.completed).length;
    const savedCount = state.tasks.filter((t) => t.saved).length;

    $('count-history').textContent = state.tasks.length;
    $('count-saved').textContent = savedCount;
    $('count-completed').textContent = completedCount;
    $('count-keys').textContent = totalKeys;

    $('stat-completed').textContent = completedCount;
    $('stat-streak').textContent = `${state.streak.count}d`;
    $('stat-keys').textContent = `${healthyKeys}/${totalKeys}`;
    $('stat-model').textContent = (state.model || 'helium').replace('gemini-', '').toUpperCase().slice(0, 10);

    document.querySelectorAll('.sidebar .nav-item[data-nav]').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.nav === activeNav);
    });
  }

  function renderDomains() {
    // Horizontal domain chip strip
    els.domainStrip.innerHTML = '';
    state.domains.forEach((dom) => {
      const chip = document.createElement('button');
      chip.type = 'button';
      chip.className = 'domain-chip' + (state.activeDomain === dom ? ' active' : '');
      chip.textContent = dom;
      chip.setAttribute('role', 'tab');
      chip.setAttribute('aria-selected', state.activeDomain === dom ? 'true' : 'false');
      chip.addEventListener('click', () => {
        state.activeDomain = dom;
        saveState();
        if (activeNav.startsWith('domain:')) activeNav = `domain:${dom}`;
        renderAll();
      });
      els.domainStrip.appendChild(chip);
    });

    // Sidebar domains list
    els.sidebarDomains.innerHTML = '';
    state.domains.forEach((dom) => {
      const count = state.tasks.filter((t) => t.domain === dom).length;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'nav-item' + (activeNav === `domain:${dom}` ? ' active' : '');
      btn.dataset.nav = `domain:${dom}`;
      btn.innerHTML = `
        <span class="nav-icon"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/></svg></span>
        <span class="nav-label">${escapeHtml(dom)}</span>
        <span class="nav-count">${count}</span>
      `;
      btn.addEventListener('click', () => {
        state.activeDomain = dom;
        saveState();
        switchNav(`domain:${dom}`);
      });
      els.sidebarDomains.appendChild(btn);
    });
  }

  function renderControls() {
    document.querySelectorAll('.seg-btn[data-tasktype]').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.tasktype === state.taskType);
    });
    els.difficultySelect.value = state.difficulty;
  }

  function renderHeroTask() {
    const task = getTaskById(state.currentTaskId) || state.tasks[0];
    if (!task) {
      els.learnStage.innerHTML = '';
      els.emptyState.classList.remove('hidden');
      return;
    }

    const totalSteps = (task.steps || []).length;
    const doneSteps = (task.steps || []).filter((s) => s.done).length;
    const pct = totalSteps ? Math.round((doneSteps / totalSteps) * 100) : 0;

    const card = document.createElement('article');
    card.className = 'hero-task-card';
    card.innerHTML = `
      <div class="window-chrome">
        <span>${task.type === 'practical' ? 'PRACTICAL_LAB.LEARN' : 'THEORY_BRIEF.LEARN'}</span>
        <span class="window-dots"><span class="window-dot dot-min"></span><span class="window-dot dot-max"></span><span class="window-dot dot-close"></span></span>
      </div>
      <div class="hero-task-body">
        <div class="hero-badges">
          <span class="task-badge">${escapeHtml(task.domain)}</span>
          <span class="task-badge type-${escapeHtml(task.type)}">${escapeHtml(task.type)}</span>
          <span class="task-badge">${escapeHtml(task.difficulty)}</span>
          <span class="task-badge">${task.estMinutes} min</span>
          <span class="task-badge ${task.sourceMode === 'gemini' ? 'live-badge' : ''}">${task.sourceMode === 'gemini' ? 'LIVE GROUNDED' : 'STARTER'}</span>
        </div>

        <h1 class="hero-task-title">${escapeHtml(task.title)}</h1>
        <p class="hero-task-summary">${escapeHtml(task.summary)}</p>

        ${task.whyNow ? `
        <div class="task-callout">
          <h2 class="task-section-title">Why It Matters Right Now</h2>
          <p class="task-description">${escapeHtml(task.whyNow)}</p>
        </div>` : ''}

        <div>
          <h2 class="task-section-title">Description</h2>
          <p class="task-description">${escapeHtml(task.description)}</p>
        </div>

        <div>
          <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:8px;">
            <h2 class="task-section-title" style="margin:0;">Step-by-Step Guide &amp; Configuration</h2>
            <span style="font-family:var(--font-mono);font-size:11px;font-weight:700;color:var(--ink-subtle);">${doneSteps}/${totalSteps} (${pct}%)</span>
          </div>
          <div class="checklist-progress" style="margin-bottom:12px;">
            <div class="checklist-progress-bar" style="width:${pct}%;"></div>
          </div>
          <div class="steps-list" id="hero-steps-list"></div>
        </div>

        ${task.takeaways && task.takeaways.length ? `
        <div class="task-callout">
          <h2 class="task-section-title">Key Takeaways</h2>
          <ul class="takeaways-list">
            ${task.takeaways.map((t) => `<li>${escapeHtml(t)}</li>`).join('')}
          </ul>
        </div>` : ''}

        ${task.sources && task.sources.length ? `
        <div>
          <h2 class="task-section-title">Sources &amp; Till-Date References</h2>
          <div class="sources-grid">
            ${task.sources.map((s) => `<a class="source-chip" href="${escapeHtml(s.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(s.title)}</a>`).join('')}
          </div>
        </div>` : ''}

        <div>
          <h2 class="task-section-title">Personal Learning Notes</h2>
          <textarea id="task-notes-input" class="brutal-input" rows="3" placeholder="Jot down commands, observations, or follow-up questions...">${escapeHtml(task.notes || '')}</textarea>
        </div>
      </div>

      <div class="hero-footer">
        <div class="hero-footer-left">
          <span style="font-family:var(--font-mono);font-size:11px;font-weight:700;color:var(--ink-subtle);">
            ${escapeHtml(formatDateShort(task.generatedAt))}${task.modelUsed ? ` · ${escapeHtml(task.modelUsed)}` : ''}
          </span>
        </div>
        <div class="hero-footer-right">
          <button id="hero-save-btn" class="brutal-btn ${task.saved ? 'brutal-btn-cyan' : ''}" type="button">${task.saved ? 'Saved' : 'Save Task'}</button>
          <button id="hero-complete-btn" class="brutal-btn ${task.completed ? 'brutal-btn-lime' : 'brutal-btn-primary'}" type="button">${task.completed ? 'Completed' : 'Mark Complete'}</button>
          <button id="hero-next-btn" class="brutal-btn brutal-btn-pink" type="button">Next Task</button>
        </div>
      </div>
    `;

    // Wire interactive steps & copy buttons
    const stepsContainer = card.querySelector('#hero-steps-list');
    (task.steps || []).forEach((step) => {
      const row = document.createElement('div');
      row.className = 'step-item' + (step.done ? ' done' : '');

      const cb = document.createElement('input');
      cb.type = 'checkbox';
      cb.className = 'checklist-checkbox';
      cb.checked = Boolean(step.done);
      cb.style.marginTop = '2px';
      cb.addEventListener('change', () => {
        step.done = cb.checked;
        saveState();
        renderHeroTask();
      });

      const content = document.createElement('div');
      content.className = 'step-content';
      content.innerHTML = `
        <div class="step-title">${escapeHtml(step.title)}</div>
        <div class="step-detail">${escapeHtml(step.detail)}</div>
      `;

      if (step.command) {
        const codeWrap = document.createElement('div');
        codeWrap.className = 'code-block-wrap';
        codeWrap.innerHTML = `
          <div class="code-block-bar">
            <span>CMD / CONFIG</span>
            <button type="button" class="brutal-btn" style="padding:2px 8px;font-size:10.5px;box-shadow:none;">Copy</button>
          </div>
          <pre class="code-block-pre"><code>${escapeHtml(step.command)}</code></pre>
        `;
        codeWrap.querySelector('button').addEventListener('click', () => {
          navigator.clipboard?.writeText(step.command).then(() => showToast('Copied to clipboard'));
        });
        content.appendChild(codeWrap);
      }

      row.appendChild(cb);
      row.appendChild(content);
      stepsContainer.appendChild(row);
    });

    // Notes autosave
    card.querySelector('#task-notes-input').addEventListener('input', (e) => {
      task.notes = e.target.value;
      saveState();
    });

    // Footer buttons
    card.querySelector('#hero-save-btn').addEventListener('click', () => {
      task.saved = !task.saved;
      saveState();
      renderAll();
      showToast(task.saved ? 'Task bookmarked' : 'Removed from Saved');
    });

    card.querySelector('#hero-complete-btn').addEventListener('click', () => {
      task.completed = !task.completed;
      if (task.completed) updateStreak();
      saveState();
      renderAll();
      showToast(task.completed ? 'Nice work! Task marked complete.' : 'Marked incomplete');
    });

    card.querySelector('#hero-next-btn').addEventListener('click', () => refreshCurrentTask());

    els.learnStage.innerHTML = '';
    els.learnStage.appendChild(card);
  }

  function updateStreak() {
    const today = new Date().toDateString();
    if (state.streak.lastDate === today) return;
    const yesterday = new Date(Date.now() - 86400000).toDateString();
    state.streak.count = state.streak.lastDate === yesterday ? state.streak.count + 1 : 1;
    state.streak.lastDate = today;
  }

  function renderTaskListView() {
    const q = searchQuery.trim().toLowerCase();
    const list = state.tasks.filter((t) => {
      if (activeNav === 'saved' && !t.saved) return false;
      if (activeNav === 'completed' && !t.completed) return false;
      if (activeNav.startsWith('domain:') && t.domain !== activeNav.slice(7)) return false;
      if (q) {
        const hay = `${t.title} ${t.domain} ${t.summary} ${t.description} ${t.type} ${(t.steps || []).map((s) => s.title).join(' ')}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    els.viewHeader.classList.remove('hidden');
    const titleMap = { history: 'Task History', saved: 'Saved Tasks', completed: 'Completed Tasks' };
    els.viewTitle.textContent = activeNav.startsWith('domain:') ? activeNav.slice(7) : (titleMap[activeNav] || 'Tasks');
    els.viewCountBadge.textContent = `${list.length} ${list.length === 1 ? 'task' : 'tasks'}`;

    els.taskListGrid.innerHTML = '';
    if (list.length === 0) {
      els.taskListSection.classList.add('hidden');
      els.emptyState.classList.remove('hidden');
      els.emptyTitle.textContent = q ? 'No matching tasks' : 'Nothing here yet';
      els.emptyDesc.textContent = q ? 'Try a different search keyword.' : 'Generate a fresh task in Learn Now to build your library.';
      return;
    }

    els.emptyState.classList.add('hidden');
    els.taskListSection.classList.remove('hidden');
    list.forEach((t, idx) => {
      const done = (t.steps || []).filter((s) => s.done).length;
      const total = (t.steps || []).length;
      const card = document.createElement('article');
      card.className = 'task-summary-card';
      card.style.setProperty('--i', Math.min(idx, 12));
      card.innerHTML = `
        <div class="hero-badges">
          <span class="task-badge">${escapeHtml(t.domain)}</span>
          <span class="task-badge type-${escapeHtml(t.type)}">${escapeHtml(t.type)}</span>
          ${t.completed ? '<span class="task-badge live-badge">DONE</span>' : ''}
        </div>
        <h3 class="task-summary-title">${escapeHtml(t.title)}</h3>
        <p class="task-summary-desc">${escapeHtml(t.summary || t.description)}</p>
        <div style="display:flex;justify-content:space-between;align-items:center;font-family:var(--font-mono);font-size:11px;font-weight:700;color:var(--ink-subtle);margin-top:auto;">
          <span>${done}/${total} steps</span>
          <span>${escapeHtml(formatDateShort(t.generatedAt))}</span>
        </div>
      `;
      card.addEventListener('click', () => {
        state.currentTaskId = t.id;
        state.activeDomain = t.domain;
        saveState();
        switchNav('learn');
      });
      els.taskListGrid.appendChild(card);
    });
  }

  function switchNav(nav) {
    activeNav = nav;
    els.sidebar.classList.remove('mobile-open');
    els.mobileBackdrop.classList.add('hidden');
    closePopovers();
    renderAll();
  }

  // ===== API KEY POOL MODAL =====
  function openKeysModal() {
    els.rotationStrategy.value = state.rotationStrategy;
    els.geminiModelSelect.value = state.model;
    els.groundingToggle.checked = state.useGrounding;
    renderKeysModal();
    els.keysModal.classList.remove('hidden');
  }

  function renderKeysModal() {
    els.modalKeyCount.textContent = state.apiKeys.length;
    els.keysList.innerHTML = '';
    if (state.apiKeys.length === 0) {
      els.keysList.innerHTML = '<p style="font-size:13px;color:var(--ink-subtle);margin:4px 0;">No keys added yet. Paste one or more Gemini API keys above to unlock live till-date tasks.</p>';
      return;
    }

    const now = Date.now();
    state.apiKeys.forEach((k) => {
      const cooling = k.cooldownUntil && k.cooldownUntil > now;
      const secsLeft = cooling ? Math.ceil((k.cooldownUntil - now) / 1000) : 0;
      const statusText = k.invalid ? 'INVALID' : (cooling ? `COOLDOWN ${secsLeft}s` : 'READY');
      const statusCls = k.invalid ? 'key-status-error' : (cooling ? 'key-status-cooldown' : 'key-status-ready');

      const row = document.createElement('div');
      row.className = 'key-row';
      row.innerHTML = `
        <div class="key-row-info">
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
            <span class="key-masked">${escapeHtml(maskKey(k.key))}</span>
            <span class="key-status-badge ${statusCls}">${statusText}</span>
          </div>
          <span class="key-meta">${k.requests || 0} req · ${k.errors || 0} err${k.lastError ? ` · ${escapeHtml(k.lastError.slice(0, 48))}` : ''}</span>
        </div>
        <div style="display:flex;gap:6px;">
          <button type="button" class="brutal-btn" data-act="test" style="padding:5px 10px;font-size:11px;">Test</button>
          <button type="button" class="brutal-btn brutal-btn-pink" data-act="remove" style="padding:5px 10px;font-size:11px;">Remove</button>
        </div>
      `;
      row.querySelector('[data-act="test"]').addEventListener('click', async () => {
        showToast(`Testing ${maskKey(k.key)}...`);
        try {
          await callGeminiWithKey(k, 'Reply with just OK.');
          k.invalid = false;
          k.cooldownUntil = 0;
          k.lastError = '';
          saveState();
          renderKeysModal();
          renderHeaderAndStats();
          showToast(`${maskKey(k.key)} is valid & ready!`);
        } catch (err) {
          k.errors = (k.errors || 0) + 1;
          k.lastError = err.message;
          if (err.status === 401 || err.status === 403) k.invalid = true;
          if (err.status === 429) k.cooldownUntil = Date.now() + 60000;
          saveState();
          renderKeysModal();
          showToast(`Key test failed: ${err.message}`);
        }
      });
      row.querySelector('[data-act="remove"]').addEventListener('click', () => {
        state.apiKeys = state.apiKeys.filter((x) => x.id !== k.id);
        saveState();
        renderKeysModal();
        renderHeaderAndStats();
      });
      els.keysList.appendChild(row);
    });
  }

  // ===== BACKUP MENU =====
  function openBackupMenu(anchorEl) {
    const wrap = document.createElement('div');
    [
      {
        label: 'Export learning backup (JSON)',
        act: () => {
          const safeState = { ...state, apiKeys: [] }; // Never export API keys in backup file by default
          const blob = new Blob([JSON.stringify(safeState, null, 2)], { type: 'application/json' });
          const a = document.createElement('a');
          a.href = URL.createObjectURL(blob);
          a.download = `brutal-learn-backup-${new Date().toISOString().slice(0, 10)}.json`;
          a.click();
          URL.revokeObjectURL(a.href);
          showToast('Exported backup (API keys excluded for safety)');
        },
      },
      {
        label: 'Import backup (JSON)',
        act: () => els.importJsonInput.click(),
      },
      {
        label: 'Clear task history',
        danger: true,
        act: () => openConfirm('CLEAR_HISTORY', 'Clear all task history (keeps your API keys & domains)?', 'Clear', () => {
          const seed = cloneTaskFromTemplate(STARTER_TASKS[0]);
          state.tasks = [seed];
          state.currentTaskId = seed.id;
          saveState();
          renderAll();
          showToast('Task history cleared');
        }),
      },
    ].forEach((it) => {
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

  // ===== EVENTS =====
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
  $('brand-home').addEventListener('click', () => switchNav('learn'));
  document.querySelectorAll('.sidebar .nav-item[data-nav]').forEach((btn) => {
    btn.addEventListener('click', () => switchNav(btn.dataset.nav));
  });

  els.searchInput.addEventListener('input', () => {
    searchQuery = els.searchInput.value;
    els.searchClearBtn.classList.toggle('hidden', !searchQuery);
    if (searchQuery.trim() && activeNav === 'learn') activeNav = 'history';
    renderAll();
  });
  els.searchClearBtn.addEventListener('click', () => {
    searchQuery = '';
    els.searchInput.value = '';
    els.searchClearBtn.classList.add('hidden');
    renderAll();
  });

  document.querySelectorAll('.seg-btn[data-tasktype]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.taskType = btn.dataset.tasktype;
      saveState();
      renderControls();
    });
  });
  els.difficultySelect.addEventListener('change', () => {
    state.difficulty = els.difficultySelect.value;
    saveState();
  });

  els.refreshTaskBtn.addEventListener('click', refreshCurrentTask);
  els.mobRefreshBtn.addEventListener('click', refreshCurrentTask);
  $('mob-history-btn').addEventListener('click', () => switchNav('history'));
  $('mob-saved-btn').addEventListener('click', () => switchNav('saved'));
  $('mob-keys-btn').addEventListener('click', openKeysModal);

  $('keys-open-btn').addEventListener('click', openKeysModal);
  $('sidebar-keys-btn').addEventListener('click', openKeysModal);
  $('banner-keys-btn').addEventListener('click', openKeysModal);
  $('keys-close-x').addEventListener('click', () => els.keysModal.classList.add('hidden'));
  $('keys-done-btn').addEventListener('click', () => els.keysModal.classList.add('hidden'));
  els.keysModal.addEventListener('click', (e) => {
    if (e.target === els.keysModal) els.keysModal.classList.add('hidden');
  });

  $('add-keys-btn').addEventListener('click', () => {
    const raw = els.newKeysInput.value;
    const parts = raw.split(/[\n,\s]+/).map((s) => s.trim()).filter((s) => s.length >= 16);
    let added = 0;
    parts.forEach((k) => {
      if (!state.apiKeys.some((e) => e.key === k)) {
        state.apiKeys.push({
          id: uid('k'),
          key: k,
          requests: 0,
          errors: 0,
          cooldownUntil: 0,
          invalid: false,
          lastUsed: null,
          lastError: '',
        });
        added++;
      }
    });
    els.newKeysInput.value = '';
    saveState();
    renderKeysModal();
    renderHeaderAndStats();
    showToast(added ? `Added ${added} Gemini API key${added > 1 ? 's' : ''} to rotation pool` : 'Paste valid Gemini API key(s)');
  });

  els.rotationStrategy.addEventListener('change', () => {
    state.rotationStrategy = els.rotationStrategy.value;
    saveState();
  });
  els.geminiModelSelect.addEventListener('change', () => {
    state.model = els.geminiModelSelect.value;
    saveState();
    renderHeaderAndStats();
  });
  els.groundingToggle.addEventListener('change', () => {
    state.useGrounding = els.groundingToggle.checked;
    saveState();
  });
  $('reset-cooldowns-btn').addEventListener('click', () => {
    state.apiKeys.forEach((k) => { k.cooldownUntil = 0; k.invalid = false; k.lastError = ''; });
    saveState();
    renderKeysModal();
    renderHeaderAndStats();
    showToast('All key cooldowns reset');
  });

  // Add custom domain
  $('add-domain-btn').addEventListener('click', () => {
    els.newDomainInput.value = '';
    els.domainModal.classList.remove('hidden');
    setTimeout(() => els.newDomainInput.focus(), 20);
  });
  $('domain-close-x').addEventListener('click', () => els.domainModal.classList.add('hidden'));
  $('domain-cancel-btn').addEventListener('click', () => els.domainModal.classList.add('hidden'));
  $('domain-save-btn').addEventListener('click', () => {
    const val = els.newDomainInput.value.trim();
    if (!val) return;
    if (!state.domains.some((d) => d.toLowerCase() === val.toLowerCase())) {
      state.domains.push(val);
    }
    state.activeDomain = val;
    saveState();
    els.domainModal.classList.add('hidden');
    renderAll();
    showToast(`Domain "${val}" selected`);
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

  $('confirm-close-x').addEventListener('click', closeConfirm);
  $('confirm-cancel-btn').addEventListener('click', closeConfirm);
  els.confirmOkBtn.addEventListener('click', () => {
    const fn = confirmCallback;
    closeConfirm();
    if (fn) fn();
  });

  els.importJsonInput.addEventListener('change', () => {
    const file = els.importJsonInput.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const parsed = JSON.parse(e.target.result);
        if (!Array.isArray(parsed.tasks)) throw new Error('Invalid');
        const keepKeys = state.apiKeys;
        state = { ...parsed, apiKeys: keepKeys };
        saveState();
        applyTheme();
        renderAll();
        showToast(`Imported ${state.tasks.length} tasks`);
      } catch {
        showToast('Invalid backup JSON file');
      }
    };
    reader.readAsText(file);
    els.importJsonInput.value = '';
  });

  document.addEventListener('click', (e) => {
    if (!e.target.closest('.popover') && !e.target.closest('button')) closePopovers();
  });

  document.addEventListener('keydown', (e) => {
    const tag = (e.target.tagName || '').toLowerCase();
    const isTyping = tag === 'input' || tag === 'textarea' || tag === 'select';
    if (e.key === 'Escape') {
      closePopovers();
      els.keysModal.classList.add('hidden');
      els.domainModal.classList.add('hidden');
      closeConfirm();
      return;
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
    } else if (e.key.toLowerCase() === 'r' && !e.ctrlKey && !e.metaKey) {
      e.preventDefault();
      refreshCurrentTask();
    } else if (e.key.toLowerCase() === 'd' && !e.ctrlKey && !e.metaKey) {
      state.theme = state.theme === 'dark' ? 'light' : 'dark';
      saveState();
      applyTheme();
    }
  });

  // Global tactile click ripple effect
  document.addEventListener('pointerdown', (e) => {
    const target = e.target.closest('.brutal-btn, .icon-btn, .nav-item, .domain-chip, .seg-btn, .source-chip');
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

  // ===== INIT =====
  if (state.sidebarCollapsed && window.innerWidth > 768) {
    els.sidebar.classList.add('collapsed');
  }
  applyTheme();
  const params = new URLSearchParams(window.location.search);
  if (params.get('view') === 'saved') activeNav = 'saved';
  renderAll();
  if (params.get('action') === 'refresh') refreshCurrentTask();

  if ('serviceWorker' in navigator && (window.location.protocol === 'https:' || window.location.hostname === 'localhost')) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    });
  }

  // Cinematic boot loader curtain exit
  const loader = $('app-loader');
  if (loader) {
    setTimeout(() => {
      loader.classList.add('is-leaving');
      setTimeout(() => loader.remove(), 750);
    }, 760);
  }
})();
