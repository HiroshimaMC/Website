-- CreateTable
CREATE TABLE "web_refresh_tokens" (
    "_id" TEXT NOT NULL,
    "hashed_token" TEXT NOT NULL,
    "user_id" INTEGER NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "web_refresh_tokens_pkey" PRIMARY KEY ("_id")
);

-- CreateIndex
CREATE UNIQUE INDEX "web_refresh_tokens__id_key" ON "web_refresh_tokens"("_id");

-- AddForeignKey
ALTER TABLE "web_refresh_tokens" ADD CONSTRAINT "web_refresh_tokens_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "web_users"("_id") ON DELETE CASCADE ON UPDATE CASCADE;
