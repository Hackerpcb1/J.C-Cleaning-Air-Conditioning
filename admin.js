const STORAGE_KEYS = {
  session: "jc_admin_session",
  theme: "jc_admin_theme",
  requests: "jc_admin_requests",
  services: "jc_admin_services",
  showcases: "jc_admin_showcases",
  testimonials: "jc_admin_testimonials",
  settings: "jc_admin_settings",
  activity: "jc_admin_activity",
};

const ADMIN_CREDENTIALS = {
  username: "admin",
  password: "jcadmin2026",
};

const safeStorage = {
  get(key) {
    try {
      return window.localStorage.getItem(key);
    } catch (error) {
      return null;
    }
  },
  set(key, value) {
    try {
      window.localStorage.setItem(key, value);
      return true;
    } catch (error) {
      return false;
    }
  },
  remove(key) {
    try {
      window.localStorage.removeItem(key);
      return true;
    } catch (error) {
      return false;
    }
  },
};

const runtimeState = {
  session: null,
  theme: "light",
};

const DEFAULT_SETTINGS = {
  companyName: "J.C Cleaning & Air Conditioning",
  phone: "939-429-0320",
  whatsapp: "19394290320",
  location: "Puerto Rico",
  schedule: "Lunes a sábado, 8:00 AM - 6:00 PM",
  autoMessage:
    "Hola [nombre], somos J.C Cleaning & Air Conditioning. Te escribimos sobre tu solicitud de [servicio].",
  heroText: "Limpieza profunda y mantenimiento profesional",
};

const DEFAULT_SERVICES = [
  {
    id: "SRV-001",
    name: "Limpieza de interiores para autos",
    description: "Limpieza detallada de asientos, alfombras, paneles y eliminación de olores.",
    active: true,
  },
  {
    id: "SRV-002",
    name: "Limpieza de muebles residenciales",
    description: "Servicio profundo para sofás, sillas, butacas y tapicería del hogar.",
    active: true,
  },
  {
    id: "SRV-003",
    name: "Mantenimiento de consolas de aire acondicionado",
    description: "Mantenimiento, desinfección y limpieza de consolas de A/C.",
    active: true,
  },
];

const DEFAULT_REQUESTS = [
  {
    id: "REQ-1001",
    client: "Carlos Martínez",
    phone: "787-555-1122",
    town: "Bayamón",
    service: "Limpieza de interiores para autos",
    condition: "Moderada",
    preferredDate: "2026-05-25",
    preferredTime: "10:00 AM",
    status: "Pendiente",
    comments: "Asientos con manchas y mal olor.",
    createdAt: "2026-05-22 09:15",
  },
  {
    id: "REQ-1002",
    client: "María Rodríguez",
    phone: "787-555-2211",
    town: "Caguas",
    service: "Limpieza de muebles residenciales",
    condition: "Fuerte",
    preferredDate: "2026-05-26",
    preferredTime: "2:00 PM",
    status: "Aceptada",
    comments: "Sofá grande de sala.",
    createdAt: "2026-05-22 10:10",
  },
  {
    id: "REQ-1003",
    client: "José López",
    phone: "787-555-3344",
    town: "San Juan",
    service: "Mantenimiento de consolas de aire acondicionado",
    condition: "Moderada",
    preferredDate: "2026-05-27",
    preferredTime: "9:00 AM",
    status: "Completada",
    comments: "Consola con mal olor.",
    createdAt: "2026-05-22 11:35",
  },
];

const DEFAULT_SHOWCASES = [
  {
    id: "JOB-001",
    service: "Limpieza de interiores para autos",
    description: "Interior de sedan con recuperación de alfombras y paneles.",
    beforeImage: "URL o placeholder antes",
    afterImage: "URL o placeholder después",
    published: true,
  },
  {
    id: "JOB-002",
    service: "Limpieza de muebles residenciales",
    description: "Sofá seccional con limpieza profunda y desinfección.",
    beforeImage: "URL o placeholder antes",
    afterImage: "URL o placeholder después",
    published: false,
  },
];

const DEFAULT_TESTIMONIALS = [
  {
    id: "TST-001",
    name: "Ana Rivera",
    service: "Limpieza de interiores para autos",
    comment: "Excelente servicio, dejaron mi carro como nuevo.",
    stars: 5,
    published: true,
  },
  {
    id: "TST-002",
    name: "Luis Morales",
    service: "Limpieza de muebles residenciales",
    comment: "Muy responsables y detallistas con el sofá.",
    stars: 4,
    published: false,
  },
];

const DEFAULT_ACTIVITY = [
  "Nueva solicitud de limpieza de auto recibida.",
  "Solicitud marcada como completada.",
  "Cliente contactado por WhatsApp.",
];

const appState = {
  currentSection: "dashboard",
  globalSearch: "",
  requestSearch: "",
  requestStatusFilter: "Todos",
  requestServiceFilter: "Todos",
  calendarDateFilter: "",
  calendarStatusFilter: "Todos",
  calendarViewDate: new Date().toISOString().slice(0, 10),
  editingEntity: null,
};

const els = {
  loginScreen: document.getElementById("loginScreen"),
  dashboardShell: document.getElementById("dashboardShell"),
  loginForm: document.getElementById("loginForm"),
  loginError: document.getElementById("loginError"),
  togglePassword: document.getElementById("togglePassword"),
  loginPassword: document.getElementById("loginPassword"),
  adminNameLabel: document.getElementById("adminNameLabel"),
  sidebarRequestsBadge: document.getElementById("sidebarRequestsBadge"),
  sidebarCalendarBadge: document.getElementById("sidebarCalendarBadge"),
  sidebar: document.getElementById("sidebar"),
  sidebarOverlay: document.getElementById("sidebarOverlay"),
  sidebarToggle: document.getElementById("sidebarToggle"),
  sidebarClose: document.getElementById("sidebarClose"),
  sidebarNav: document.getElementById("sidebarNav"),
  logoutBtn: document.getElementById("logoutBtn"),
  sectionTitle: document.getElementById("sectionTitle"),
  headerShortcuts: document.getElementById("headerShortcuts"),
  headerMoreToggle: document.getElementById("headerMoreToggle"),
  headerMoreMenu: document.getElementById("headerMoreMenu"),
  themeToggleBtn: document.getElementById("themeToggleBtn"),
  globalSearch: document.getElementById("globalSearch"),
  openRequestModalBtn: document.getElementById("openRequestModalBtn"),
  statsGrid: document.getElementById("statsGrid"),
  serviceChart: document.getElementById("serviceChart"),
  lineChartSvg: document.getElementById("lineChartSvg"),
  lineChartLabels: document.getElementById("lineChartLabels"),
  scatterChartGrid: document.getElementById("scatterChartGrid"),
  scatterLegend: document.getElementById("scatterLegend"),
  activityList: document.getElementById("activityList"),
  serviceRanking: document.getElementById("serviceRanking"),
  recentClients: document.getElementById("recentClients"),
  statusVisualBoard: document.getElementById("statusVisualBoard"),
  upcomingAppointments: document.getElementById("upcomingAppointments"),
  executiveMetrics: document.getElementById("executiveMetrics"),
  requestSearch: document.getElementById("requestSearch"),
  requestStatusFilter: document.getElementById("requestStatusFilter"),
  requestServiceFilter: document.getElementById("requestServiceFilter"),
  resetRequestFiltersBtn: document.getElementById("resetRequestFiltersBtn"),
  exportRequestsBtn: document.getElementById("exportRequestsBtn"),
  requestSummaryRow: document.getElementById("requestSummaryRow"),
  requestsTableBody: document.getElementById("requestsTableBody"),
  requestsTableWrap: document.getElementById("requestsTableWrap"),
  requestsEmptyState: document.getElementById("requestsEmptyState"),
  calendarDateFilter: document.getElementById("calendarDateFilter"),
  calendarStatusFilter: document.getElementById("calendarStatusFilter"),
  calendarGrid: document.getElementById("calendarGrid"),
  calendarMonthLabel: document.getElementById("calendarMonthLabel"),
  calendarSelectedDateLabel: document.getElementById("calendarSelectedDateLabel"),
  calendarList: document.getElementById("calendarList"),
  calendarPrevMonthBtn: document.getElementById("calendarPrevMonthBtn"),
  calendarNextMonthBtn: document.getElementById("calendarNextMonthBtn"),
  calendarTodayBtn: document.getElementById("calendarTodayBtn"),
  clearCalendarDateBtn: document.getElementById("clearCalendarDateBtn"),
  servicesGrid: document.getElementById("servicesGrid"),
  addServiceBtn: document.getElementById("addServiceBtn"),
  showcaseGrid: document.getElementById("showcaseGrid"),
  addShowcaseBtn: document.getElementById("addShowcaseBtn"),
  testimonialsGrid: document.getElementById("testimonialsGrid"),
  addTestimonialBtn: document.getElementById("addTestimonialBtn"),
  settingsForm: document.getElementById("settingsForm"),
  resetDemoBtn: document.getElementById("resetDemoBtn"),
  modalLayer: document.getElementById("modalLayer"),
  modalEyebrow: document.getElementById("modalEyebrow"),
  modalTitle: document.getElementById("modalTitle"),
  modalBody: document.getElementById("modalBody"),
  closeModalBtn: document.getElementById("closeModalBtn"),
  toastStack: document.getElementById("toastStack"),
  notificationCount: document.getElementById("notificationCount"),
};

