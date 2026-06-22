/*
  Warnings:

  - You are about to drop the column `name` on the `Expenses` table. All the data in the column will be lost.
  - You are about to drop the column `password` on the `Expenses` table. All the data in the column will be lost.
  - Added the required column `Gestor_imediato` to the `Expenses` table without a default value. This is not possible if the table is not empty.
  - Added the required column `Id_solicitação` to the `Expenses` table without a default value. This is not possible if the table is not empty.
  - Added the required column `Lancamento` to the `Expenses` table without a default value. This is not possible if the table is not empty.
  - Added the required column `Loja` to the `Expenses` table without a default value. This is not possible if the table is not empty.
  - Added the required column `Solicitante` to the `Expenses` table without a default value. This is not possible if the table is not empty.
  - Added the required column `Valor_devolução` to the `Expenses` table without a default value. This is not possible if the table is not empty.
  - Added the required column `Valor_reembolso` to the `Expenses` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Expenses" DROP COLUMN "name",
DROP COLUMN "password",
ADD COLUMN     "Gestor_imediato" TEXT NOT NULL,
ADD COLUMN     "Id_solicitação" TEXT NOT NULL,
ADD COLUMN     "Lancamento" TIMESTAMP(3) NOT NULL,
ADD COLUMN     "Loja" TEXT NOT NULL,
ADD COLUMN     "Solicitante" TEXT NOT NULL,
ADD COLUMN     "Valor_devolução" DOUBLE PRECISION NOT NULL,
ADD COLUMN     "Valor_reembolso" DOUBLE PRECISION NOT NULL;
