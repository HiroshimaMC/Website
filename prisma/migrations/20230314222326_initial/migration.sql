-- CreateEnum
CREATE TYPE "DiscordSanctionType" AS ENUM ('ban', 'mute', 'kick');

-- CreateEnum
CREATE TYPE "DiscordTicketStatus" AS ENUM ('opened', 'closed', 'deleted');

-- CreateEnum
CREATE TYPE "IGSanctionType" AS ENUM ('ban', 'mute');

-- CreateTable
CREATE TABLE "web_store_categories" (
    "_id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "image" TEXT,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "web_store_categories_pkey" PRIMARY KEY ("_id")
);

-- CreateTable
CREATE TABLE "web_store_products" (
    "_id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "price" DOUBLE PRECISION NOT NULL,
    "images" TEXT[],
    "categoryId" INTEGER NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "web_store_products_pkey" PRIMARY KEY ("_id")
);

-- CreateTable
CREATE TABLE "discord_members" (
    "_id" TEXT NOT NULL,
    "username" TEXT NOT NULL,
    "xp" INTEGER NOT NULL DEFAULT 0,
    "level" INTEGER NOT NULL DEFAULT 1,
    "messages_count" INTEGER NOT NULL DEFAULT 0,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "discord_members_pkey" PRIMARY KEY ("_id")
);

-- CreateTable
CREATE TABLE "discord_sanctions" (
    "_id" SERIAL NOT NULL,
    "type" "DiscordSanctionType" NOT NULL,
    "duration" INTEGER NOT NULL,
    "discordMemberId" TEXT NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "discord_sanctions_pkey" PRIMARY KEY ("_id")
);

-- CreateTable
CREATE TABLE "discord_tickets" (
    "_id" SERIAL NOT NULL,
    "channelId" TEXT,
    "status" "DiscordTicketStatus" NOT NULL DEFAULT 'opened',
    "usersId" TEXT[],
    "authorId" TEXT NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,
    "closed_at" TIMESTAMP(3),

    CONSTRAINT "discord_tickets_pkey" PRIMARY KEY ("_id")
);

-- CreateTable
CREATE TABLE "discord_ticket_messages" (
    "_id" TEXT NOT NULL,
    "author_id" TEXT NOT NULL,
    "content" TEXT,
    "attachments" TEXT[],
    "ticketChannelId" TEXT NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "discord_ticket_messages_pkey" PRIMARY KEY ("_id")
);

-- CreateTable
CREATE TABLE "ig_players" (
    "xuid" TEXT NOT NULL,
    "uuid" TEXT NOT NULL,
    "username" TEXT NOT NULL,
    "op" BOOLEAN NOT NULL DEFAULT false,
    "ip" TEXT NOT NULL,
    "kills" INTEGER NOT NULL DEFAULT 0,
    "deaths" INTEGER NOT NULL DEFAULT 0,
    "permissions" TEXT NOT NULL DEFAULT '',
    "head" TEXT NOT NULL DEFAULT 'steve.png',
    "inventory" TEXT,
    "armorInventory" TEXT,
    "ecInventory" TEXT,
    "offHandInventory" TEXT,
    "rankId" INTEGER NOT NULL,
    "factionId" INTEGER,
    "discord_member_id" TEXT,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "ig_players_pkey" PRIMARY KEY ("xuid")
);

-- CreateTable
CREATE TABLE "ig_ranks" (
    "_id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "chat_format" TEXT NOT NULL,
    "nametag_format" TEXT NOT NULL,
    "default" BOOLEAN NOT NULL DEFAULT false,
    "permissions" TEXT NOT NULL DEFAULT '',
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "ig_ranks_pkey" PRIMARY KEY ("_id")
);

-- CreateTable
CREATE TABLE "ig_sanctions" (
    "_id" SERIAL NOT NULL,
    "type" "IGSanctionType" NOT NULL,
    "duration" INTEGER NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "iGPlayerXuid" TEXT NOT NULL,

    CONSTRAINT "ig_sanctions_pkey" PRIMARY KEY ("_id")
);

-- CreateTable
CREATE TABLE "ig_factions" (
    "_id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "power" INTEGER NOT NULL DEFAULT 1000,
    "kills" INTEGER NOT NULL,
    "deaths" INTEGER NOT NULL,
    "max_claims" INTEGER NOT NULL DEFAULT 1,
    "max_homes" INTEGER NOT NULL DEFAULT 1,
    "max_allies" INTEGER NOT NULL DEFAULT 2,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "ig_factions_pkey" PRIMARY KEY ("_id")
);

