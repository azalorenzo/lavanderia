import { employees, machines, payments, services as exampleServices } from "./ejemplos.js";

const statusLabels = {
    pending: "En cola", washing: "En proceso", ready: "Listo", delivered: "Entregado", cancelled: "Cancelado",
    available: "Disponible", busy: "En uso", offline: "Fuera de servicio"
};
const serviceStates = {
    Pendiente: "pending", "En proceso": "washing", Listo: "ready", Entregado: "delivered", Cancelado: "cancelled"
};

const byId = (id) => document.getElementById(id);
const view = byId("view");
const mainNavigation = byId("main-navigation");
const menuToggle = byId("menu-toggle");
const sidebar = mainNavigation.closest(".sidebar");
const newServiceDialog = byId("new-service-dialog");
const serviceDialog = byId("service-dialog");
const serviceFilters = byId("service-filters");
const { page, summaryPath } = document.body.dataset;
const currency = new Intl.NumberFormat("es-MX", { style: "currency", currency: "MXN", maximumFractionDigits: 0 });
const moneyFormat = new Intl.NumberFormat("es-MX", { style: "currency", currency: "MXN" });
const timeFormat = new Intl.DateTimeFormat("es-MX", { hour: "2-digit", minute: "2-digit", hourCycle: "h23", timeZone: "America/Mexico_City" });
const deliveryFormat = new Intl.DateTimeFormat("es-MX", { dateStyle: "short", timeStyle: "short", timeZone: "America/Mexico_City" });
const svgNamespace = "http://www.w3.org/2000/svg";
const demoKey = "lavanderia.servicios-demo";
const flashKey = "lavanderia.ultimo-servicio";
let demoServices = readDemoServices(performance.getEntriesByType("navigation")[0]?.type === "reload");
let summaryServices = [...demoServices, ...exampleServices];
let serviceRecords;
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
    const realServices = page === "servicios";
    const columns = ["Folio", "Cliente", "Tipo", "Estado", realServices ? "Entrega" : "Hora"];
    if (realServices) columns.push("Importe");
    const rows = records.map((service) => {
        const link = element("button", "order-link", serviceCode(service.id));
        link.type = "button";
        link.dataset.serviceId = service.id;
        link.setAttribute("aria-label", "Ver detalle de " + serviceCode(service.id));
        const cells = [link, service.client, service.type, statusBadge(service.state), element("span", "nowrap", service.time)];
        if (realServices) cells.push(moneyFormat.format(service.total));
        return cells;
    });
    return table(columns, rows, label, "table-services");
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
    const open = summaryServices.filter((service) => ["pending", "washing"].includes(service.state)).length;
    const ready = summaryServices.filter((service) => service.state === "ready").length;
    const inUse = machines.filter((machine) => machine.state === "busy").length;
    const available = machines.filter((machine) => machine.state === "available").length;
    const total = payments.reduce((sum, payment) => sum + payment.amount, 0);
    byId("metric-open").textContent = open;
    byId("metric-machines").replaceChildren(String(inUse), element("small", "", " / " + machines.length));
    byId("machine-note").textContent = `${available} ${available === 1 ? "equipo disponible" : "equipos disponibles"}`;
    byId("metric-ready").textContent = ready;
    byId("metric-paid").textContent = currency.format(total);
    byId("payment-note").textContent = `${payments.length} ${payments.length === 1 ? "pago registrado" : "pagos registrados"}`;
    byId("recent-services").replaceChildren(serviceTable(summaryServices.slice(0, 6), "Servicios recientes"));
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
    if (!serviceRecords) return;
    const values = new FormData(serviceFilters);
    const query = normalize(values.get("query"));
    const state = values.get("state");
    const matches = serviceRecords.filter((service) => {
        const searchable = normalize(`${serviceCode(service.id)} ${service.client}`);
        return searchable.includes(query) && (!state || service.state === state);
    });
    const emptyMessage = serviceRecords.length ? "No hay servicios que coincidan con la búsqueda." : "No hay servicios registrados.";
    const content = matches.length ? serviceTable(matches, "Servicios") : element("p", "empty-state", emptyMessage);
    byId("services-list").replaceChildren(content);
    byId("service-count").textContent = `${matches.length} ${matches.length === 1 ? "servicio" : "servicios"}`;
}

async function loadRows(container) {
    const response = await fetch(container.dataset.url);
    if (!response.ok) throw new Error("Error al consultar los datos");
    return response.json();
}

