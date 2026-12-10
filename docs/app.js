const RATES = {
  masivos: {
    title: "Tabla Oficial: Programas Masivos (Jardines)",
    rows: [
      { label: "$1 a < $10.000", min: 0, max: 10000, pct: 0.10 },
      { label: "$10.000 a < $30.000", min: 10000, max: 30000, pct: 0.10 },
      { label: "$30.000 a < $50.000", min: 30000, max: 50000, pct: 0.10 },
      { label: "$50.000 a < $100.000", min: 50000, max: 100000, pct: 0.06 },
      { label: "$100.000 a < $150.000", min: 100000, max: 150000, pct: 0.05 },
      { label: ">= $150.000", min: 150000, max: Infinity, pct: 0.05 }
    ]
  },
  rm: {
    title: "Tabla Oficial: RM",
    rows: [
      { label: "$0 a < $10.000", min: 0, max: 10000, pct: 0.10 },
      { label: "$10.000 a < $30.000", min: 10000, max: 30000, pct: 0.08 },
      { label: "$30.000 a < $50.000", min: 30000, max: 50000, pct: 0.08 },
      { label: "$50.000 a < $100.000", min: 50000, max: 100000, pct: 0.07 },
      { label: "$100.000 a < $200.000", min: 100000, max: 200000, pct: 0.06 },
      { label: ">= $200.000", min: 200000, max: Infinity, pct: 0.04 }
    ]
  }
};

const OBJECTIONS = [
  {
    id: "apertura-funeraria",
    cat: "precio",
    tag: "Guion Principal · Apertura",
    title: "Explicación general: ¿Por qué sube la cuota funeraria en enero de 2027?",
    keywords: "apertura explicacion cuota funeraria flores carrozas bovedas cremacion religiosos",
    script:
      "Señor(a), queremos informarle que a partir de enero de 2027 su cuota funeraria tendrá una actualización anual. Esto se debe a que los costos necesarios para prestar los servicios funerarios también aumentan cada año, como los servicios religiosos, las flores, el transporte de las carrozas, las bóvedas y los procesos de cremación, entre otros.\n\nEsta actualización nos permite mantener la prestación de nuestros servicios y continuar brindándole el respaldo y acompañamiento que usted y su familia necesitan en esos momentos difíciles.",
    dont: "Informar siempre el valor exacto registrado en el sistema ({{ANTES}} → {{DESPUES}})."
  },
  {
    id: "caro",
    cat: "precio",
    tag: "Precio / Porcentaje",
    title: "“Está muy caro / ¿Por qué subió un {{PCT}}%?”",
    keywords: "caro subio mucho porcentaje alto dinero plata",
    script:
      "Lo entiendo perfectamente, señor(a). Si lo miramos en detalle, su cuota pasa de {{ANTES}} a {{DESPUES}}, es decir, sube {{DIFF_MES}} al mes, que son apenas {{DIFF_DIA}} diarios. Este ajuste empieza desde el 1.º de enero de 2027 y nos permite seguir cuidando a su familia con el mismo servicio de siempre y sin quitarle beneficios.",
    dont: "No prometer descuentos ni bajar la cuota en el sistema sin autorización."
  },
  {
    id: "sepdic",
    cat: "politica",
    tag: "Afiliación Reciente",
    title: "“Me afilié hace poco (Sep–Dic 2026), ¿por qué me subiría?”",
    keywords: "nuevo reciente septiembre octubre noviembre diciembre 2026 afilie",
    script:
      "Permítame revisar la fecha en que se afilió. Las personas que se afiliaron entre septiembre y diciembre de 2026 no tienen este aumento automático. Si usted entró en esas fechas y ve algún cobro diferente, paso su caso a Cartera para que lo revisen y le den respuesta.",
    dont: "No modificar el valor manualmente; primero validar fecha y consultar con Cartera."
  },
  {
    id: "cancelar",
    cat: "retencion",
    tag: "Retención",
    title: "“En otro lado es más barato / Quiero cancelar el contrato”",
    keywords: "cancelar retirar competencia barato otro lado",
    script:
      "Qué pena escuchar que piensa retirarse. Antes de hacerlo, tenga en cuenta que con su contrato actual usted no pierde la antigüedad ni los beneficios que ya tiene activos. El aumento es de solo {{DIFF_DIA}} al día ({{DIFF_MES}} al mes) para mantener protegida a su familia. Si está pasando por un momento difícil, podemos consultar con Cartera si hay alguna opción para ayudarle.",
    dont: "No ofrecer tarifas inferiores por iniciativa propia para retener."
  },
  {
    id: "diciembre",
    cat: "politica",
    tag: "Pago Anticipado",
    title: "“Quiero pagar el semestre o el año en diciembre para evitar la subida”",
    keywords: "diciembre anticipado semestre anualidad anual adelantar",
    script:
      "Con mucho gusto le explico: para los pagos adelantados de semestre o año completo que se hacen en diciembre, ya se cobra con la tarifa nueva de 2027 ({{DESPUES}} al mes como referencia). Así su contrato queda al día sin pendientes para el próximo año.",
    dont: "No liquidar semestres o anualidades anticipadas en diciembre con la tarifa 2026 sin el incremento."
  },
  {
    id: "rebaja",
    cat: "cartera",
    tag: "Cumplimiento Cartera",
    title: "“Otro asesor me dijo otro valor / Exijo que me bajen la cuota”",
    keywords: "bajar descuento rebaja otro asesor diferente valor",
    script:
      "Entiendo su molestia y le pido disculpas si antes le dieron otro dato. A nosotros nos exigen cobrar exactamente el valor que aparece en el sistema y no podemos bajarlo directamente. Cualquier cambio especial solo lo puede aprobar Cartera con autorización de la coordinación nacional (Alejandro Hincapié). Con gusto dejo la solicitud para que revisen su caso.",
    dont: "NUNCA disminuir la cuota por iniciativa propia; genera revisión de responsabilidades."
  },
  {
    id: "aviso",
    cat: "precio",
    tag: "Comunicación",
    title: "“No me avisaron del aumento / No estoy de acuerdo”",
    keywords: "avisaron notificacion correo acuerdo ajuste anual",
    script:
      "Gracias por decírmelo. Las tarifas nuevas empiezan a regir desde el 1.º de enero de 2027 y aplican según el valor que usted venía pagando ({{ANTES}} → {{DESPUES}}). Con ese ajuste garantizamos que su servicio siga funcionando con normalidad todo el 2027.",
    dont: "No confirmar valores distintos a los del sistema antes de consultar a Cartera."
  }
];