const readStorage = (key, fallback) => {
  try {
    const raw = safeStorage.get(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch (error) {
    return fallback;
  }
};

const writeStorage = (key, value) => {
  return safeStorage.set(key, JSON.stringify(value));
};

const getNowStamp = () => {
  const now = new Date();
  const date = now.toISOString().slice(0, 10);
  const time = now.toLocaleTimeString("es-PR", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });
  return `${date} ${time}`;
};

const slugStatus = (value) =>
  String(value || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/\s+/g, "-");

const getData = () => ({
  requests: readStorage(STORAGE_KEYS.requests, DEFAULT_REQUESTS),
  services: readStorage(STORAGE_KEYS.services, DEFAULT_SERVICES),
  showcases: readStorage(STORAGE_KEYS.showcases, DEFAULT_SHOWCASES),
  testimonials: readStorage(STORAGE_KEYS.testimonials, DEFAULT_TESTIMONIALS),
  settings: readStorage(STORAGE_KEYS.settings, DEFAULT_SETTINGS),
  activity: readStorage(STORAGE_KEYS.activity, DEFAULT_ACTIVITY),
});

const persistData = (key, value) => {
  writeStorage(key, value);
};

const ensureSeedData = () => {
  if (!safeStorage.get(STORAGE_KEYS.requests)) persistData(STORAGE_KEYS.requests, DEFAULT_REQUESTS);
  if (!safeStorage.get(STORAGE_KEYS.services)) persistData(STORAGE_KEYS.services, DEFAULT_SERVICES);
  if (!safeStorage.get(STORAGE_KEYS.showcases)) persistData(STORAGE_KEYS.showcases, DEFAULT_SHOWCASES);
  if (!safeStorage.get(STORAGE_KEYS.testimonials)) persistData(STORAGE_KEYS.testimonials, DEFAULT_TESTIMONIALS);
  if (!safeStorage.get(STORAGE_KEYS.settings)) persistData(STORAGE_KEYS.settings, DEFAULT_SETTINGS);
  if (!safeStorage.get(STORAGE_KEYS.activity)) persistData(STORAGE_KEYS.activity, DEFAULT_ACTIVITY);
};

const createToast = (message, type = "info") => {
  const toast = document.createElement("div");
  toast.className = `toast toast--${type}`;
  toast.textContent = message;
  els.toastStack.appendChild(toast);

  window.setTimeout(() => {
    toast.remove();
  }, 2600);
};

const openSidebar = () => {
  els.sidebar.classList.add("is-open");
  els.sidebarOverlay.classList.add("is-visible");
};

const closeSidebar = () => {
  els.sidebar.classList.remove("is-open");
  els.sidebarOverlay.classList.remove("is-visible");
};

const setSession = (username) => {
  runtimeState.session = { username };
  writeStorage(STORAGE_KEYS.session, runtimeState.session);
};

const getSession = () => readStorage(STORAGE_KEYS.session, runtimeState.session);

const clearSession = () => {
  runtimeState.session = null;
  safeStorage.remove(STORAGE_KEYS.session);
};

const applyTheme = (theme) => {
  runtimeState.theme = theme;
  document.documentElement.setAttribute("data-theme", theme);
  safeStorage.set(STORAGE_KEYS.theme, theme);
  if (els.themeToggleBtn) {
    els.themeToggleBtn.textContent = theme === "dark" ? "Modo claro" : "Modo oscuro";
  }
};

const initTheme = () => {
  const savedTheme = safeStorage.get(STORAGE_KEYS.theme) || runtimeState.theme;
  applyTheme(savedTheme);
};

const toggleHeaderMoreMenu = (forceOpen) => {
  const shouldOpen =
    typeof forceOpen === "boolean"
      ? forceOpen
      : els.headerMoreMenu.classList.contains("hidden");
  els.headerMoreMenu.classList.toggle("hidden", !shouldOpen);
};

const renderLoginState = () => {
  const session = getSession();
  const isLoggedIn = Boolean(session?.username);

  els.loginScreen.classList.toggle("hidden", isLoggedIn);
  els.dashboardShell.classList.toggle("hidden", !isLoggedIn);

  if (isLoggedIn) {
    els.adminNameLabel.textContent = session.username;
    renderAll();
  }
};

const setSection = (section) => {
  appState.currentSection = section;
  document.querySelectorAll(".panel-section").forEach((panel) => {
    panel.classList.toggle("active", panel.id === `section-${section}`);
  });

  document.querySelectorAll(".sidebar-link[data-section]").forEach((button) => {
    button.classList.toggle("active", button.dataset.section === section);
  });

  document.querySelectorAll(".header-shortcut[data-section]").forEach((button) => {
    button.classList.toggle("active", button.dataset.section === section);
  });

  const activeButton = document.querySelector(`.sidebar-link[data-section="${section}"]`);
  if (activeButton) {
    els.sectionTitle.textContent = activeButton.textContent.trim();
  }

  closeSidebar();
  toggleHeaderMoreMenu(false);
};

const getServiceOptions = (includeAll = false) => {
  const { services } = getData();
  const names = services.map((service) => service.name);
  return includeAll ? ["Todos", ...names] : names;
};

const formatDate = (value) => {
  if (!value) return "Sin fecha";
  const date = new Date(`${value}T00:00:00`);
  return date.toLocaleDateString("es-PR", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
};

const getMonthKey = (value) => String(value || "").slice(0, 7);

const createDateFromIso = (value) => new Date(`${value}T00:00:00`);

const shiftMonth = (isoDate, diff) => {
  const date = createDateFromIso(isoDate);
  date.setDate(1);
  date.setMonth(date.getMonth() + diff);
  return date.toISOString().slice(0, 10);
};

const isRenderableImage = (value) => {
  const source = String(value || "").trim();
  if (!source) return false;
  return /^(data:image\/|https?:\/\/|blob:|\.\/|\/)/i.test(source);
};

const escapeHtml = (value) =>
  String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

const createShowcasePreviewMarkup = (label, source) => {
  if (isRenderableImage(source)) {
    return `
      <div class="showcase-image-card">
        <span class="showcase-image-label">${label}</span>
        <img src="${source}" alt="${label}" class="showcase-image" />
      </div>
    `;
  }

  return `
    <div class="image-placeholder">
      <span>${label}<br />Sin imagen</span>
    </div>
  `;
};

const readFileAsDataUrl = (file) =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ""));
    reader.onerror = () => reject(new Error("No se pudo leer la imagen."));
    reader.readAsDataURL(file);
  });

const syncShowcasePreview = (input, previewId, currentValue = "") => {
  const preview = document.getElementById(previewId);
  if (!preview) return;

  const file = input?.files?.[0];
  if (file) {
    const reader = new FileReader();
    reader.onload = () => {
      preview.innerHTML = `<img src="${reader.result}" alt="Vista previa" class="showcase-upload-preview-image" />`;
    };
    reader.readAsDataURL(file);
    return;
  }

  preview.innerHTML = isRenderableImage(currentValue)
    ? `<img src="${currentValue}" alt="Vista previa" class="showcase-upload-preview-image" />`
    : `<div class="showcase-upload-empty">Sin imagen seleccionada</div>`;
};

const buildWhatsAppUrl = (request) => {
  const { settings } = getData();
  const template =
    settings.autoMessage ||
    "Hola [nombre], somos J.C Cleaning & Air Conditioning. Te escribimos sobre tu solicitud de [servicio].";
  const message = template
    .replace("[nombre]", request.client)
    .replace("[servicio]", request.service);
  return `https://wa.me/${settings.whatsapp}?text=${encodeURIComponent(message)}`;
};

const addActivity = (message) => {
  const { activity } = getData();
  const next = [message, ...activity].slice(0, 8);
  persistData(STORAGE_KEYS.activity, next);
};

const getFilteredRequests = () => {
  const { requests } = getData();
  return requests.filter((request) => {
    const sourceText = [
      request.client,
      request.phone,
      request.town,
      request.service,
      appState.globalSearch,
    ].join(" ").toLowerCase();

    const matchesGlobal = !appState.globalSearch || sourceText.includes(appState.globalSearch.toLowerCase());
    const matchesSearch =
      !appState.requestSearch ||
      [request.client, request.phone, request.town, request.service]
        .join(" ")
        .toLowerCase()
        .includes(appState.requestSearch.toLowerCase());
    const matchesStatus =
      appState.requestStatusFilter === "Todos" || request.status === appState.requestStatusFilter;
    const matchesService =
      appState.requestServiceFilter === "Todos" || request.service === appState.requestServiceFilter;

    return matchesGlobal && matchesSearch && matchesStatus && matchesService;
  });
};

