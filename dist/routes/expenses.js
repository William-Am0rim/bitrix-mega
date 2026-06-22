"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.routerExpenses = void 0;
const express_1 = require("express");
const Expenses_controller_1 = require("../controller/Expenses.controller");
const apiKey_middleware_1 = require("../middleware/apiKey.middleware");
exports.routerExpenses = (0, express_1.Router)();
const expensesController = new Expenses_controller_1.ExpensesController();
exports.routerExpenses.use(apiKey_middleware_1.apiKeyMiddleware);
exports.routerExpenses.get("/", expensesController.findAll);
exports.routerExpenses.get("/:id", expensesController.findById);
exports.routerExpenses.post("/", expensesController.create);
exports.routerExpenses.put("/:id", expensesController.update);
exports.routerExpenses.delete("/:id", expensesController.delete);
//# sourceMappingURL=expenses.js.map