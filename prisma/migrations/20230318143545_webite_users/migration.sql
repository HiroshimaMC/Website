-- CreateEnum
CREATE TYPE "WebRole" AS ENUM ('guest', 'mod', 'admin');

-- CreateTable
CREATE TABLE "web_users" (
    "_id" SERIAL NOT NULL,
    "username" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "password" TEXT NOT NULL,
    "player_xuid" TEXT NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "web_users_pkey" PRIMARY KEY ("_id")
);

-- CreateIndex
CREATE UNIQUE INDEX "web_users__id_key" ON "web_users"("_id");

-- CreateIndex
CREATE UNIQUE INDEX "web_users_email_key" ON "web_users"("email");

-- CreateIndex
CREATE UNIQUE INDEX "web_users_player_xuid_key" ON "web_users"("player_xuid");

-- AddForeignKey
ALTER TABLE "web_users" ADD CONSTRAINT "web_users_player_xuid_fkey" FOREIGN KEY ("player_xuid") REFERENCES "ig_players"("xuid") ON DELETE RESTRICT ON UPDATE CASCADE;
