import { Router } from "express";
import { ExpensesController } from "../controller/Expenses.controller";
import { apiKeyMiddleware } from "../middleware/apiKey.middleware";

export const routerExpenses = Router()
const expensesController = new ExpensesController()

routerExpenses.use(apiKeyMiddleware)

routerExpenses.get("/", expensesController.findAll)
routerExpenses.get("/:id", expensesController.findById)
routerExpenses.post("/", expensesController.create)
routerExpenses.put("/:id", expensesController.update)
routerExpenses.delete("/:id", expensesController.delete)
