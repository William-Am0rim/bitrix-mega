import { prisma } from "../lib/prisma";

interface CreateExpenseData {
  Id_solicitacao: string;
  Solicitante: string;
  Loja: string;
  Gestor_imediato: string;
  Lancamento: string;
  Valor_reembolso: number;
  Valor_devolucao: number;
}

interface UpdateExpenseData {
  Id_solicitacao?: string;
  Solicitante?: string;
  Loja?: string;
  Gestor_imediato?: string;
  Lancamento?: string;
  Valor_reembolso?: number;
  Valor_devolucao?: number;
}

export class ExpensesRepository {
  async findAll() {
    return prisma.expenses.findMany({
      orderBy: { createdAt: "desc" },
    });
  }

  async findById(id: string) {
    return prisma.expenses.findUnique({
      where: { id },
    });
  }

  async create(data: CreateExpenseData) {
    return prisma.expenses.create({ data });
  }

  async update(id: string, data: UpdateExpenseData) {
    return prisma.expenses.update({
      where: { id },
      data,
    });
  }

  async delete(id: string) {
    return prisma.expenses.delete({
      where: { id },
    });
  }
}