let contractsDB = null;
let contractKeys = [];
let currentProgram = "masivos";
let activeContext = {
  label: "Ejemplo base",
  before: 30000,
  after: 33000,
  pct: 10
};

const fmtCOP = (n) => "$" + Math.round(n).toLocaleString("es-CO");

function showToast(msg) {
  const t = document.getElementById("toast");
  t.textContent = msg;
  t.classList.remove("hidden");
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => t.classList.add("hidden"), 2200);
}

function copyText(text) {
  navigator.clipboard.writeText(text).then(() => showToast("Copiado al portapapeles"));
}

// Load contracts JSON
async function loadContracts() {
  const statusEl = document.getElementById("db-status");
  try {
    const res = await fetch("data/contracts.json");
    if (!res.ok) throw new Error("HTTP " + res.status);
    contractsDB = await res.json();
    contractKeys = Object.keys(contractsDB);
    statusEl.textContent = `${contractKeys.length.toLocaleString("es-CO")} contratos listos`;
    statusEl.className = "pill pill-ready";
  } catch (err) {
    statusEl.textContent = "Error cargando base";
    console.error(err);
  }
}

// Search logic
function searchContract(rawId) {
  const cid = rawId.trim().toUpperCase();
  if (!cid || !contractsDB) return;

  document.getElementById("suggestions").classList.add("hidden");
  const foundCard = document.getElementById("contract-found");
  const notFoundCard = document.getElementById("contract-not-found");

  if (Object.prototype.hasOwnProperty.call(contractsDB, cid)) {
    const [cuota, inc, fin] = contractsDB[cid];
    const diffMes = fin - cuota;
    const diffDia = Math.max(1, Math.round(diffMes / 30));
    const pct = cuota > 0 ? ((inc - cuota) / cuota) * 100 : 0;

    document.getElementById("res-id").textContent = `Contrato ${cid}`;
    document.getElementById("res-pct").textContent = `${pct.toFixed(2).replace(".", ",")}%`;
    document.getElementById("res-cuota").textContent = fmtCOP(cuota);
    document.getElementById("res-inc").textContent = fmtCOP(inc);
    document.getElementById("res-final").textContent = fmtCOP(fin);
    document.getElementById("res-diff-text").textContent =
      `Sube ${fmtCOP(diffMes)} al mes (aprox. ${fmtCOP(diffDia)} diarios).`;

    foundCard.classList.remove("hidden");
    notFoundCard.classList.add("hidden");

    setContext(`Contrato ${cid}`, cuota, fin, pct);
  } else {
    document.getElementById("notfound-id").textContent = `Contrato ${cid}`;
    foundCard.classList.add("hidden");
    notFoundCard.classList.remove("hidden");
  }
}