const renderStats = () => {
  const { requests } = getData();
  const counts = {
    total: requests.length,
    pending: requests.filter((item) => item.status === "Pendiente").length,
    accepted: requests.filter((item) => item.status === "Aceptada").length,
    completed: requests.filter((item) => item.status === "Completada").length,
    rejected: requests.filter((item) => item.status === "Rechazada").length,
  };

  const serviceCount = {};
  requests.forEach((request) => {
    serviceCount[request.service] = (serviceCount[request.service] || 0) + 1;
  });

  const topService =
    Object.entries(serviceCount).sort((a, b) => b[1] - a[1])[0]?.[0] || "Sin datos";
  const recentClients = new Set(requests.slice().reverse().map((request) => request.client)).size;

  const stats = [
    { variant: "primary", icon: "◈", label: "Total de solicitudes", value: counts.total, change: "+12% esta semana" },
    { variant: "warning", icon: "◷", label: "Pendientes", value: counts.pending, change: "Requieren atención" },
    { variant: "primary", icon: "✓", label: "Aceptadas", value: counts.accepted, change: "Agenda en crecimiento" },
    { variant: "success", icon: "★", label: "Completadas", value: counts.completed, change: "Trabajo finalizado" },
    { variant: "danger", icon: "×", label: "Rechazadas", value: counts.rejected, change: "Seguimiento cerrado" },
    { variant: "cyan", icon: "☰", label: "Servicio top", value: topService, change: `${recentClients} clientes recientes` },
  ];

  els.statsGrid.innerHTML = stats
    .map(
      (stat) => `
        <article class="stat-card glass-card stat-card--${stat.variant}">
          <div class="stat-icon">${stat.icon}</div>
          <span class="stat-label">${stat.label}</span>
          <strong class="stat-value">${stat.value}</strong>
          <p class="stat-change">${stat.change}</p>
        </article>
      `
    )
    .join("");
};

const renderServiceChart = () => {
  const { requests } = getData();
  const services = [
    "Limpieza de interiores para autos",
    "Limpieza de muebles residenciales",
    "Mantenimiento de consolas de aire acondicionado",
  ];

  const counts = services.map((service) => ({
    service,
    total: requests.filter((request) => request.service === service).length,
  }));

  const maxValue = Math.max(...counts.map((item) => item.total), 1);

  els.serviceChart.innerHTML = counts
    .map(
      (item) => `
        <div class="chart-row">
          <div class="chart-meta">
            <strong>${item.service}</strong>
            <span>${item.total} solicitudes</span>
          </div>
          <div class="chart-track">
            <div class="chart-fill" style="width:${(item.total / maxValue) * 100}%"></div>
          </div>
        </div>
      `
    )
    .join("");
};

const renderLineChart = () => {
  const { requests } = getData();
  const dayLabels = ["Lun", "Mar", "Mié", "Jue", "Vie"];
  const values = dayLabels.map((_, index) => {
    const base = requests[index % Math.max(requests.length, 1)] ? index + 1 : 0;
    return base + (index % 2 === 0 ? 1 : 0);
  });

  const width = 360;
  const height = 180;
  const padding = 24;
  const max = Math.max(...values, 1);
  const stepX = (width - padding * 2) / (values.length - 1);

  const points = values.map((value, index) => {
    const x = padding + index * stepX;
    const y = height - padding - ((height - padding * 2) * value) / max;
    return { x, y, value };
  });

  const linePath = points.map((point, index) => `${index === 0 ? "M" : "L"} ${point.x} ${point.y}`).join(" ");
  const areaPath = `${linePath} L ${points[points.length - 1].x} ${height - padding} L ${points[0].x} ${height - padding} Z`;
  const gridLines = [0, 1, 2, 3].map((row) => {
    const y = padding + ((height - padding * 2) / 3) * row;
    return `<line class="line-chart-grid-line" x1="${padding}" y1="${y}" x2="${width - padding}" y2="${y}"></line>`;
  });

  els.lineChartSvg.innerHTML = `
    ${gridLines.join("")}
    <path class="line-chart-area" d="${areaPath}"></path>
    <path class="line-chart-path" d="${linePath}"></path>
    ${points
      .map((point) => `<circle class="line-chart-dot" cx="${point.x}" cy="${point.y}" r="6"></circle>`)
      .join("")}
  `;

  els.lineChartLabels.innerHTML = dayLabels.map((label) => `<span>${label}</span>`).join("");
};

const renderScatterChart = () => {
  const { requests } = getData();
  const serviceNames = [
    "Limpieza de interiores para autos",
    "Limpieza de muebles residenciales",
    "Mantenimiento de consolas de aire acondicionado",
  ];

  const colors = ["#0b63ff", "#15c7ff", "#16a34a"];
  const points = serviceNames.map((service, index) => {
    const total = requests.filter((request) => request.service === service).length;
    return {
      label: `S${index + 1}`,
      service,
      color: colors[index],
      left: 22 + index * 26,
      bottom: 18 + total * 18,
      total,
    };
  });

  els.scatterChartGrid.innerHTML = points
    .map(
      (point) => `
        <div
          class="scatter-point"
          data-label="${point.label}"
          style="left:${point.left}%; bottom:${point.bottom}%; background:${point.color};"
        ></div>
      `
    )
    .join("");

  els.scatterLegend.innerHTML = points
    .map(
      (point) => `
        <div class="scatter-legend-item">
          <span class="scatter-legend-dot" style="background:${point.color};"></span>
          <span>${point.service}: ${point.total} solicitudes</span>
        </div>
      `
    )
    .join("");
};

const renderActivity = () => {
  const { activity } = getData();
  els.activityList.innerHTML = activity
    .map(
      (item, index) => `
        <div class="activity-item">
          <strong>${item}</strong>
          <time>Hace ${index + 1} h</time>
        </div>
      `
    )
    .join("");
  els.notificationCount.textContent = String(Math.min(activity.length, 9));
};

const renderRankings = () => {
  const { requests } = getData();
  const serviceMap = {};
  requests.forEach((request) => {
    serviceMap[request.service] = (serviceMap[request.service] || 0) + 1;
  });

  const ranking = Object.entries(serviceMap)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3);

  els.serviceRanking.innerHTML = ranking
    .map(
      ([service, total], index) => `
        <div class="rank-item">
          <div class="record-meta">
            <div class="rank-index">${index + 1}</div>
            <div>
              <strong>${service}</strong>
              <span>${total} solicitudes</span>
            </div>
          </div>
          <span class="panel-pill success">Activo</span>
        </div>
      `
    )
    .join("");

  const recent = requests
    .slice()
    .sort((a, b) => String(b.createdAt).localeCompare(String(a.createdAt)))
    .slice(0, 4);

  els.recentClients.innerHTML = recent
    .map(
      (request) => `
        <div class="client-item">
          <div class="record-meta">
            <div class="client-avatar">${request.client.charAt(0)}</div>
            <div>
              <strong>${request.client}</strong>
              <span>${request.town} · ${request.service}</span>
            </div>
          </div>
          <span class="status-badge ${slugStatus(request.status)}">${request.status}</span>
        </div>
      `
    )
    .join("");
};

const renderExecutiveMetrics = () => {
  const { requests, services, testimonials } = getData();
  const accepted = requests.filter((item) => item.status === "Aceptada").length;
  const completed = requests.filter((item) => item.status === "Completada").length;
  const activeServices = services.filter((item) => item.active).length;
  const publishedTestimonials = testimonials.filter((item) => item.published).length;
  const completionRate = requests.length ? Math.round((completed / requests.length) * 100) : 0;

  const metrics = [
    { label: "Tasa de cierre", value: `${completionRate}%` },
    { label: "Agenda activa", value: `${accepted} citas` },
    { label: "Servicios publicados", value: String(activeServices) },
    { label: "Testimonios visibles", value: String(publishedTestimonials) },
  ];

  els.executiveMetrics.innerHTML = metrics
    .map(
      (metric) => `
        <div class="executive-metric">
          <span>${metric.label}</span>
          <strong>${metric.value}</strong>
        </div>
      `
    )
    .join("");
};

const renderSidebarInsights = () => {
  const { requests } = getData();
  const pending = requests.filter((item) => item.status === "Pendiente").length;
  const scheduled = requests.filter((item) => item.status === "Aceptada").length;
  els.sidebarRequestsBadge.textContent = String(pending);
  els.sidebarCalendarBadge.textContent = String(scheduled);
};

