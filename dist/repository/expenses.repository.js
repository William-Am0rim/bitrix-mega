"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ExpensesRepository = void 0;
const prisma_1 = require("../lib/prisma");
class ExpensesRepository {
    async findAll() {
        return prisma_1.prisma.expenses.findMany({
            orderBy: { createdAt: "desc" },
        });
    }
    async findById(id) {
        return prisma_1.prisma.expenses.findUnique({
            where: { id },
        });
    }
    async create(data) {
        return prisma_1.prisma.expenses.create({ data });
    }
    async update(id, data) {
        return prisma_1.prisma.expenses.update({
            where: { id },
            data,
        });
    }
    async delete(id) {
        return prisma_1.prisma.expenses.delete({
            where: { id },
        });
    }
}
exports.ExpensesRepository = ExpensesRepository;
//# sourceMappingURL=expenses.repository.js.map