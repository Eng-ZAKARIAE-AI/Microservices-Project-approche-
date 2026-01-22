"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const dotenv_1 = __importDefault(require("dotenv"));
const notificationRoutes_1 = __importDefault(require("./routes/notificationRoutes"));
dotenv_1.default.config();
const app = (0, express_1.default)();
const PORT = process.env.PORT || 3003;
// Middleware
app.use((0, cors_1.default)());
app.use(express_1.default.json());
app.use(express_1.default.urlencoded({ extended: true }));
// Health check
app.get("/health", (req, res) => {
    res.status(200).json({
        status: "ok",
        service: "notification-service",
        timestamp: new Date().toISOString(),
    });
});
// Routes
app.use("/api/notifications", notificationRoutes_1.default);
// 404 Handler
app.use((req, res) => {
    res.status(404).json({
        error: "Route not found",
        path: req.path,
        method: req.method,
    });
});
// Error handler
app.use((err, req, res) => {
    console.error("❌ Error:", err);
    res.status(err.status || 500).json({
        error: err.message || "Internal server error",
        details: process.env.NODE_ENV === "development" ? err.stack : undefined,
    });
});
// Start server
app.listen(PORT, () => {
    console.log(`
╔════════════════════════════════════════════╗
║   🔔 Notification Service Started         ║
║   Port: ${PORT}                              ║
║   Environment: ${process.env.NODE_ENV || "development"}            ║
╚════════════════════════════════════════════╝
  `);
});
exports.default = app;
//# sourceMappingURL=index.js.map