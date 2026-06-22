"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ExpensesService = void 0;
const expenses_repository_1 = require("../repository/expenses.repository");
const bcrypt_1 = require("bcrypt");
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
    async create(name, password) {
        const passwordHashed = (0, bcrypt_1.hashSync)(password, 8);
        return repository.create({
            name,
            password: passwordHashed
        });
    }
    async update(id, data) {
        await this.findById(id);
        const updatedData = { ...data };
        if (data.password) {
            updatedData.password = (0, bcrypt_1.hashSync)(data.password, 8);
        }
        return repository.update(id, updatedData);
    }
    async delete(id) {
        await this.findById(id);
        return repository.delete(id);
    }
}
exports.ExpensesService = ExpensesService;
//# sourceMappingURL=expenses.service.js.map