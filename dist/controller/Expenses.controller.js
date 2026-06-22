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
            const valorReembolso = Number(Valor_reembolso);
            const valorDevolucao = Number(Valor_devolucao);
            if (isNaN(valorReembolso) || isNaN(valorDevolucao)) {
                res.status(400).json({ message: "Valor_reembolso e Valor_devolucao devem ser números" });
                return;
            }
            const expense = await service.create({ Id_solicitacao, Solicitante, Loja, Gestor_imediato, Lancamento, Valor_reembolso: valorReembolso, Valor_devolucao: valorDevolucao });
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
            const data = { Id_solicitacao, Solicitante, Loja, Gestor_imediato, Lancamento };
            if (Valor_reembolso !== undefined) {
                const v = Number(Valor_reembolso);
                if (isNaN(v)) {
                    res.status(400).json({ message: "Valor_reembolso deve ser um número" });
                    return;
                }
                data.Valor_reembolso = v;
            }
            if (Valor_devolucao !== undefined) {
                const v = Number(Valor_devolucao);
                if (isNaN(v)) {
                    res.status(400).json({ message: "Valor_devolucao deve ser um número" });
                    return;
                }
                data.Valor_devolucao = v;
            }
            const expense = await service.update(id, data);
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