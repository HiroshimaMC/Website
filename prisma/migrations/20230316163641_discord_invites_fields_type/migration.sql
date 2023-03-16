/*
  Warnings:

  - Made the column `discordMemberId` on table `discord_invites` required. This step will fail if there are existing NULL values in that column.

*/
-- DropForeignKey
ALTER TABLE "discord_invites" DROP CONSTRAINT "discord_invites_discordMemberId_fkey";

-- AlterTable
ALTER TABLE "discord_invites" ALTER COLUMN "discordMemberId" SET NOT NULL;

-- AddForeignKey
ALTER TABLE "discord_invites" ADD CONSTRAINT "discord_invites_discordMemberId_fkey" FOREIGN KEY ("discordMemberId") REFERENCES "discord_members"("_id") ON DELETE RESTRICT ON UPDATE CASCADE;
