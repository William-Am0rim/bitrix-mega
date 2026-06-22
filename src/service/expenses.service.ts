import { ExpensesRepository } from "../repository/expenses.repository";

const repository = new ExpensesRepository();

export class ExpensesService {
  async findAll() {
    return repository.findAll();
  }

  async findById(id: string) {
    const expense = await repository.findById(id);

    if (!expense) {
      throw new Error("Expense not found");
    }

    return expense;
  }

  async create(data: {
    Id_solicitacao: string;
    Solicitante: string;
    Loja: string;
    Gestor_imediato: string;
    Lancamento: string;
    Valor_reembolso: number;
    Valor_devolucao: number;
  }) {
    return repository.create(data);
  }

  async update(id: string, data: {
    Id_solicitacao?: string;
    Solicitante?: string;
    Loja?: string;
    Gestor_imediato?: string;
    Lancamento?: string;
    Valor_reembolso?: number;
    Valor_devolucao?: number;
  }) {
    await this.findById(id);
    return repository.update(id, data);
  }

  async delete(id: string) {
    await this.findById(id);
    return repository.delete(id);
  }
}
