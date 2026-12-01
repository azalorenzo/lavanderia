import { clients, employees, machines, payments, services as exampleServices } from "./ejemplos.js";

const statusLabels = {
    pending: "En cola", washing: "En proceso", ready: "Listo", delivered: "Entregado",
    available: "Disponible", busy: "En uso", offline: "Fuera de servicio"
};

const byId = (id) => document.getElementById(id);
const view = byId("view");
const mainNavigation = byId("main-navigation");
const menuToggle = byId("menu-toggle");
const sidebar = mainNavigation.closest(".sidebar");
const newServiceDialog = byId("new-service-dialog");
const serviceDialog = byId("service-dialog");
const serviceFilters = byId("service-filters");
const { page, servicesPath } = document.body.dataset;
const currency = new Intl.NumberFormat("es-MX", { style: "currency", currency: "MXN", maximumFractionDigits: 0 });
const timeFormat = new Intl.DateTimeFormat("es-MX", { hour: "2-digit", minute: "2-digit", hourCycle: "h23" });
const svgNamespace = "http://www.w3.org/2000/svg";
const demoKey = "lavanderia.servicios-demo";
const flashKey = "lavanderia.ultimo-servicio";
let demoServices = readDemoServices(performance.getEntriesByType("navigation")[0]?.type === "reload");
let services = [...demoServices, ...exampleServices];
let notificationTimer;

function readDemoServices(reset = false) {
    try {
        if (reset) {
            sessionStorage.removeItem(demoKey);
            sessionStorage.removeItem(flashKey);
        }
        return JSON.parse(sessionStorage.getItem(demoKey)) ?? [];
    } catch {
        return [];
    }
}

function element(tag, className = "", content = "") {
    const node = document.createElement(tag);
    if (className) node.className = className;
    node.textContent = content;
    return node;
}

function icon(name) {
    const svg = document.createElementNS(svgNamespace, "svg");
    const use = document.createElementNS(svgNamespace, "use");
    svg.setAttribute("class", "icon");
    svg.setAttribute("aria-hidden", "true");
    use.setAttribute("href", "#icon-" + name);
    svg.append(use);
    return svg;
}

function statusBadge(state) {
    return element("span", "status status-" + state, statusLabels[state]);
}

function serviceCode(id) {
    return "S-" + String(id).padStart(3, "0");
}

function table(headers, rows, label, className = "") {
    const wrapper = element("div", "table-wrap");
    const grid = element("table", "data-table " + className);
    grid.setAttribute("aria-label", label);
    const header = grid.createTHead().insertRow();
    headers.forEach((title) => {
        const cell = element("th", "", title);
        cell.scope = "col";
        header.append(cell);
    });
    const body = grid.createTBody();
    rows.forEach((values) => {
        const row = body.insertRow();
        values.forEach((value) => {
            const cell = row.insertCell();
            if (value instanceof Node) {
                cell.append(value);
            } else {
                cell.textContent = value;
            }
        });
    });
    wrapper.append(grid);
    return wrapper;
}

function serviceTable(records, label) {
    const rows = records.map((service) => {
        const link = element("button", "order-link", serviceCode(service.id));
        link.type = "button";
        link.dataset.serviceId = service.id;
        link.setAttribute("aria-label", "Ver detalle de " + serviceCode(service.id));
        return [link, service.client, service.type, statusBadge(service.state), element("span", "nowrap", service.time)];
    });
    return table(["Folio", "Cliente", "Tipo", "Estado", "Hora"], rows, label, "table-services");
}

function machineIcon() {
    const mark = element("span", "machine-badge");
    mark.append(icon("machine"));
    return mark;
}

function machineDescription(machine) {
    return `${machine.kind} · ${machine.capacity} kg`;
}

function renderSummary() {
    const open = services.filter((service) => ["pending", "washing"].includes(service.state)).length;
    const ready = services.filter((service) => service.state === "ready").length;
    const inUse = machines.filter((machine) => machine.state === "busy").length;
    const available = machines.filter((machine) => machine.state === "available").length;
    const total = payments.reduce((sum, payment) => sum + payment.amount, 0);
    byId("metric-open").textContent = open;
    byId("metric-machines").replaceChildren(String(inUse), element("small", "", " / " + machines.length));
    byId("machine-note").textContent = `${available} ${available === 1 ? "equipo disponible" : "equipos disponibles"}`;
    byId("metric-ready").textContent = ready;
    byId("metric-paid").textContent = currency.format(total);
    byId("payment-note").textContent = `${payments.length} ${payments.length === 1 ? "pago registrado" : "pagos registrados"}`;
    byId("recent-services").replaceChildren(serviceTable(services.slice(0, 6), "Servicios recientes"));
    const recentMachines = machines.slice(0, 4).map((machine) => {
        const row = element("li");
        const summary = element("div");
        summary.append(element("strong", "", machine.code), element("p", "", machineDescription(machine)));
        row.append(machineIcon(), summary, statusBadge(machine.state));
        return row;
    });
    byId("machine-list").replaceChildren(...recentMachines);
}

function normalize(value) {
    return value.normalize("NFD").replace(/\p{Diacritic}/gu, "").trim().toLowerCase();
}

function renderServices() {
    const values = new FormData(serviceFilters);
    const query = normalize(values.get("query"));
    const state = values.get("state");
    const matches = services.filter((service) => {
        const searchable = normalize(`${serviceCode(service.id)} ${service.client}`);
        return searchable.includes(query) && (!state || service.state === state);
    });
    const content = matches.length ? serviceTable(matches, "Servicios") : element("p", "empty-state", "No hay servicios que coincidan con la búsqueda.");
    byId("services-list").replaceChildren(content);
    byId("service-count").textContent = `${matches.length} ${matches.length === 1 ? "servicio" : "servicios"}`;
}

