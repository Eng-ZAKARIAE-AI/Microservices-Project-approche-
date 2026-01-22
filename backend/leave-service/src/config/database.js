"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const pool2 = new (require("pg")).Pool({
    user: process.env.DB_USER || "postgres",
    password: process.env.DB_PASSWORD || "password",
    host: process.env.DB_HOST || "localhost",
    port: Number(process.env.DB_PORT) || 5432,
    database: process.env.DB_NAME || "gestion_conges",
});
exports.default = pool2;
//# sourceMappingURL=database.js.map