const renderRequestFilters = () => {
  const statusOptions = ["Todos", "Pendiente", "Aceptada", "Rechazada", "Completada"];
  const serviceOptions = getServiceOptions(true);

  els.requestStatusFilter.innerHTML = statusOptions
    .map(
      (status) =>
        `<option value="${status}" ${appState.requestStatusFilter === status ? "selected" : ""}>${status}</option>`
    )
    .join("");

  els.calendarStatusFilter.innerHTML = statusOptions
    .map(
      (status) =>
        `<option value="${status}" ${appState.calendarStatusFilter === status ? "selected" : ""}>${status}</option>`
    )
    .join("");

  const requestServiceOptionsHtml = serviceOptions
    .map(
      (service) =>
        `<option value="${service}" ${appState.requestServiceFilter === service ? "selected" : ""}>${service}</option>`
    )
    .join("");

  els.requestServiceFilter.innerHTML = requestServiceOptionsHtml;
};

const renderRequests = () => {
  const requests = getFilteredRequests();
  els.requestsEmptyState.classList.toggle("hidden", requests.length > 0);
  els.requestsTableWrap.classList.toggle("hidden", requests.length === 0);

  els.requestsTableBody.innerHTML = requests
    .map(
      (request) => `
        <tr>
          <td>${request.id}</td>
          <td><strong>${request.client}</strong></td>
          <td>${request.phone}</td>
          <td>${request.town}</td>
          <td>${request.service}</td>
          <td>${request.condition}</td>
          <td>${formatDate(request.preferredDate)}</td>
          <td>${request.preferredTime || "Sin hora"}</td>
          <td><span class="status-badge ${slugStatus(request.status)}">${request.status}</span></td>
          <td>
            <div class="table-actions">
              <button type="button" class="action-btn" data-action="details" data-id="${request.id}">Ver detalles</button>
              <button type="button" class="action-btn" data-action="edit" data-id="${request.id}">Editar</button>
              <button type="button" class="action-btn" data-action="status" data-id="${request.id}">Cambiar estado</button>
              <button type="button" class="action-btn action-btn--whatsapp" data-action="whatsapp" data-id="${request.id}">WhatsApp</button>
              <button type="button" class="action-btn action-btn--danger" data-action="delete" data-id="${request.id}">Eliminar</button>
            </div>
          </td>
        </tr>
      `
    )
    .join("");
};

const renderRequestSummary = () => {
  const filtered = getFilteredRequests();
  const summary = {
    total: filtered.length,
    pending: filtered.filter((item) => item.status === "Pendiente").length,
    accepted: filtered.filter((item) => item.status === "Aceptada").length,
    completed: filtered.filter((item) => item.status === "Completada").length,
  };

  els.requestSummaryRow.innerHTML = [
    { label: "Resultados", value: summary.total },
    { label: "Pendientes", value: summary.pending },
    { label: "Aceptadas", value: summary.accepted },
    { label: "Completadas", value: summary.completed },
  ]
    .map(
      (item) => `
        <div class="request-summary-chip">
          <span>${item.label}</span>
          <strong>${item.value}</strong>
        </div>
      `
    )
    .join("");
};

const renderStatusVisualBoard = () => {
  const { requests } = getData();
  const summary = {
    Pendiente: requests.filter((item) => item.status === "Pendiente").length,
    Aceptada: requests.filter((item) => item.status === "Aceptada").length,
    Completada: requests.filter((item) => item.status === "Completada").length,
    Rechazada: requests.filter((item) => item.status === "Rechazada").length,
  };

  els.statusVisualBoard.innerHTML = `
    <div class="status-ring">
      <div class="status-ring-center">
        <strong>${requests.length}</strong>
        <span>solicitudes</span>
      </div>
    </div>
    <div class="status-breakdown">
      <div class="status-breakdown-item">
        <span>Pendientes</span>
        <strong>${summary.Pendiente}</strong>
      </div>
      <div class="status-breakdown-item">
        <span>Aceptadas</span>
        <strong>${summary.Aceptada}</strong>
      </div>
      <div class="status-breakdown-item">
        <span>Completadas</span>
        <strong>${summary.Completada}</strong>
      </div>
      <div class="status-breakdown-item">
        <span>Rechazadas</span>
        <strong>${summary.Rechazada}</strong>
      </div>
    </div>
  `;
};

const renderUpcomingAppointments = () => {
  const { requests } = getData();
  const upcoming = requests
    .filter((item) => item.status === "Aceptada" || item.status === "Pendiente")
    .sort((a, b) => `${a.preferredDate} ${a.preferredTime}`.localeCompare(`${b.preferredDate} ${b.preferredTime}`))
    .slice(0, 4);

  els.upcomingAppointments.innerHTML = upcoming.length
    ? upcoming
        .map(
          (item) => `
            <div class="upcoming-appointment-card">
              <strong>${item.client}</strong>
              <span>${formatDate(item.preferredDate)} · ${item.preferredTime}</span>
              <span>${item.service} · ${item.town}</span>
            </div>
          `
        )
        .join("")
    : `
      <div class="upcoming-appointment-card">
        <strong>Sin citas inmediatas</strong>
        <span>No hay solicitudes aceptadas o pendientes por mostrar.</span>
      </div>
    `;
};

const renderCalendar = () => {
  const { requests } = getData();
  const filtered = requests.filter((request) => {
    const matchesDate = !appState.calendarDateFilter || request.preferredDate === appState.calendarDateFilter;
    const matchesStatus =
      appState.calendarStatusFilter === "Todos" || request.status === appState.calendarStatusFilter;
    return matchesDate && matchesStatus;
  });

  els.calendarList.innerHTML = filtered.length
    ? filtered
        .sort((a, b) => String(a.preferredDate).localeCompare(String(b.preferredDate)))
        .map(
          (request) => `
            <div class="calendar-card">
              <div>
                <strong>${formatDate(request.preferredDate)}</strong>
                <p>${request.client} · ${request.service}</p>
                <span>${request.preferredTime} · ${request.town}</span>
              </div>
              <span class="status-badge ${slugStatus(request.status)}">${request.status}</span>
            </div>
          `
        )
        .join("")
    : `
      <div class="empty-state">
        <div class="empty-icon">⌁</div>
        <h4>No hay citas para ese filtro.</h4>
        <p>Ajusta la fecha o el estado para ver otras citas.</p>
      </div>
    `;
};

const renderCalendarV2 = () => {
  const { requests } = getData();
  const activeMonth = getMonthKey(appState.calendarViewDate);
  const selectedDate = appState.calendarDateFilter;
  const statusFiltered = requests.filter(
    (request) => appState.calendarStatusFilter === "Todos" || request.status === appState.calendarStatusFilter
  );
  const visibleRequests = statusFiltered.filter((request) => {
    if (selectedDate) return request.preferredDate === selectedDate;
    return getMonthKey(request.preferredDate) === activeMonth;
  });

  const viewDate = createDateFromIso(appState.calendarViewDate);
  const monthStart = new Date(viewDate.getFullYear(), viewDate.getMonth(), 1);
  const monthEnd = new Date(viewDate.getFullYear(), viewDate.getMonth() + 1, 0);
  const gridStart = new Date(monthStart);
  gridStart.setDate(monthStart.getDate() - monthStart.getDay());
  const today = new Date().toISOString().slice(0, 10);
  const requestsByDate = statusFiltered.reduce((acc, request) => {
    const key = request.preferredDate;
    if (!acc[key]) acc[key] = [];
    acc[key].push(request);
    return acc;
  }, {});

  els.calendarMonthLabel.textContent = monthStart.toLocaleDateString("es-PR", {
    month: "long",
    year: "numeric",
  });

  const dayCells = [];
  for (let index = 0; index < 42; index += 1) {
    const cellDate = new Date(gridStart);
    cellDate.setDate(gridStart.getDate() + index);
    const isoDate = cellDate.toISOString().slice(0, 10);
    const dayRequests = requestsByDate[isoDate] || [];
    const inCurrentMonth = cellDate >= monthStart && cellDate <= monthEnd;
    const dayClasses = [
      "calendar-day",
      inCurrentMonth ? "" : "is-outside-month",
      isoDate === selectedDate ? "is-selected" : "",
      isoDate === today ? "is-today" : "",
      dayRequests.length ? "has-events" : "",
    ]
      .filter(Boolean)
      .join(" ");

    dayCells.push(`
      <button type="button" class="${dayClasses}" data-calendar-date="${isoDate}">
        <span class="calendar-day-number">${cellDate.getDate()}</span>
        <span class="calendar-day-count">${dayRequests.length ? `${dayRequests.length} solicitud${dayRequests.length > 1 ? "es" : ""}` : "Disponible"}</span>
      </button>
    `);
  }

  els.calendarGrid.innerHTML = dayCells.join("");
  els.calendarSelectedDateLabel.textContent = selectedDate ? formatDate(selectedDate) : "Mes completo";

  els.calendarList.innerHTML = visibleRequests.length
    ? visibleRequests
        .sort((a, b) => `${a.preferredDate} ${a.preferredTime}`.localeCompare(`${b.preferredDate} ${b.preferredTime}`))
        .map(
          (request) => `
            <div class="calendar-card">
              <div>
                <strong>${request.client}</strong>
                <p>${request.service} · ${request.town}</p>
                <span>${formatDate(request.preferredDate)} · ${request.preferredTime}</span>
              </div>
              <span class="status-badge ${slugStatus(request.status)}">${request.status}</span>
            </div>
          `
        )
        .join("")
    : `
      <div class="empty-state">
        <div class="empty-icon">⌁</div>
        <h4>No hay solicitudes para esta vista.</h4>
        <p>Selecciona otro día, cambia de mes o ajusta el estado.</p>
      </div>
    `;
};