-- CreateTable
CREATE TABLE "_allies" (
    "A" INTEGER NOT NULL,
    "B" INTEGER NOT NULL
);

-- CreateIndex
CREATE UNIQUE INDEX "web_store_categories__id_key" ON "web_store_categories"("_id");

-- CreateIndex
CREATE UNIQUE INDEX "web_store_products__id_key" ON "web_store_products"("_id");

-- CreateIndex
CREATE UNIQUE INDEX "discord_members__id_key" ON "discord_members"("_id");

-- CreateIndex
CREATE UNIQUE INDEX "discord_sanctions__id_key" ON "discord_sanctions"("_id");

-- CreateIndex
CREATE UNIQUE INDEX "discord_tickets__id_key" ON "discord_tickets"("_id");

-- CreateIndex
CREATE UNIQUE INDEX "discord_tickets_channelId_key" ON "discord_tickets"("channelId");

-- CreateIndex
CREATE UNIQUE INDEX "discord_ticket_messages__id_key" ON "discord_ticket_messages"("_id");

-- CreateIndex
CREATE UNIQUE INDEX "ig_players_xuid_key" ON "ig_players"("xuid");

-- CreateIndex
CREATE UNIQUE INDEX "ig_players_uuid_key" ON "ig_players"("uuid");

-- CreateIndex
CREATE UNIQUE INDEX "ig_players_username_key" ON "ig_players"("username");

-- CreateIndex
CREATE UNIQUE INDEX "ig_players_discord_member_id_key" ON "ig_players"("discord_member_id");

-- CreateIndex
CREATE UNIQUE INDEX "ig_ranks__id_key" ON "ig_ranks"("_id");

-- CreateIndex
CREATE UNIQUE INDEX "ig_sanctions__id_key" ON "ig_sanctions"("_id");

-- CreateIndex
CREATE UNIQUE INDEX "ig_factions__id_key" ON "ig_factions"("_id");

-- CreateIndex
CREATE UNIQUE INDEX "ig_factions_name_key" ON "ig_factions"("name");

-- CreateIndex
CREATE UNIQUE INDEX "_allies_AB_unique" ON "_allies"("A", "B");

-- CreateIndex
CREATE INDEX "_allies_B_index" ON "_allies"("B");

-- AddForeignKey
ALTER TABLE "web_store_products" ADD CONSTRAINT "web_store_products_categoryId_fkey" FOREIGN KEY ("categoryId") REFERENCES "web_store_categories"("_id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "discord_sanctions" ADD CONSTRAINT "discord_sanctions_discordMemberId_fkey" FOREIGN KEY ("discordMemberId") REFERENCES "discord_members"("_id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "discord_tickets" ADD CONSTRAINT "discord_tickets_authorId_fkey" FOREIGN KEY ("authorId") REFERENCES "discord_members"("_id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "discord_ticket_messages" ADD CONSTRAINT "discord_ticket_messages_ticketChannelId_fkey" FOREIGN KEY ("ticketChannelId") REFERENCES "discord_tickets"("channelId") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ig_players" ADD CONSTRAINT "ig_players_rankId_fkey" FOREIGN KEY ("rankId") REFERENCES "ig_ranks"("_id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ig_players" ADD CONSTRAINT "ig_players_factionId_fkey" FOREIGN KEY ("factionId") REFERENCES "ig_factions"("_id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ig_players" ADD CONSTRAINT "ig_players_discord_member_id_fkey" FOREIGN KEY ("discord_member_id") REFERENCES "discord_members"("_id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ig_sanctions" ADD CONSTRAINT "ig_sanctions_iGPlayerXuid_fkey" FOREIGN KEY ("iGPlayerXuid") REFERENCES "ig_players"("xuid") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_allies" ADD CONSTRAINT "_allies_A_fkey" FOREIGN KEY ("A") REFERENCES "ig_factions"("_id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_allies" ADD CONSTRAINT "_allies_B_fkey" FOREIGN KEY ("B") REFERENCES "ig_factions"("_id") ON DELETE CASCADE ON UPDATE CASCADE;
