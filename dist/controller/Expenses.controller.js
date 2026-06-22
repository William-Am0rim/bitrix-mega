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
            const id = req.params.id;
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
            const { Id_solicitacao, Solicitante, Loja, Gestor_imediato, Lancamento, Valor_reembolso, Valor_devolucao } = req.body;
            if (!Id_solicitacao || !Solicitante || !Loja || !Gestor_imediato || !Lancamento || Valor_reembolso === undefined || Valor_devolucao === undefined) {
                res.status(400).json({ message: "Todos os campos são obrigatórios: Id_solicitacao, Solicitante, Loja, Gestor_imediato, Lancamento, Valor_reembolso, Valor_devolucao" });
                return;
            }
            const expense = await service.create({ Id_solicitacao, Solicitante, Loja, Gestor_imediato, Lancamento, Valor_reembolso, Valor_devolucao });
            res.status(201).json(expense);
        }
        catch (error) {
            console.log(error);
            const prismaError = error;
            if (prismaError.code === "P2002") {
                res.status(409).json({ message: "Já existe uma despesa com esse Id_solicitacao ou Lancamento" });
                return;
            }
            res.status(500).json({ message: "Internal server error" });
        }
    }
    async update(req, res) {
        try {
            const id = req.params.id;
            const { Id_solicitacao, Solicitante, Loja, Gestor_imediato, Lancamento, Valor_reembolso, Valor_devolucao } = req.body;
            const expense = await service.update(id, { Id_solicitacao, Solicitante, Loja, Gestor_imediato, Lancamento, Valor_reembolso, Valor_devolucao });
            res.json(expense);
        }
        catch (error) {
            if (error instanceof Error && error.message === "Expense not found") {
                res.status(404).json({ message: error.message });
                return;
            }
            const prismaError = error;
            if (prismaError.code === "P2002") {
                res.status(409).json({ message: "Já existe uma despesa com esse Id_solicitacao ou Lancamento" });
                return;
            }
            res.status(500).json({ message: "Internal server error" });
        }
    }
    async delete(req, res) {
        try {
            const id = req.params.id;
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