const renderServices = () => {
  const { services } = getData();
  els.servicesGrid.innerHTML = services
    .map(
      (service) => `
        <article class="record-card">
          <div class="record-meta">
            <div class="record-copy">
              <strong>${service.name}</strong>
              <p>${service.description}</p>
            </div>
            <span class="status-badge ${service.active ? "activo" : "inactivo"}">${service.active ? "Activo" : "Inactivo"}</span>
          </div>
          <div class="record-actions">
            <button type="button" class="action-btn" data-entity="service" data-action="toggle" data-id="${service.id}">${service.active ? "Desactivar" : "Activar"}</button>
            <button type="button" class="action-btn" data-entity="service" data-action="edit" data-id="${service.id}">Editar</button>
            <button type="button" class="action-btn action-btn--danger" data-entity="service" data-action="delete" data-id="${service.id}">Eliminar</button>
          </div>
        </article>
      `
    )
    .join("");
};

const renderShowcases = () => {
  const { showcases } = getData();
  els.showcaseGrid.innerHTML = showcases
    .map(
      (item) => `
        <article class="record-card">
          <div class="record-meta">
            <div class="record-copy">
              <strong>${item.service}</strong>
              <p>${item.description}</p>
            </div>
            <span class="status-badge ${item.published ? "publicado" : "borrador"}">${item.published ? "Publicado" : "No publicado"}</span>
          </div>
          <div class="showcase-images">
            <div class="image-placeholder"><span>Antes<br>${item.beforeImage}</span></div>
            <div class="image-placeholder"><span>Después<br>${item.afterImage}</span></div>
          </div>
          <div class="record-actions">
            <button type="button" class="action-btn" data-entity="showcase" data-action="toggle" data-id="${item.id}">${item.published ? "Despublicar" : "Publicar"}</button>
            <button type="button" class="action-btn" data-entity="showcase" data-action="edit" data-id="${item.id}">Editar</button>
            <button type="button" class="action-btn action-btn--danger" data-entity="showcase" data-action="delete" data-id="${item.id}">Eliminar</button>
          </div>
        </article>
      `
    )
    .join("");
};

const renderShowcasesV2 = () => {
  const { showcases } = getData();
  els.showcaseGrid.innerHTML = showcases
    .map(
      (item) => `
        <article class="record-card">
          <div class="record-meta">
            <div class="record-copy">
              <strong>${item.service}</strong>
              <p>${item.description}</p>
            </div>
            <span class="status-badge ${item.published ? "publicado" : "borrador"}">${item.published ? "Publicado" : "No publicado"}</span>
          </div>
          <div class="showcase-images">
            ${createShowcasePreviewMarkup("Antes", item.beforeImage)}
            ${createShowcasePreviewMarkup("Después", item.afterImage)}
          </div>
          <div class="record-actions">
            <button type="button" class="action-btn" data-entity="showcase" data-action="toggle" data-id="${item.id}">${item.published ? "Despublicar" : "Publicar"}</button>
            <button type="button" class="action-btn" data-entity="showcase" data-action="edit" data-id="${item.id}">Editar</button>
            <button type="button" class="action-btn action-btn--danger" data-entity="showcase" data-action="delete" data-id="${item.id}">Eliminar</button>
          </div>
        </article>
      `
    )
    .join("");
};

const renderTestimonials = () => {
  const { testimonials } = getData();
  els.testimonialsGrid.innerHTML = testimonials
    .map(
      (item) => `
        <article class="testimonial-card-admin">
          <div class="record-meta">
            <div class="record-copy">
              <strong>${item.name}</strong>
              <p>${item.service}</p>
            </div>
            <span class="status-badge ${item.published ? "publicado" : "borrador"}">${item.published ? "Publicado" : "No publicado"}</span>
          </div>
          <div class="stars">${"★".repeat(item.stars)}${"☆".repeat(5 - item.stars)}</div>
          <p>${item.comment}</p>
          <div class="record-actions">
            <button type="button" class="action-btn" data-entity="testimonial" data-action="toggle" data-id="${item.id}">${item.published ? "Despublicar" : "Publicar"}</button>
            <button type="button" class="action-btn" data-entity="testimonial" data-action="edit" data-id="${item.id}">Editar</button>
            <button type="button" class="action-btn action-btn--danger" data-entity="testimonial" data-action="delete" data-id="${item.id}">Eliminar</button>
          </div>
        </article>
      `
    )
    .join("");
};

const populateSettings = () => {
  const { settings } = getData();
  document.getElementById("companyName").value = settings.companyName;
  document.getElementById("companyPhone").value = settings.phone;
  document.getElementById("companyWhatsapp").value = settings.whatsapp;
  document.getElementById("companyLocation").value = settings.location;
  document.getElementById("companySchedule").value = settings.schedule;
  document.getElementById("companyAutoMessage").value = settings.autoMessage;
  document.getElementById("companyHeroText").value = settings.heroText;
};

const renderAll = () => {
  renderStats();
  renderExecutiveMetrics();
  renderSidebarInsights();
  renderServiceChart();
  renderLineChart();
  renderScatterChart();
  renderActivity();
  renderRankings();
  renderStatusVisualBoard();
  renderUpcomingAppointments();
  renderRequestFilters();
  renderRequests();
  renderRequestSummary();
  renderCalendarV2();
  renderServices();
  renderShowcasesV2();
  renderTestimonials();
  populateSettings();
};

const closeModal = () => {
  els.modalLayer.classList.add("hidden");
  els.modalBody.innerHTML = "";
  appState.editingEntity = null;
};

const openModal = ({ eyebrow, title, content }) => {
  els.modalEyebrow.textContent = eyebrow;
  els.modalTitle.textContent = title;
  els.modalBody.innerHTML = content;
  els.modalLayer.classList.remove("hidden");
};

const createRequestFormHtml = (request = {}) => {
  const statuses = ["Pendiente", "Aceptada", "Rechazada", "Completada"];
  const services = getServiceOptions();
  const conditions = ["Leve", "Moderada", "Fuerte"];

  return `
    <form class="modal-form" id="requestForm" novalidate>
      <div class="modal-form-grid">
        <label>Nombre completo
          <input type="text" name="client" value="${request.client || ""}" required />
        </label>
        <label>Teléfono
          <input type="tel" name="phone" value="${request.phone || ""}" required />
        </label>
        <label>Pueblo
          <input type="text" name="town" value="${request.town || ""}" required />
        </label>
        <label>Servicio
          <select name="service" required>
            <option value="">Selecciona</option>
            ${services
              .map(
                (service) =>
                  `<option value="${service}" ${request.service === service ? "selected" : ""}>${service}</option>`
              )
              .join("")}
          </select>
        </label>
        <label>Condición
          <select name="condition" required>
            <option value="">Selecciona</option>
            ${conditions
              .map(
                (condition) =>
                  `<option value="${condition}" ${request.condition === condition ? "selected" : ""}>${condition}</option>`
              )
              .join("")}
          </select>
        </label>
        <label>Estado
          <select name="status" required>
            ${statuses
              .map(
                (status) =>
                  `<option value="${status}" ${(request.status || "Pendiente") === status ? "selected" : ""}>${status}</option>`
              )
              .join("")}
          </select>
        </label>
        <label>Fecha preferida
          <input type="date" name="preferredDate" value="${request.preferredDate || ""}" required />
        </label>
        <label>Hora preferida
          <input type="text" name="preferredTime" value="${request.preferredTime || ""}" placeholder="10:00 AM" required />
        </label>
      </div>
      <label>Comentarios
        <textarea name="comments" rows="4">${request.comments || ""}</textarea>
      </label>
      <div class="modal-action-row">
        <button type="button" class="btn btn-ghost" id="cancelRequestForm">Cancelar</button>
        <button type="submit" class="btn btn-primary">${request.id ? "Guardar cambios" : "Agregar solicitud"}</button>
      </div>
    </form>
  `;
};

