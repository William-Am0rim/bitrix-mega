import { Router } from "express";
import { routerExpenses } from "./expenses";

export const router = Router()

router.use("/v1/expenses", routerExpenses)