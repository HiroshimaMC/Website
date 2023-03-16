-- CreateTable
CREATE TABLE "discord_invites" (
    "_id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "discordMemberId" TEXT,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "deletedAt" TIMESTAMP(3),

    CONSTRAINT "discord_invites_pkey" PRIMARY KEY ("_id")
);

-- CreateIndex
CREATE UNIQUE INDEX "discord_invites__id_key" ON "discord_invites"("_id");

-- AddForeignKey
ALTER TABLE "discord_invites" ADD CONSTRAINT "discord_invites_discordMemberId_fkey" FOREIGN KEY ("discordMemberId") REFERENCES "discord_members"("_id") ON DELETE SET NULL ON UPDATE CASCADE;
