"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.router = void 0;
const express_1 = require("express");
const expenses_1 = require("./expenses");
exports.router = (0, express_1.Router)();
exports.router.use("/v1/expenses", expenses_1.routerExpenses);
//# sourceMappingURL=index.js.map