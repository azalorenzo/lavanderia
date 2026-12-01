export const services = [
    { id: 108, client: "Lucía Hernández", type: "Por encargo", state: "washing", time: "11:42", items: "5 kg de ropa" },
    { id: 107, client: "Mateo Ramírez", type: "Autoservicio", state: "washing", time: "11:28", items: "3 kg de ropa" },
    { id: 106, client: "Elena Torres", type: "Por encargo", state: "ready", time: "11:10", items: "1 edredón matrimonial" },
    { id: 105, client: "Daniel Mendoza", type: "Por encargo", state: "pending", time: "10:56", items: "2 kg de ropa" },
    { id: 104, client: "Sofía Ruiz", type: "Autoservicio", state: "washing", time: "10:40", items: "4 kg de ropa" },
    { id: 103, client: "Camila Reyes", type: "Por encargo", state: "ready", time: "10:22", items: "2 cobijas" },
    { id: 102, client: "Daniel Mendoza", type: "Por encargo", state: "delivered", time: "09:50", items: "1 edredón individual" }
];

export const machines = [
    { code: "L-01", kind: "Lavadora", capacity: 12, state: "available" },
    { code: "L-02", kind: "Lavadora", capacity: 12, state: "busy" },
    { code: "L-03", kind: "Lavadora", capacity: 18, state: "busy" },
    { code: "S-01", kind: "Secadora", capacity: 15, state: "available" },
    { code: "S-02", kind: "Secadora", capacity: 15, state: "busy" },
    { code: "L-04", kind: "Lavadora", capacity: 18, state: "offline" }
];

export const payments = [
    { code: "P-085", service: 108, method: "Tarjeta", amount: 180, time: "11:43" },
    { code: "P-084", service: 106, method: "Efectivo", amount: 320, time: "11:14" },
    { code: "P-083", service: 104, method: "Efectivo", amount: 90, time: "10:40" },
    { code: "P-082", service: 103, method: "Tarjeta", amount: 460, time: "10:25" },
    { code: "P-081", service: 102, method: "Transferencia", amount: 210, time: "09:54" }
];

export const clients = [
    ["C-021", "Lucía Hernández", "lucia@example.com"],
    ["C-020", "Mateo Ramírez", "mateo@example.com"],
    ["C-019", "Elena Torres", "elena@example.com"],
    ["C-018", "Daniel Mendoza", "daniel@example.com"],
    ["C-017", "Sofía Ruiz", "sofia@example.com"],
    ["C-016", "Camila Reyes", "camila@example.com"]
];

export const employees = [
    ["E-01", "Alma Ríos", "Encargada", "alma.rios"],
    ["E-02", "Omar Vega", "Mostrador", "omar.vega"],
    ["E-03", "Nadia Flores", "Lavado", "nadia.flores"]
];