const createDetailsHtml = (request) => `
  <div class="detail-grid">
    <div class="detail-field"><span>Nombre</span><strong>${request.client}</strong></div>
    <div class="detail-field"><span>Teléfono</span><strong>${request.phone}</strong></div>
    <div class="detail-field"><span>Pueblo</span><strong>${request.town}</strong></div>
    <div class="detail-field"><span>Servicio</span><strong>${request.service}</strong></div>
    <div class="detail-field"><span>Condición</span><strong>${request.condition}</strong></div>
    <div class="detail-field"><span>Estado</span><strong>${request.status}</strong></div>
    <div class="detail-field"><span>Fecha preferida</span><strong>${formatDate(request.preferredDate)}</strong></div>
    <div class="detail-field"><span>Hora preferida</span><strong>${request.preferredTime}</strong></div>
    <div class="detail-field"><span>Fecha de creación</span><strong>${request.createdAt}</strong></div>
  </div>
  <div class="detail-field">
    <span>Comentarios</span>
    <p class="modal-copy">${request.comments || "Sin comentarios adicionales."}</p>
  </div>
  <div class="modal-action-row">
    <a class="btn btn-whatsapp" href="${buildWhatsAppUrl(request)}" target="_blank" rel="noopener">Abrir WhatsApp</a>
    <button type="button" class="btn btn-ghost" id="closeDetailsBtn">Cerrar</button>
  </div>
`;

const createServiceFormHtml = (service = {}) => `
  <form class="modal-form" id="serviceForm" novalidate>
    <label>Nombre del servicio
      <input type="text" name="name" value="${service.name || ""}" required />
    </label>
    <label>Descripción
      <textarea name="description" rows="4">${service.description || ""}</textarea>
    </label>
    <label>Estado
      <select name="active">
        <option value="true" ${service.active !== false ? "selected" : ""}>Activo</option>
        <option value="false" ${service.active === false ? "selected" : ""}>Inactivo</option>
      </select>
    </label>
    <div class="modal-action-row">
      <button type="button" class="btn btn-ghost" data-close-modal="true">Cancelar</button>
      <button type="submit" class="btn btn-primary">${service.id ? "Guardar servicio" : "Agregar servicio"}</button>
    </div>
  </form>
`;

const createShowcaseFormHtml = (item = {}) => `
  <form class="modal-form" id="showcaseForm" novalidate>
    <label>Servicio asociado
      <input type="text" name="service" value="${item.service || ""}" required />
    </label>
    <label>Descripción
      <textarea name="description" rows="4">${item.description || ""}</textarea>
    </label>
    <div class="modal-form-grid">
      <label>Placeholder o URL antes
        <input type="text" name="beforeImage" value="${item.beforeImage || ""}" required />
      </label>
      <label>Placeholder o URL después
        <input type="text" name="afterImage" value="${item.afterImage || ""}" required />
      </label>
    </div>
    <label>Estado
      <select name="published">
        <option value="true" ${item.published ? "selected" : ""}>Publicado</option>
        <option value="false" ${!item.published ? "selected" : ""}>No publicado</option>
      </select>
    </label>
    <div class="modal-action-row">
      <button type="button" class="btn btn-ghost" data-close-modal="true">Cancelar</button>
      <button type="submit" class="btn btn-primary">${item.id ? "Guardar trabajo" : "Agregar trabajo"}</button>
    </div>
  </form>
`;

const createShowcaseFormHtmlV2 = (item = {}) => `
  <form class="modal-form" id="showcaseForm" novalidate>
    <label>Servicio asociado
      <input type="text" name="service" value="${escapeHtml(item.service || "")}" required />
    </label>
    <label>Descripción
      <textarea name="description" rows="4">${escapeHtml(item.description || "")}</textarea>
    </label>
    <div class="modal-form-grid">
      <label>Imagen del antes
        <input
          type="file"
          name="beforeImageFile"
          id="beforeImageFile"
          accept="image/*"
          data-preview-target="beforeImagePreview"
          data-current-image="${escapeHtml(item.beforeImage || "")}"
        />
        <div class="showcase-upload-preview" id="beforeImagePreview">
          ${isRenderableImage(item.beforeImage)
            ? `<img src="${item.beforeImage}" alt="Antes" class="showcase-upload-preview-image" />`
            : `<div class="showcase-upload-empty">Sin imagen seleccionada</div>`}
        </div>
      </label>
      <label>Imagen del después
        <input
          type="file"
          name="afterImageFile"
          id="afterImageFile"
          accept="image/*"
          data-preview-target="afterImagePreview"
          data-current-image="${escapeHtml(item.afterImage || "")}"
        />
        <div class="showcase-upload-preview" id="afterImagePreview">
          ${isRenderableImage(item.afterImage)
            ? `<img src="${item.afterImage}" alt="Después" class="showcase-upload-preview-image" />`
            : `<div class="showcase-upload-empty">Sin imagen seleccionada</div>`}
        </div>
      </label>
    </div>
    <label>Estado
      <select name="published">
        <option value="true" ${item.published ? "selected" : ""}>Publicado</option>
        <option value="false" ${!item.published ? "selected" : ""}>No publicado</option>
      </select>
    </label>
    <div class="modal-action-row">
      <button type="button" class="btn btn-ghost" data-close-modal="true">Cancelar</button>
      <button type="submit" class="btn btn-primary">${item.id ? "Guardar trabajo" : "Agregar trabajo"}</button>
    </div>
  </form>
`;

const createTestimonialFormHtml = (item = {}) => `
  <form class="modal-form" id="testimonialForm" novalidate>
    <div class="modal-form-grid">
      <label>Nombre del cliente
        <input type="text" name="name" value="${item.name || ""}" required />
      </label>
      <label>Servicio
        <input type="text" name="service" value="${item.service || ""}" required />
      </label>
      <label>Estrellas
        <select name="stars">
          ${[1, 2, 3, 4, 5]
            .map((star) => `<option value="${star}" ${Number(item.stars || 5) === star ? "selected" : ""}>${star}</option>`)
            .join("")}
        </select>
      </label>
      <label>Estado
        <select name="published">
          <option value="true" ${item.published ? "selected" : ""}>Publicado</option>
          <option value="false" ${!item.published ? "selected" : ""}>No publicado</option>
        </select>
      </label>
    </div>
    <label>Comentario
      <textarea name="comment" rows="4">${item.comment || ""}</textarea>
    </label>
    <div class="modal-action-row">
      <button type="button" class="btn btn-ghost" data-close-modal="true">Cancelar</button>
      <button type="submit" class="btn btn-primary">${item.id ? "Guardar testimonio" : "Agregar testimonio"}</button>
    </div>
  </form>
`;

const openRequestModal = (request = null) => {
  appState.editingEntity = request;
  openModal({
    eyebrow: request ? "Editar solicitud" : "Nueva solicitud",
    title: request ? "Actualizar solicitud" : "Registrar nueva solicitud",
    content: createRequestFormHtml(request || {}),
  });
};

const openDetailsModal = (request) => {
  openModal({
    eyebrow: "Detalle completo",
    title: request.id,
    content: createDetailsHtml(request),
  });
};

const openServiceModal = (service = null) => {
  appState.editingEntity = service;
  openModal({
    eyebrow: service ? "Editar servicio" : "Nuevo servicio",
    title: service ? service.name : "Agregar servicio",
    content: createServiceFormHtml(service || {}),
  });
};

const openShowcaseModal = (showcase = null) => {
  appState.editingEntity = showcase;
  openModal({
    eyebrow: showcase ? "Editar trabajo" : "Nuevo antes y después",
    title: showcase ? showcase.service : "Agregar trabajo",
    content: createShowcaseFormHtmlV2(showcase || {}),
  });
};

const openTestimonialModal = (testimonial = null) => {
  appState.editingEntity = testimonial;
  openModal({
    eyebrow: testimonial ? "Editar testimonio" : "Nuevo testimonio",
    title: testimonial ? testimonial.name : "Agregar testimonio",
    content: createTestimonialFormHtml(testimonial || {}),
  });
};

const updateRequestStatus = (requestId) => {
  const { requests } = getData();
  const request = requests.find((item) => item.id === requestId);
  if (!request) return;

  const statuses = ["Pendiente", "Aceptada", "Rechazada", "Completada"];
  const currentIndex = statuses.indexOf(request.status);
  request.status = statuses[(currentIndex + 1) % statuses.length];

  persistData(STORAGE_KEYS.requests, requests);
  addActivity(`Solicitud ${request.id} actualizada a ${request.status}.`);
  renderAll();
  createToast("Estado actualizado", "info");
};

const deleteById = (key, id, successMessage, activityMessage) => {
  const list = readStorage(key, []);
  const next = list.filter((item) => item.id !== id);
  persistData(key, next);
  addActivity(activityMessage);
  renderAll();
  createToast(successMessage, "danger");
};

