"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ExpensesController = void 0;
const expenses_service_1 = require("../service/expenses.service");
const service = new expenses_service_1.ExpensesService();
class ExpensesController {
    async findAll(_req, res) {
        try {
            const expenses = await service.findAll();
            res.json(expenses);
        }
        catch (error) {
            res.status(500).json({ message: "Internal server error" });
        }
    }
    async findById(req, res) {
        try {
            const { id } = req.params;
            const expense = await service.findById(id);
            res.json(expense);
        }
        catch (error) {
            if (error instanceof Error && error.message === "Expense not found") {
                res.status(404).json({ message: error.message });
                return;
            }
            res.status(500).json({ message: "Internal server error" });
        }
    }
    async create(req, res) {
        try {
            const { name, password } = req.body;
            if (!name || !password) {
                res.status(400).json({ message: "name and password are required" });
                return;
            }
            const expense = await service.create(name, password);
            res.status(201).json(expense);
        }
        catch (error) {
            console.log(error);
            res.status(500).json({ message: "Internal server error" });
        }
    }
    async update(req, res) {
        try {
            const { id } = req.params;
            const { name, password } = req.body;
            const expense = await service.update(id, { name, password });
            res.json(expense);
        }
        catch (error) {
            if (error instanceof Error && error.message === "Expense not found") {
                res.status(404).json({ message: error.message });
                return;
            }
            res.status(500).json({ message: "Internal server error" });
        }
    }
    async delete(req, res) {
        try {
            const { id } = req.params;
            await service.delete(id);
            res.status(204).send();
        }
        catch (error) {
            if (error instanceof Error && error.message === "Expense not found") {
                res.status(404).json({ message: error.message });
                return;
            }
            res.status(500).json({ message: "Internal server error" });
        }
    }
}
exports.ExpensesController = ExpensesController;
//# sourceMappingURL=Expenses.controller.js.map