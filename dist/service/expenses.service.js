"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ExpensesService = void 0;
const expenses_repository_1 = require("../repository/expenses.repository");
const repository = new expenses_repository_1.ExpensesRepository();
class ExpensesService {
    async findAll() {
        return repository.findAll();
    }
    async findById(id) {
        const expense = await repository.findById(id);
        if (!expense) {
            throw new Error("Expense not found");
        }
        return expense;
    }
    async create(data) {
        return repository.create(data);
    }
    async update(id, data) {
        await this.findById(id);
        return repository.update(id, data);
    }
    async delete(id) {
        await this.findById(id);
        return repository.delete(id);
    }
}
exports.ExpensesService = ExpensesService;
//# sourceMappingURL=expenses.service.js.map