function renderMachines() {
    const cards = machines.map((machine) => {
        const card = element("article", "machine-card");
        const header = element("header");
        header.append(machineIcon(), statusBadge(machine.state));
        card.append(header, element("h2", "", machine.code), element("p", "", machineDescription(machine)));
        return card;
    });
    byId("machine-grid").append(...cards);
}

function renderDirectory(route) {
    const directories = {
        clientes: { columns: ["Clave", "Nombre", "Correo"], rows: clients },
        empleados: { columns: ["Clave", "Nombre", "Puesto", "Usuario"], rows: employees },
        pagos: {
            columns: ["Folio de pago", "Servicio", "Método", "Importe", "Hora"],
            rows: payments.map((payment) => [payment.code, serviceCode(payment.service), payment.method, currency.format(payment.amount), payment.time])
        }
    };
    const directory = directories[route];
    byId("directory-table").append(table(directory.columns, directory.rows, byId("directory-title").textContent));
}

function setMenu(expanded) {
    sidebar.classList.toggle("is-expanded", expanded);
    menuToggle.setAttribute("aria-expanded", String(expanded));
    menuToggle.setAttribute("aria-label", expanded ? "Cerrar menú" : "Abrir menú");
}

function redirectLegacyLink() {
    const oldRoute = window.location.hash.slice(1);
    const link = [...mainNavigation.querySelectorAll("[data-route]")].find((item) => item.dataset.route === oldRoute);
    if (link && oldRoute !== page) window.location.replace(link.href);
}

function showServiceDetail(id) {
    const service = services.find((entry) => entry.id === id);
    if (!service) return;
    byId("service-detail-title").textContent = serviceCode(service.id);
    const fields = [
        ["Cliente", service.client], ["Tipo", service.type], ["Estado", statusBadge(service.state)],
        ["Hora de registro", service.time], ["Carga", service.items || "Sin detalle"]
    ];
    const details = fields.map(([label, value]) => {
        const row = element("div");
        const data = element("dd");
        data.append(value);
        row.append(element("dt", "", label), data);
        return row;
    });
    byId("service-detail").replaceChildren(...details);
    serviceDialog.showModal();
}

function notify(message) {
    window.clearTimeout(notificationTimer);
    byId("notification").textContent = message;
    notificationTimer = window.setTimeout(() => { byId("notification").textContent = ""; }, 4200);
}

document.querySelector(".skip-link").addEventListener("click", (event) => {
    event.preventDefault();
    byId("page-title").focus();
});
menuToggle.addEventListener("click", () => setMenu(menuToggle.getAttribute("aria-expanded") !== "true"));
mainNavigation.addEventListener("click", (event) => {
    const link = event.target.closest("[data-route]");
    if (!link) return;
    setMenu(false);
    if (link.dataset.route === page && !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey) {
        event.preventDefault();
        byId("page-title").focus();
    }
});
if (page === "resumen") {
    redirectLegacyLink();
    window.addEventListener("hashchange", redirectLegacyLink);
}
window.addEventListener("pageshow", (event) => {
    if (!event.persisted) return;
    demoServices = readDemoServices();
    services = [...demoServices, ...exampleServices];
    if (page === "resumen") renderSummary();
    if (page === "servicios") renderServices();
});
document.querySelector("[data-new-service]").addEventListener("click", () => newServiceDialog.showModal());
document.querySelectorAll("[data-dismiss]").forEach((button) => {
    button.addEventListener("click", () => button.closest("dialog").close());
});
view.addEventListener("click", (event) => {
    const link = event.target.closest("[data-service-id]");
    if (link) showServiceDetail(Number(link.dataset.serviceId));
});

const serviceForm = byId("new-service-form");
const clientInput = serviceForm.elements.namedItem("client");
clientInput.addEventListener("input", () => clientInput.setCustomValidity(""));
serviceForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const values = new FormData(serviceForm);
    const client = values.get("client").trim();
    if (!client) {
        clientInput.setCustomValidity("Escribe el nombre del cliente.");
        clientInput.reportValidity();
        return;
    }
    const id = services[0].id + 1;
    const entry = { id, client, type: values.get("type"), state: "pending", time: timeFormat.format(new Date()), items: values.get("items").trim() };
    demoServices.unshift(entry);
    services.unshift(entry);
    serviceForm.reset();
    newServiceDialog.close();
    const message = "Servicio " + serviceCode(id) + " agregado a la demostración.";
    try {
        sessionStorage.setItem(demoKey, JSON.stringify(demoServices));
        if (page !== "servicios") {
            sessionStorage.setItem(flashKey, message);
            window.location.assign(servicesPath);
            return;
        }
    } catch {
        // The demonstration can still keep changes in memory for this page.
    }
    if (page === "servicios") {
        serviceFilters.reset();
        renderServices();
    }
    if (page === "resumen") renderSummary();
    notify(message);
});

if (page === "resumen") {
    const dateLabel = byId("current-date");
    dateLabel.append(icon("calendar"), new Intl.DateTimeFormat("es-MX", { weekday: "long", day: "numeric", month: "long" }).format(new Date()));
    renderSummary();
} else if (page === "servicios") {
    serviceFilters.addEventListener("input", renderServices);
    serviceFilters.addEventListener("submit", (event) => event.preventDefault());
    renderServices();
    try {
        const message = sessionStorage.getItem(flashKey);
        if (message) {
            sessionStorage.removeItem(flashKey);
            notify(message);
        }
    } catch {
        // There is no pending notification when session storage is unavailable.
    }
} else if (page === "maquinas") {
    renderMachines();
} else {
    renderDirectory(page);
}
