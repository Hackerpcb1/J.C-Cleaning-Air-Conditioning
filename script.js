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
    } catch (error) {
      // Ignore storage failures so the UI still renders.
    }
  },
};

const THEME_KEY = "jc_site_theme";

const whatsappBase =
  "https://wa.me/19394290320?text=";

const encodeMessage = (message) => `${whatsappBase}${encodeURIComponent(message)}`;

const escapeHtml = (value) =>
  String(value).replace(/[&<>"']/g, (char) => {
    const entities = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };

    return entities[char];
  });

const header = document.getElementById("header");
const nav = document.getElementById("nav");
const hamburger = document.getElementById("hamburger");
const navMoreToggle = document.getElementById("navMoreToggle");
const navMoreMenu = document.getElementById("navMoreMenu");
const themeToggleBtn = document.getElementById("themeToggleBtn");
const backToTop = document.getElementById("backToTop");

const applyTheme = (theme) => {
  document.documentElement.setAttribute("data-theme", theme);
  safeStorage.set(THEME_KEY, theme);
  if (themeToggleBtn) {
    themeToggleBtn.textContent = theme === "dark" ? "Modo claro" : "Modo oscuro";
  }
};

const savedTheme = safeStorage.get(THEME_KEY) || "light";
applyTheme(savedTheme);

const updateHeader = () => {
  if (!header) return;
  header.classList.toggle("scrolled", window.scrollY > 24);
};

updateHeader();
window.addEventListener("scroll", updateHeader);

if (hamburger && nav) {
  hamburger.addEventListener("click", () => {
    hamburger.classList.toggle("active");
    nav.classList.toggle("active");
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      hamburger.classList.remove("active");
      nav.classList.remove("active");
      navMoreMenu?.classList.add("hidden");
    });
  });
}

navMoreToggle?.addEventListener("click", () => {
  navMoreMenu?.classList.toggle("hidden");
});

themeToggleBtn?.addEventListener("click", () => {
  const nextTheme =
    document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
  applyTheme(nextTheme);
  navMoreMenu?.classList.add("hidden");
});

document.addEventListener("click", (event) => {
  const clickedInsideMore = event.target.closest(".nav-more");
  if (!clickedInsideMore) {
    navMoreMenu?.classList.add("hidden");
  }
});

if (backToTop) {
  backToTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

const revealItems = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window && revealItems.length) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("active");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14 }
  );

  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("active"));
}

const filterButtons = document.querySelectorAll(".filter-btn");
const galleryItems = document.querySelectorAll(".gallery-item");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter || "all";

    filterButtons.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");

    galleryItems.forEach((item) => {
      const category = item.dataset.category;
      const shouldShow = filter === "all" || filter === category;
      item.classList.toggle("hide", !shouldShow);
    });
  });
});

document.querySelectorAll(".faq-item").forEach((item) => {
  const question = item.querySelector(".faq-question");
  const answer = item.querySelector(".faq-answer");

  if (!question || !answer) return;

  question.addEventListener("click", () => {
    const isOpen = item.classList.contains("active");

    document.querySelectorAll(".faq-item").forEach((faq) => {
      faq.classList.remove("active");
      const faqAnswer = faq.querySelector(".faq-answer");
      if (faqAnswer) faqAnswer.style.maxHeight = "0px";
    });

    if (!isOpen) {
      item.classList.add("active");
      answer.style.maxHeight = `${answer.scrollHeight}px`;
    }
  });
});

const diagState = {
  servicio: "",
  condicion: "",
  urgencia: "",
};

const diagSteps = [
  document.getElementById("step-1"),
  document.getElementById("step-2"),
  document.getElementById("step-3"),
];

const diagResult = document.getElementById("diag-result");
const resultText = document.getElementById("result-text");
const resultSummary = document.getElementById("result-summary");
const diagWhatsappBtn = document.getElementById("diag-whatsapp-btn");
const diagReset = document.getElementById("diag-reset");

const showDiagStep = (index) => {
  diagSteps.forEach((step, stepIndex) => {
    if (!step) return;
    step.classList.toggle("hidden", stepIndex !== index);
  });
};

const resetDiag = () => {
  diagState.servicio = "";
  diagState.condicion = "";
  diagState.urgencia = "";

  document.querySelectorAll(".diag-option").forEach((option) => {
    option.classList.remove("active");
  });

  diagResult?.classList.add("hidden");
  showDiagStep(0);
};

const completeDiag = () => {
  if (!diagResult || !resultText || !resultSummary || !diagWhatsappBtn) return;

  diagSteps.forEach((step) => step?.classList.add("hidden"));
  diagResult.classList.remove("hidden");

  resultText.textContent =
    "Ya tenemos una idea inicial de lo que necesitas. Preparamos un mensaje para que nos lo envíes por WhatsApp.";

  resultSummary.innerHTML = `
    <strong>Servicio:</strong> ${escapeHtml(diagState.servicio)}<br>
    <strong>Condición:</strong> ${escapeHtml(diagState.condicion)}<br>
    <strong>Urgencia:</strong> ${escapeHtml(diagState.urgencia)}
  `;

  const message = [
    "Hola, completé el diagnóstico rápido.",
    `Servicio: ${diagState.servicio}`,
    `Condición: ${diagState.condicion}`,
    `Urgencia: ${diagState.urgencia}`,
    "Me gustaría recibir una cotización.",
  ].join("\n");

  diagWhatsappBtn.href = encodeMessage(message);
};