function updateSuggestions(val) {
  const q = val.trim().toUpperCase();
  const box = document.getElementById("suggestions");
  if (q.length < 3 || !contractKeys.length) {
    box.classList.add("hidden");
    return;
  }
  const matches = [];
  for (let i = 0; i < contractKeys.length; i++) {
    if (contractKeys[i].startsWith(q)) {
      matches.push(contractKeys[i]);
      if (matches.length >= 8) break;
    }
  }
  if (!matches.length) {
    box.classList.add("hidden");
    return;
  }
  box.innerHTML = matches
    .map((k) => {
      const [c, , f] = contractsDB[k];
      return `<div class="suggestion-item" data-id="${k}"><strong>${k}</strong><span>${fmtCOP(c)} → ${fmtCOP(f)}</span></div>`;
    })
    .join("");
  box.classList.remove("hidden");
}

// Calculator logic
function renderRateTable(activeIdx = -1) {
  const cfg = RATES[currentProgram];
  document.getElementById("table-title").textContent = cfg.title;
  const tbody = document.getElementById("rate-table-body");
  tbody.innerHTML = cfg.rows
    .map(
      (r, idx) => `
      <tr class="${idx === activeIdx ? "active-row" : ""}">
        <td>${r.label}</td>
        <td>${(r.pct * 100).toFixed(2).replace(".", ",")}%</td>
      </tr>`
    )
    .join("");
}

function calculateManual() {
  const raw = parseFloat(document.getElementById("calc-cuota").value);
  const resBox = document.getElementById("calc-result");
  if (isNaN(raw) || raw <= 0) {
    resBox.classList.add("hidden");
    renderRateTable(-1);
    return;
  }

  const rows = RATES[currentProgram].rows;
  let matchIdx = rows.findIndex((r) => raw >= r.min && raw < r.max);
  if (matchIdx === -1) matchIdx = rows.length - 1;
  const rule = rows[matchIdx];

  const exact = raw * (1 + rule.pct);
  const finalRounded = Math.ceil(exact / 100) * 100;
  const diffMes = finalRounded - raw;
  const diffDia = Math.max(1, Math.round(diffMes / 30));

  document.getElementById("calc-range-label").textContent = `Rango: ${rule.label}`;
  document.getElementById("calc-pct-badge").textContent = `${(rule.pct * 100).toFixed(2).replace(".", ",")}%`;
  document.getElementById("calc-out-base").textContent = fmtCOP(raw);
  document.getElementById("calc-out-exact").textContent = fmtCOP(exact);
  document.getElementById("calc-out-final").textContent = fmtCOP(finalRounded);
  document.getElementById("calc-diff-text").textContent =
    `Diferencia estimada: +${fmtCOP(diffMes)}/mes (+${fmtCOP(diffDia)}/día)`;

  resBox.classList.remove("hidden");
  renderRateTable(matchIdx);
}

