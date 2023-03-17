/*
  Warnings:

  - You are about to drop the column `deletedAt` on the `discord_invites` table. All the data in the column will be lost.
  - You are about to drop the column `discordMemberId` on the `discord_sanctions` table. All the data in the column will be lost.
  - You are about to drop the column `updated_at` on the `ig_factions` table. All the data in the column will be lost.
  - You are about to drop the column `armorInventory` on the `ig_players` table. All the data in the column will be lost.
  - You are about to drop the column `discord_member_id` on the `ig_players` table. All the data in the column will be lost.
  - You are about to drop the column `ecInventory` on the `ig_players` table. All the data in the column will be lost.
  - You are about to drop the column `factionId` on the `ig_players` table. All the data in the column will be lost.
  - You are about to drop the column `ip` on the `ig_players` table. All the data in the column will be lost.
  - You are about to drop the column `offHandInventory` on the `ig_players` table. All the data in the column will be lost.
  - You are about to drop the column `op` on the `ig_players` table. All the data in the column will be lost.
  - You are about to drop the column `rankId` on the `ig_players` table. All the data in the column will be lost.
  - You are about to drop the column `iGPlayerXuid` on the `ig_sanctions` table. All the data in the column will be lost.
  - You are about to drop the column `categoryId` on the `web_store_products` table. All the data in the column will be lost.
  - Added the required column `discord_member_id` to the `discord_sanctions` table without a default value. This is not possible if the table is not empty.
  - Added the required column `rank_id` to the `ig_players` table without a default value. This is not possible if the table is not empty.
  - Added the required column `player_xuid` to the `ig_sanctions` table without a default value. This is not possible if the table is not empty.
  - Added the required column `category_id` to the `web_store_products` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "discord_sanctions" DROP CONSTRAINT "discord_sanctions_discordMemberId_fkey";

-- DropForeignKey
ALTER TABLE "ig_players" DROP CONSTRAINT "ig_players_discord_member_id_fkey";

-- DropForeignKey
ALTER TABLE "ig_players" DROP CONSTRAINT "ig_players_factionId_fkey";

-- DropForeignKey
ALTER TABLE "ig_players" DROP CONSTRAINT "ig_players_rankId_fkey";

-- DropForeignKey
ALTER TABLE "ig_sanctions" DROP CONSTRAINT "ig_sanctions_iGPlayerXuid_fkey";

-- DropForeignKey
ALTER TABLE "web_store_products" DROP CONSTRAINT "web_store_products_categoryId_fkey";

-- DropIndex
DROP INDEX "ig_players_discord_member_id_key";

-- AlterTable
ALTER TABLE "discord_invites" DROP COLUMN "deletedAt",
ADD COLUMN     "deleted_at" TIMESTAMP(3);

-- AlterTable
ALTER TABLE "discord_sanctions" DROP COLUMN "discordMemberId",
ADD COLUMN     "discord_member_id" TEXT NOT NULL;

-- AlterTable
ALTER TABLE "ig_factions" DROP COLUMN "updated_at",
ADD COLUMN     "max_players" INTEGER NOT NULL DEFAULT 1,
ALTER COLUMN "kills" SET DEFAULT 0,
ALTER COLUMN "deaths" SET DEFAULT 0;

-- AlterTable
ALTER TABLE "ig_players" DROP COLUMN "armorInventory",
DROP COLUMN "discord_member_id",
DROP COLUMN "ecInventory",
DROP COLUMN "factionId",
DROP COLUMN "ip",
DROP COLUMN "offHandInventory",
DROP COLUMN "op",
DROP COLUMN "rankId",
ADD COLUMN     "armor_inventory" TEXT,
ADD COLUMN     "ec_inventory" TEXT,
ADD COLUMN     "faction_id" INTEGER,
ADD COLUMN     "faction_rank" TEXT,
ADD COLUMN     "kit_cooldown" INTEGER NOT NULL DEFAULT 0,
ADD COLUMN     "money" BIGINT NOT NULL DEFAULT 1000,
ADD COLUMN     "off_hand_inventory" TEXT,
ADD COLUMN     "rank_id" INTEGER NOT NULL;

-- AlterTable
ALTER TABLE "ig_sanctions" DROP COLUMN "iGPlayerXuid",
ADD COLUMN     "player_xuid" TEXT NOT NULL;

-- AlterTable
ALTER TABLE "web_store_products" DROP COLUMN "categoryId",
ADD COLUMN     "category_id" INTEGER NOT NULL;

-- CreateTable
CREATE TABLE "ig_adresses" (
    "_id" SERIAL NOT NULL,
    "player_xuid" TEXT NOT NULL,
    "ip" TEXT NOT NULL,

    CONSTRAINT "ig_adresses_pkey" PRIMARY KEY ("_id")
);

-- CreateTable
CREATE TABLE "ig_homes" (
    "_id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "x" DOUBLE PRECISION NOT NULL,
    "y" DOUBLE PRECISION NOT NULL,
    "z" DOUBLE PRECISION NOT NULL,
    "world_na,e" TEXT NOT NULL,
    "server_name" TEXT NOT NULL,
    "player_xuid" TEXT NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "ig_homes_pkey" PRIMARY KEY ("_id")
);

-- CreateTable
CREATE TABLE "ig_faction_homes" (
    "_id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "x" DOUBLE PRECISION NOT NULL,
    "y" DOUBLE PRECISION NOT NULL,
    "z" DOUBLE PRECISION NOT NULL,
    "world_name" TEXT NOT NULL,
    "server_name" TEXT NOT NULL,
    "faction_id" INTEGER NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "ig_faction_homes_pkey" PRIMARY KEY ("_id")
);

-- CreateIndex
CREATE UNIQUE INDEX "ig_adresses__id_key" ON "ig_adresses"("_id");

-- CreateIndex
CREATE UNIQUE INDEX "ig_homes__id_key" ON "ig_homes"("_id");

-- CreateIndex
CREATE UNIQUE INDEX "ig_faction_homes__id_key" ON "ig_faction_homes"("_id");

-- AddForeignKey
ALTER TABLE "web_store_products" ADD CONSTRAINT "web_store_products_category_id_fkey" FOREIGN KEY ("category_id") REFERENCES "web_store_categories"("_id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "discord_sanctions" ADD CONSTRAINT "discord_sanctions_discord_member_id_fkey" FOREIGN KEY ("discord_member_id") REFERENCES "discord_members"("_id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ig_players" ADD CONSTRAINT "ig_players_rank_id_fkey" FOREIGN KEY ("rank_id") REFERENCES "ig_ranks"("_id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ig_players" ADD CONSTRAINT "ig_players_faction_id_fkey" FOREIGN KEY ("faction_id") REFERENCES "ig_factions"("_id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ig_adresses" ADD CONSTRAINT "ig_adresses_player_xuid_fkey" FOREIGN KEY ("player_xuid") REFERENCES "ig_players"("xuid") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ig_homes" ADD CONSTRAINT "ig_homes_player_xuid_fkey" FOREIGN KEY ("player_xuid") REFERENCES "ig_players"("xuid") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ig_sanctions" ADD CONSTRAINT "ig_sanctions_player_xuid_fkey" FOREIGN KEY ("player_xuid") REFERENCES "ig_players"("xuid") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ig_faction_homes" ADD CONSTRAINT "ig_faction_homes_faction_id_fkey" FOREIGN KEY ("faction_id") REFERENCES "ig_factions"("_id") ON DELETE RESTRICT ON UPDATE CASCADE;