const handleRequestFormSubmit = (form) => {
  const formData = new FormData(form);
  const payload = Object.fromEntries(formData.entries());
  const requiredFields = ["client", "phone", "town", "service", "condition", "status", "preferredDate", "preferredTime"];

  const hasMissing = requiredFields.some((field) => !String(payload[field] || "").trim());
  if (hasMissing) {
    createToast("Completa los campos obligatorios de la solicitud.", "warning");
    return;
  }

  const { requests } = getData();
  const editing = appState.editingEntity;

  if (editing?.id) {
    const next = requests.map((request) =>
      request.id === editing.id
        ? {
            ...request,
            ...payload,
            comments: payload.comments || "",
          }
        : request
    );
    persistData(STORAGE_KEYS.requests, next);
    addActivity(`Solicitud ${editing.id} editada manualmente.`);
    createToast("Solicitud actualizada correctamente", "success");
  } else {
    const nextRequest = {
      id: `REQ-${Date.now().toString().slice(-6)}`,
      client: payload.client,
      phone: payload.phone,
      town: payload.town,
      service: payload.service,
      condition: payload.condition,
      preferredDate: payload.preferredDate,
      preferredTime: payload.preferredTime,
      status: payload.status,
      comments: payload.comments || "",
      createdAt: getNowStamp(),
    };
    persistData(STORAGE_KEYS.requests, [nextRequest, ...requests]);
    addActivity(`Nueva solicitud de ${nextRequest.client} agregada al panel.`);
    createToast("Solicitud agregada correctamente", "success");
  }

  closeModal();
  renderAll();
};

const handleServiceFormSubmit = (form) => {
  const formData = new FormData(form);
  const payload = Object.fromEntries(formData.entries());
  if (!String(payload.name || "").trim()) {
    createToast("El servicio necesita un nombre.", "warning");
    return;
  }

  const { services } = getData();
  const editing = appState.editingEntity;

  if (editing?.id) {
    persistData(
      STORAGE_KEYS.services,
      services.map((service) =>
        service.id === editing.id
          ? { ...service, name: payload.name, description: payload.description, active: payload.active === "true" }
          : service
      )
    );
    addActivity(`Servicio ${payload.name} actualizado.`);
    createToast("Servicio actualizado", "success");
  } else {
    persistData(STORAGE_KEYS.services, [
      ...services,
      {
        id: `SRV-${Date.now().toString().slice(-6)}`,
        name: payload.name,
        description: payload.description || "",
        active: payload.active === "true",
      },
    ]);
    addActivity(`Nuevo servicio ${payload.name} agregado.`);
    createToast("Servicio agregado correctamente", "success");
  }

  closeModal();
  renderAll();
};

const handleShowcaseFormSubmit = (form) => {
  const formData = new FormData(form);
  const payload = Object.fromEntries(formData.entries());
  if (!String(payload.service || "").trim()) {
    createToast("El trabajo necesita un servicio asociado.", "warning");
    return;
  }

  const { showcases } = getData();
  const editing = appState.editingEntity;
  const nextItem = {
    service: payload.service,
    description: payload.description || "",
    beforeImage: payload.beforeImage || "Placeholder antes",
    afterImage: payload.afterImage || "Placeholder después",
    published: payload.published === "true",
  };

  if (editing?.id) {
    persistData(
      STORAGE_KEYS.showcases,
      showcases.map((item) => (item.id === editing.id ? { ...item, ...nextItem } : item))
    );
    addActivity(`Trabajo ${payload.service} actualizado.`);
    createToast("Trabajo actualizado", "success");
  } else {
    persistData(STORAGE_KEYS.showcases, [
      ...showcases,
      { id: `JOB-${Date.now().toString().slice(-6)}`, ...nextItem },
    ]);
    addActivity(`Nuevo antes y después para ${payload.service}.`);
    createToast("Trabajo agregado correctamente", "success");
  }

  closeModal();
  renderAll();
};

const handleShowcaseFormSubmitV2 = async (form) => {
  const formData = new FormData(form);
  const payload = Object.fromEntries(formData.entries());
  if (!String(payload.service || "").trim()) {
    createToast("El trabajo necesita un servicio asociado.", "warning");
    return;
  }

  const { showcases } = getData();
  const editing = appState.editingEntity;
  const beforeFile = form.querySelector('input[name="beforeImageFile"]')?.files?.[0] || null;
  const afterFile = form.querySelector('input[name="afterImageFile"]')?.files?.[0] || null;

  const beforeImage = beforeFile
    ? await readFileAsDataUrl(beforeFile)
    : String(editing?.beforeImage || "").trim();
  const afterImage = afterFile
    ? await readFileAsDataUrl(afterFile)
    : String(editing?.afterImage || "").trim();

  if (!beforeImage || !afterImage) {
    createToast("Sube una imagen para el antes y otra para el después.", "warning");
    return;
  }

  const nextItem = {
    service: String(payload.service || "").trim(),
    description: String(payload.description || "").trim(),
    beforeImage,
    afterImage,
    published: payload.published === "true",
  };

  if (editing?.id) {
    persistData(
      STORAGE_KEYS.showcases,
      showcases.map((item) => (item.id === editing.id ? { ...item, ...nextItem } : item))
    );
    addActivity(`Trabajo ${nextItem.service} actualizado.`);
    createToast("Trabajo actualizado", "success");
  } else {
    persistData(STORAGE_KEYS.showcases, [
      ...showcases,
      { id: `JOB-${Date.now().toString().slice(-6)}`, ...nextItem },
    ]);
    addActivity(`Nuevo antes y después para ${nextItem.service}.`);
    createToast("Trabajo agregado correctamente", "success");
  }

  closeModal();
  renderAll();
};

const handleTestimonialFormSubmit = (form) => {
  const formData = new FormData(form);
  const payload = Object.fromEntries(formData.entries());
  if (!String(payload.name || "").trim()) {
    createToast("El testimonio necesita nombre del cliente.", "warning");
    return;
  }

  const { testimonials } = getData();
  const editing = appState.editingEntity;
  const nextItem = {
    name: payload.name,
    service: payload.service || "",
    comment: payload.comment || "",
    stars: Number(payload.stars || 5),
    published: payload.published === "true",
  };

  if (editing?.id) {
    persistData(
      STORAGE_KEYS.testimonials,
      testimonials.map((item) => (item.id === editing.id ? { ...item, ...nextItem } : item))
    );
    addActivity(`Testimonio de ${payload.name} actualizado.`);
    createToast("Testimonio actualizado", "success");
  } else {
    persistData(STORAGE_KEYS.testimonials, [
      ...testimonials,
      { id: `TST-${Date.now().toString().slice(-6)}`, ...nextItem },
    ]);
    addActivity(`Nuevo testimonio agregado para ${payload.name}.`);
    createToast("Testimonio agregado correctamente", "success");
  }

  closeModal();
  renderAll();
};

const restoreDemoData = () => {
  persistData(STORAGE_KEYS.requests, DEFAULT_REQUESTS);
  persistData(STORAGE_KEYS.services, DEFAULT_SERVICES);
  persistData(STORAGE_KEYS.showcases, DEFAULT_SHOWCASES);
  persistData(STORAGE_KEYS.testimonials, DEFAULT_TESTIMONIALS);
  persistData(STORAGE_KEYS.settings, DEFAULT_SETTINGS);
  persistData(STORAGE_KEYS.activity, DEFAULT_ACTIVITY);
  renderAll();
  createToast("Datos de ejemplo restaurados", "info");
};

const handleRequestActions = (event) => {
  const button = event.target.closest("[data-action]");
  if (!button) return;

  const { requests } = getData();
  const request = requests.find((item) => item.id === button.dataset.id);
  if (!request) return;

  if (button.dataset.action === "details") {
    openDetailsModal(request);
  }

  if (button.dataset.action === "edit") {
    openRequestModal(request);
  }

  if (button.dataset.action === "status") {
    updateRequestStatus(request.id);
  }

  if (button.dataset.action === "whatsapp") {
    window.open(buildWhatsAppUrl(request), "_blank", "noopener");
    addActivity(`Cliente ${request.client} contactado por WhatsApp.`);
    createToast("Abriendo WhatsApp personalizado", "success");
  }

  if (button.dataset.action === "delete") {
    deleteById(
      STORAGE_KEYS.requests,
      request.id,
      "Solicitud eliminada",
      `Solicitud ${request.id} eliminada del panel.`
    );
  }
};