// Objections Context & Rendering
function setContext(label, before, after, pct = null) {
  const computedPct = pct !== null ? pct : before > 0 ? ((after - before) / before) * 100 : 0;
  activeContext = { label, before, after, pct: computedPct };
  const diffMes = Math.max(0, after - before);
  const diffDia = Math.max(1, Math.round(diffMes / 30));
  document.getElementById("obj-context-summary").textContent =
    `${label}: ${fmtCOP(before)} → ${fmtCOP(after)} (+${fmtCOP(diffMes)}/mes · +${fmtCOP(diffDia)}/día)`;
  document.getElementById("ctx-before").value = before;
  document.getElementById("ctx-after").value = after;
  renderObjections();
}

function fillTemplate(str) {
  const diffMes = Math.max(0, activeContext.after - activeContext.before);
  const diffDia = Math.max(1, Math.round(diffMes / 30));
  return str
    .replaceAll("{{ANTES}}", fmtCOP(activeContext.before))
    .replaceAll("{{DESPUES}}", fmtCOP(activeContext.after))
    .replaceAll("{{DIFF_MES}}", fmtCOP(diffMes))
    .replaceAll("{{DIFF_DIA}}", fmtCOP(diffDia))
    .replaceAll("{{PCT}}", activeContext.pct.toFixed(1).replace(".0", ""));
}

let activeCat = "all";
function renderObjections() {
  const q = document.getElementById("obj-search").value.trim().toLowerCase();
  const grid = document.getElementById("objections-grid");

  const filtered = OBJECTIONS.filter((o) => {
    const matchCat = activeCat === "all" || o.cat === activeCat;
    const matchQ =
      !q ||
      o.title.toLowerCase().includes(q) ||
      o.keywords.includes(q) ||
      o.script.toLowerCase().includes(q);
    return matchCat && matchQ;
  });

  grid.innerHTML = filtered
    .map((o) => {
      const title = fillTemplate(o.title);
      const script = fillTemplate(o.script);
      return `
        <article class="obj-card">
          <div><span class="badge badge-teal">${o.tag}</span></div>
          <h3>${title}</h3>
          <div class="obj-script"><strong>Qué decir:</strong> ${script}</div>
          <div class="obj-dont"><strong>Alerta Cartera:</strong> ${o.dont}</div>
          <div class="obj-footer">
            <button type="button" class="btn btn-secondary btn-sm copy-script-btn" data-script="${script.replace(/"/g, "&quot;")}">
              📋 Copiar guion
            </button>
          </div>
        </article>`;
    })
    .join("");
}

// Tabs
function switchTab(tabName) {
  document.querySelectorAll(".tab").forEach((t) => {
    t.classList.toggle("active", t.dataset.tab === tabName);
  });
  document.querySelectorAll(".tab-panel").forEach((p) => {
    p.classList.toggle("active", p.id === `tab-${tabName}`);
  });
}