document.querySelectorAll(".diag-options").forEach((group) => {
  const groupName = group.dataset.group;
  const options = group.querySelectorAll(".diag-option");

  options.forEach((option) => {
    option.addEventListener("click", () => {
      if (!groupName) return;

      options.forEach((item) => item.classList.remove("active"));
      option.classList.add("active");
      diagState[groupName] = option.dataset.value || "";

      if (groupName === "servicio") showDiagStep(1);
      if (groupName === "condicion") showDiagStep(2);
      if (groupName === "urgencia") completeDiag();
    });
  });
});

diagReset?.addEventListener("click", resetDiag);

const quoteForm = document.getElementById("quoteForm");
const formSuccess = document.getElementById("formSuccess");
const formWhatsappBtn = document.getElementById("formWhatsappBtn");
const resetFormButton = document.getElementById("resetForm");
const quoteImageInput = document.getElementById("referenciaImagen");
const quoteImagePreviewWrap = document.getElementById("quoteImagePreviewWrap");
const quoteImagePreview = document.getElementById("quoteImagePreview");
const quoteImageName = document.getElementById("quoteImageName");
const currentYear = document.getElementById("currentYear");

const clearQuoteImagePreview = () => {
  if (quoteImagePreview) quoteImagePreview.removeAttribute("src");
  if (quoteImageName) quoteImageName.textContent = "";
  quoteImagePreviewWrap?.classList.add("hidden");
};

const updateQuoteImagePreview = (file) => {
  if (!file || !quoteImagePreview || !quoteImageName || !quoteImagePreviewWrap) {
    clearQuoteImagePreview();
    return;
  }

  const reader = new FileReader();
  reader.onload = () => {
    quoteImagePreview.src = String(reader.result || "");
    quoteImageName.textContent = file.name;
    quoteImagePreviewWrap.classList.remove("hidden");
  };
  reader.readAsDataURL(file);
};

const showError = (fieldId, message) => {
  const error = document.getElementById(`${fieldId}-error`);
  if (error) error.textContent = message;
};

const clearFormErrors = () => {
  ["nombre", "telefono", "pueblo", "servicio", "condicion"].forEach((field) =>
    showError(field, "")
  );
};

if (quoteForm && formSuccess && formWhatsappBtn) {
  quoteForm.addEventListener("submit", (event) => {
    event.preventDefault();
    clearFormErrors();

    const formData = new FormData(quoteForm);
    const referenceImage = quoteImageInput?.files?.[0] || null;
    const fields = {
      nombre: String(formData.get("nombre") || "").trim(),
      telefono: String(formData.get("telefono") || "").trim(),
      pueblo: String(formData.get("pueblo") || "").trim(),
      servicio: String(formData.get("servicio") || "").trim(),
      condicion: String(formData.get("condicion") || "").trim(),
      fecha: String(formData.get("fecha") || "").trim(),
      hora: String(formData.get("hora") || "").trim(),
      comentarios: String(formData.get("comentarios") || "").trim(),
    };

    let hasError = false;

    if (!fields.nombre) {
      showError("nombre", "Escribe tu nombre.");
      hasError = true;
    }

    if (!fields.telefono) {
      showError("telefono", "Escribe tu teléfono.");
      hasError = true;
    }

    if (!fields.pueblo) {
      showError("pueblo", "Escribe tu pueblo.");
      hasError = true;
    }

    if (!fields.servicio) {
      showError("servicio", "Selecciona un servicio.");
      hasError = true;
    }

    if (!fields.condicion) {
      showError("condicion", "Selecciona la condición.");
      hasError = true;
    }

    if (hasError) return;

    const messageLines = [
      "Hola, quiero solicitar una cotización.",
      `Nombre: ${fields.nombre}`,
      `Teléfono: ${fields.telefono}`,
      `Pueblo: ${fields.pueblo}`,
      `Servicio: ${fields.servicio}`,
      `Condición: ${fields.condicion}`,
    ];

    if (fields.fecha) messageLines.push(`Fecha preferida: ${fields.fecha}`);
    if (fields.hora) messageLines.push(`Hora preferida: ${fields.hora}`);
    if (fields.comentarios) messageLines.push(`Comentarios: ${fields.comentarios}`);
    if (referenceImage) {
      messageLines.push(`Imagen de referencia: ${referenceImage.name}`);
      messageLines.push("También tengo una imagen lista para compartir por WhatsApp.");
    }

    formWhatsappBtn.href = encodeMessage(messageLines.join("\n"));
    quoteForm.classList.add("hidden");
    formSuccess.classList.remove("hidden");
  });

  resetFormButton?.addEventListener("click", () => {
    quoteForm.reset();
    clearFormErrors();
    clearQuoteImagePreview();
    formSuccess.classList.add("hidden");
    quoteForm.classList.remove("hidden");
  });
}

quoteImageInput?.addEventListener("change", () => {
  const file = quoteImageInput.files?.[0] || null;
  updateQuoteImagePreview(file);
});

const miniForm = document.getElementById("miniForm");

if (miniForm) {
  miniForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const nombre = document.getElementById("mini-nombre")?.value.trim() || "";
    const telefono = document.getElementById("mini-telefono")?.value.trim() || "";
    const mensaje = document.getElementById("mini-mensaje")?.value.trim() || "";

    if (!nombre || !telefono) {
      window.alert("Completa tu nombre y tu teléfono.");
      return;
    }

    const message = [
      "Hola, quiero más información.",
      `Nombre: ${nombre}`,
      `Teléfono: ${telefono}`,
      mensaje ? `Mensaje: ${mensaje}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    window.open(encodeMessage(message), "_blank", "noopener");
  });
}

if (currentYear) {
  currentYear.textContent = String(new Date().getFullYear());
}

showDiagStep(0);
document.documentElement.classList.add("js-ready");