async function loadServices() {
    const container = byId("services-list");
    try {
        const data = await loadRows(container);
        serviceRecords = data.map((service) => ({
            id: service.id_servicio,
            client: service.cliente || "Sin cliente",
            type: service.tipo,
            state: serviceStates[service.estado],
            time: service.fecha_entrega == null ? "Sin programar" : deliveryFormat.format(new Date(service.fecha_entrega)),
            items: service.observaciones,
            total: service.total
        }));
        renderServices();
    } catch {
        container.replaceChildren(element("p", "empty-state", "No se pudieron cargar los servicios."));
    }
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

async function loadDirectory() {
    const container = byId("directory-table");
    const directories = {
        clientes: {
            columns: ["Clave", "Nombre", "Correo"],
            row: (client) => [client.id_cliente, `${client.nombre} ${client.apellidos}`, client.correo ?? "—"],
            empty: "No hay clientes para este filtro."
        },
        pagos: {
            columns: ["Folio de pago", "Servicio", "Método", "Importe", "Hora"],
            row: (payment) => ["P-" + String(payment.id_pago).padStart(3, "0"), serviceCode(payment.id_servicio),
                payment.metodo_pago, moneyFormat.format(payment.monto), timeFormat.format(new Date(payment.fecha_pago))],
            empty: "No hay cobros registrados hoy."
        },
        sinPago: {
            columns: ["Folio", "Tipo", "Estado"],
            row: (service) => [serviceCode(service.id_servicio), service.tipo, statusBadge(serviceStates[service.estado])],
            empty: "No hay servicios sin pago."
        }
    };
    const directory = directories[container.dataset.unpaid === "true" ? "sinPago" : page];
    try {
        const data = await loadRows(container);
        const title = byId("directory-title").textContent;
        container.replaceChildren(data.length
            ? table(directory.columns, data.map(directory.row), title)
            : element("p", "empty-state", directory.empty));
    } catch {
        container.replaceChildren(element("p", "empty-state", "No se pudieron cargar los datos."));
    }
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
    const realServices = page === "servicios";
    const records = realServices ? serviceRecords : summaryServices;
    const service = records?.find((entry) => entry.id === id);
    if (!service) return;
    byId("service-detail-title").textContent = serviceCode(service.id);
    const fields = [
        ["Cliente", service.client], ["Tipo", service.type], ["Estado", statusBadge(service.state)],
        [realServices ? "Entrega" : "Hora de registro", service.time],
        [realServices ? "Observaciones" : "Carga", service.items || "Sin detalle"]
    ];
    if (realServices) fields.push(["Importe", moneyFormat.format(service.total)]);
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
    summaryServices = [...demoServices, ...exampleServices];
    if (page === "resumen") renderSummary();
});
document.querySelector("[data-new-service]")?.addEventListener("click", () => newServiceDialog.showModal());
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
    const id = summaryServices[0].id + 1;
    const entry = { id, client, type: values.get("type"), state: "pending", time: timeFormat.format(new Date()), items: values.get("items").trim() };
    demoServices.unshift(entry);
    summaryServices.unshift(entry);
    serviceForm.reset();
    newServiceDialog.close();
    const message = "Servicio " + serviceCode(id) + " agregado a la demostración.";
    try {
        sessionStorage.setItem(demoKey, JSON.stringify(demoServices));
        if (page !== "resumen") {
            sessionStorage.setItem(flashKey, message);
            window.location.assign(summaryPath);
            return;
        }
    } catch {
        // The demonstration can still keep changes in memory for this page.
    }
    if (page === "resumen") renderSummary();
    notify(message);
});

if (page === "resumen") {
    const dateLabel = byId("current-date");
    dateLabel.append(icon("calendar"), new Intl.DateTimeFormat("es-MX", { weekday: "long", day: "numeric", month: "long" }).format(new Date()));
    renderSummary();
    try {
        const message = sessionStorage.getItem(flashKey);
        if (message) {
            sessionStorage.removeItem(flashKey);
            notify(message);
        }
    } catch {
        // There is no pending notification when session storage is unavailable.
    }
} else if (page === "servicios") {
    serviceFilters.addEventListener("input", renderServices);
    serviceFilters.addEventListener("submit", (event) => event.preventDefault());
    loadServices();
} else if (page === "clientes" || page === "pagos") {
    loadDirectory();
} else if (page === "maquinas") {
    renderMachines();
} else if (page === "empleados") {
    byId("directory-table").append(table(["Clave", "Nombre", "Puesto", "Usuario"], employees, byId("directory-title").textContent));
}