// Init Events
document.addEventListener("DOMContentLoaded", () => {
  loadContracts();
  renderRateTable(-1);
  renderObjections();

  document.querySelectorAll(".tab").forEach((btn) => {
    btn.addEventListener("click", () => switchTab(btn.dataset.tab));
  });

  // Search form
  const input = document.getElementById("contract-input");
  document.getElementById("search-form").addEventListener("submit", (e) => {
    e.preventDefault();
    searchContract(input.value);
  });
  document.getElementById("btn-clear-contract").addEventListener("click", () => {
    input.value = "";
    document.getElementById("suggestions").classList.add("hidden");
    document.getElementById("contract-found").classList.add("hidden");
    document.getElementById("contract-not-found").classList.add("hidden");
    input.focus();
  });
  input.addEventListener("input", () => updateSuggestions(input.value));
  document.getElementById("suggestions").addEventListener("click", (e) => {
    const item = e.target.closest(".suggestion-item");
    if (!item) return;
    input.value = item.dataset.id;
    searchContract(item.dataset.id);
  });

  document.querySelectorAll(".quick-examples .chip").forEach((c) => {
    c.addEventListener("click", () => {
      input.value = c.dataset.sample;
      searchContract(c.dataset.sample);
    });
  });

  document.getElementById("btn-focus-calc").addEventListener("click", () => {
    document.getElementById("calc-cuota").focus();
    document.getElementById("calculator-card").scrollIntoView({ behavior: "smooth" });
  });

  document.getElementById("btn-copy-contract").addEventListener("click", () => {
    const id = document.getElementById("res-id").textContent;
    const c = document.getElementById("res-cuota").textContent;
    const f = document.getElementById("res-final").textContent;
    const d = document.getElementById("res-diff-text").textContent;
    copyText(`${id} | Cuota 2026: ${c} → Cuota 2027: ${f}. ${d} Vigencia: 1.º de enero de 2027.`);
  });

  document.getElementById("btn-go-objections").addEventListener("click", () => switchTab("objections"));

  // Calculator
  document.querySelectorAll(".prog-btn").forEach((b) => {
    b.addEventListener("click", () => {
      document.querySelectorAll(".prog-btn").forEach((x) => x.classList.remove("active"));
      b.classList.add("active");
      currentProgram = b.dataset.program;
      calculateManual();
    });
  });

  document.getElementById("calc-cuota").addEventListener("input", calculateManual);
  document.getElementById("calc-advance").addEventListener("change", (e) => {
    document.getElementById("calc-advance-note").classList.toggle("hidden", !e.target.checked);
  });

  document.getElementById("btn-copy-calc").addEventListener("click", () => {
    const prog = currentProgram === "masivos" ? "Jardines / Masivos" : "RM";
    const base = document.getElementById("calc-out-base").textContent;
    const fin = document.getElementById("calc-out-final").textContent;
    const pct = document.getElementById("calc-pct-badge").textContent;
    copyText(`Cálculo ${prog} (${pct}): Cuota actual ${base} → Cuota estimada 2027: ${fin}.`);
  });

  document.getElementById("btn-calc-objections").addEventListener("click", () => {
    const raw = parseFloat(document.getElementById("calc-cuota").value) || 30000;
    const rows = RATES[currentProgram].rows;
    const rule = rows.find((r) => raw >= r.min && raw < r.max) || rows[rows.length - 1];
    const fin = Math.ceil((raw * (1 + rule.pct)) / 100) * 100;
    const prog = currentProgram === "masivos" ? "Jardines / Masivos" : "RM";
    setContext(`Cálculo ${prog}`, raw, fin, rule.pct * 100);
    switchTab("objections");
  });

  // Objections
  document.getElementById("btn-apply-ctx").addEventListener("click", () => {
    const b = parseFloat(document.getElementById("ctx-before").value) || 30000;
    const a = parseFloat(document.getElementById("ctx-after").value) || 33000;
    setContext("Valor manual", b, a);
  });
  document.getElementById("obj-search").addEventListener("input", renderObjections);
  document.querySelectorAll(".obj-filters .chip").forEach((c) => {
    c.addEventListener("click", () => {
      document.querySelectorAll(".obj-filters .chip").forEach((x) => x.classList.remove("active"));
      c.classList.add("active");
      activeCat = c.dataset.cat;
      renderObjections();
    });
  });
  document.getElementById("objections-grid").addEventListener("click", (e) => {
    const btn = e.target.closest(".copy-script-btn");
    if (btn) copyText(btn.dataset.script);
  });

  // Copy circular
  document.getElementById("btn-copy-circular").addEventListener("click", () => {
    const txt = document.getElementById("circular-full-text").innerText.trim();
    copyText(txt);
  });

  // Modal
  const modal = document.getElementById("policy-modal");
  document.getElementById("btn-open-policy").addEventListener("click", () => modal.classList.remove("hidden"));
  document.getElementById("btn-close-modal").addEventListener("click", () => modal.classList.add("hidden"));
  document.getElementById("modal-backdrop").addEventListener("click", () => modal.classList.add("hidden"));
});
