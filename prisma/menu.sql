BEGIN;
ALTER TABLE "Selection" ADD COLUMN IF NOT EXISTS "legacyPath" TEXT;
CREATE UNIQUE INDEX IF NOT EXISTS "Selection_legacyPath_key" ON "Selection" ("legacyPath");
CREATE TABLE IF NOT EXISTS "Landing" (
  "id" SERIAL PRIMARY KEY,
  "title" TEXT NOT NULL,
  "href" TEXT NOT NULL,
  "position" INTEGER NOT NULL DEFAULT 0,
  "published" BOOLEAN NOT NULL DEFAULT false
);
CREATE UNIQUE INDEX IF NOT EXISTS "Landing_href_key" ON "Landing" ("href");
COMMIT;
