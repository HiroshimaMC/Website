/*
  Warnings:

  - The primary key for the `discord_invites` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - The `_id` column on the `discord_invites` table would be dropped and recreated. This will lead to data loss if there is data in the column.

*/
-- AlterTable
ALTER TABLE "discord_invites" DROP CONSTRAINT "discord_invites_pkey",
DROP COLUMN "_id",
ADD COLUMN     "_id" SERIAL NOT NULL,
ADD CONSTRAINT "discord_invites_pkey" PRIMARY KEY ("_id");

-- CreateIndex
CREATE UNIQUE INDEX "discord_invites__id_key" ON "discord_invites"("_id");