const handleEntityActions = (event, entity) => {
  const button = event.target.closest(`[data-entity="${entity}"]`);
  if (!button) return;

  const keyMap = {
    service: STORAGE_KEYS.services,
    showcase: STORAGE_KEYS.showcases,
    testimonial: STORAGE_KEYS.testimonials,
  };

  const list = readStorage(keyMap[entity], []);
  const item = list.find((entry) => entry.id === button.dataset.id);
  if (!item) return;

  if (button.dataset.action === "edit") {
    if (entity === "service") openServiceModal(item);
    if (entity === "showcase") openShowcaseModal(item);
    if (entity === "testimonial") openTestimonialModal(item);
  }

  if (button.dataset.action === "toggle") {
    let next = [];

    if (entity === "service") {
      next = list.map((entry) => (entry.id === item.id ? { ...entry, active: !entry.active } : entry));
      addActivity(`Servicio ${item.name} ${item.active ? "desactivado" : "activado"}.`);
      createToast("Estado de servicio actualizado", "info");
    }

    if (entity === "showcase") {
      next = list.map((entry) => (entry.id === item.id ? { ...entry, published: !entry.published } : entry));
      addActivity(`Trabajo ${item.id} ${item.published ? "despublicado" : "publicado"}.`);
      createToast("Estado de trabajo actualizado", "info");
    }

    if (entity === "testimonial") {
      next = list.map((entry) => (entry.id === item.id ? { ...entry, published: !entry.published } : entry));
      addActivity(`Testimonio ${item.id} ${item.published ? "despublicado" : "publicado"}.`);
      createToast("Estado de testimonio actualizado", "info");
    }

    persistData(keyMap[entity], next);
    renderAll();
  }

  if (button.dataset.action === "delete") {
    const labels = {
      service: "Servicio eliminado",
      showcase: "Trabajo eliminado",
      testimonial: "Testimonio eliminado",
    };
    deleteById(keyMap[entity], item.id, labels[entity], `${entity} ${item.id} eliminado.`);
  }
};

const bindEvents = () => {
  if (!els.loginForm || !els.loginPassword || !els.togglePassword) return;

  els.togglePassword.addEventListener("click", () => {
    const isPassword = els.loginPassword.type === "password";
    els.loginPassword.type = isPassword ? "text" : "password";
    els.togglePassword.textContent = isPassword ? "Ocultar" : "Mostrar";
  });

  els.loginForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const formData = new FormData(els.loginForm);
    const username = String(formData.get("username") || "").trim().toLowerCase();
    const password = String(formData.get("password") || "").trim();

    if (username === ADMIN_CREDENTIALS.username && password === ADMIN_CREDENTIALS.password) {
      els.loginError.textContent = "";
      setSession(username);
      renderLoginState();
      createToast("Sesión iniciada correctamente", "success");
      return;
    }

    els.loginError.textContent = "Usuario o contraseña incorrectos.";
  });

  els.logoutBtn.addEventListener("click", () => {
    clearSession();
    closeSidebar();
    renderLoginState();
    createToast("Sesión cerrada", "info");
  });

  els.sidebarToggle.addEventListener("click", openSidebar);
  els.sidebarClose.addEventListener("click", closeSidebar);
  els.sidebarOverlay.addEventListener("click", closeSidebar);

  els.sidebarNav.addEventListener("click", (event) => {
    const button = event.target.closest("[data-section]");
    if (!button) return;
    setSection(button.dataset.section);
  });

  els.headerShortcuts.addEventListener("click", (event) => {
    const button = event.target.closest("[data-section]");
    if (!button) return;
    setSection(button.dataset.section);
  });

  els.headerMoreToggle.addEventListener("click", () => {
    toggleHeaderMoreMenu();
  });

  els.headerMoreMenu.addEventListener("click", (event) => {
    const button = event.target.closest("[data-section]");
    if (button) {
      setSection(button.dataset.section);
    }
  });

  els.themeToggleBtn.addEventListener("click", () => {
    const nextTheme =
      document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    applyTheme(nextTheme);
    toggleHeaderMoreMenu(false);
    createToast(`Modo ${nextTheme === "dark" ? "oscuro" : "claro"} activado`, "info");
  });

  els.globalSearch.addEventListener("input", (event) => {
    appState.globalSearch = event.target.value.trim();
    setSection("solicitudes");
    renderRequests();
    renderRequestSummary();
  });

  els.requestSearch.addEventListener("input", (event) => {
    appState.requestSearch = event.target.value.trim();
    renderRequests();
    renderRequestSummary();
  });

  els.requestStatusFilter.addEventListener("change", (event) => {
    appState.requestStatusFilter = event.target.value;
    renderRequests();
    renderRequestSummary();
  });

  els.requestServiceFilter.addEventListener("change", (event) => {
    appState.requestServiceFilter = event.target.value;
    renderRequests();
    renderRequestSummary();
  });

  els.resetRequestFiltersBtn.addEventListener("click", () => {
    appState.requestSearch = "";
    appState.requestStatusFilter = "Todos";
    appState.requestServiceFilter = "Todos";
    els.requestSearch.value = "";
    renderRequestFilters();
    renderRequests();
    renderRequestSummary();
    createToast("Filtros de solicitudes restablecidos", "info");
  });

  els.exportRequestsBtn.addEventListener("click", () => {
    const requests = getFilteredRequests();
    const blob = new Blob([JSON.stringify(requests, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "jc-solicitudes.json";
    link.click();
    URL.revokeObjectURL(url);
    createToast("Solicitudes exportadas en JSON", "success");
  });

  els.calendarDateFilter.addEventListener("change", (event) => {
    appState.calendarDateFilter = event.target.value;
    appState.calendarViewDate = event.target.value || appState.calendarViewDate;
    renderCalendarV2();
  });

  els.calendarStatusFilter.addEventListener("change", (event) => {
    appState.calendarStatusFilter = event.target.value;
    renderCalendarV2();
  });

  els.calendarPrevMonthBtn.addEventListener("click", () => {
    appState.calendarViewDate = shiftMonth(appState.calendarViewDate, -1);
    renderCalendarV2();
  });

  els.calendarNextMonthBtn.addEventListener("click", () => {
    appState.calendarViewDate = shiftMonth(appState.calendarViewDate, 1);
    renderCalendarV2();
  });

  els.calendarTodayBtn.addEventListener("click", () => {
    const today = new Date().toISOString().slice(0, 10);
    appState.calendarViewDate = today;
    appState.calendarDateFilter = today;
    els.calendarDateFilter.value = today;
    renderCalendarV2();
  });

  els.clearCalendarDateBtn.addEventListener("click", () => {
    appState.calendarDateFilter = "";
    els.calendarDateFilter.value = "";
    renderCalendarV2();
  });

  els.calendarGrid.addEventListener("click", (event) => {
    const button = event.target.closest("[data-calendar-date]");
    if (!button) return;
    const isoDate = button.dataset.calendarDate;
    appState.calendarDateFilter = isoDate;
    appState.calendarViewDate = isoDate;
    els.calendarDateFilter.value = isoDate;
    renderCalendarV2();
  });

  els.openRequestModalBtn.addEventListener("click", () => openRequestModal());
  els.addServiceBtn.addEventListener("click", () => openServiceModal());
  els.addShowcaseBtn.addEventListener("click", () => openShowcaseModal());
  els.addTestimonialBtn.addEventListener("click", () => openTestimonialModal());

  document.addEventListener("click", (event) => {
    const quickAction = event.target.closest("[data-quick-action]");
    if (!quickAction) return;

    const action = quickAction.dataset.quickAction;
    if (action === "new-request") openRequestModal();
    if (action === "go-calendar") setSection("calendario");
    if (action === "go-services") setSection("servicios");
    if (action === "restore-demo") restoreDemoData();
  });

  document.addEventListener("click", (event) => {
    const insideMoreMenu = event.target.closest(".header-more-wrap");
    if (!insideMoreMenu) toggleHeaderMoreMenu(false);
  });

  els.requestsTableBody.addEventListener("click", handleRequestActions);
  els.servicesGrid.addEventListener("click", (event) => handleEntityActions(event, "service"));
  els.showcaseGrid.addEventListener("click", (event) => handleEntityActions(event, "showcase"));
  els.testimonialsGrid.addEventListener("click", (event) => handleEntityActions(event, "testimonial"));

  els.modalLayer.addEventListener("click", (event) => {
    if (event.target.dataset.closeModal === "true") closeModal();

    if (event.target.id === "cancelRequestForm" || event.target.id === "closeDetailsBtn") {
      closeModal();
    }
  });

  els.closeModalBtn.addEventListener("click", closeModal);

  els.modalBody.addEventListener("submit", (event) => {
    event.preventDefault();
    const target = event.target;
    if (target.id === "requestForm") handleRequestFormSubmit(target);
    if (target.id === "serviceForm") handleServiceFormSubmit(target);
    if (target.id === "showcaseForm") handleShowcaseFormSubmitV2(target);
    if (target.id === "testimonialForm") handleTestimonialFormSubmit(target);
  });

  els.modalBody.addEventListener("change", (event) => {
    const input = event.target.closest('input[type="file"][data-preview-target]');
    if (!input) return;
    syncShowcasePreview(input, input.dataset.previewTarget, input.dataset.currentImage || "");
  });

  els.settingsForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const formData = new FormData(els.settingsForm);
    const payload = Object.fromEntries(formData.entries());
    persistData(STORAGE_KEYS.settings, payload);
    addActivity("Configuración general actualizada.");
    createToast("Configuración guardada", "success");
  });

  els.resetDemoBtn.addEventListener("click", restoreDemoData);
};

ensureSeedData();
initTheme();
bindEvents();
setSection("dashboard");
renderLoginState();
