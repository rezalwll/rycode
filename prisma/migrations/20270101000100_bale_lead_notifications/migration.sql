CREATE TABLE "BaleNotification" (
    "leadId" TEXT PRIMARY KEY REFERENCES "Lead"("id") ON DELETE CASCADE ON UPDATE CASCADE,
    "nextAttemptAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "attempts" INTEGER NOT NULL DEFAULT 0,
    "nextPart" INTEGER NOT NULL DEFAULT 0
);
CREATE INDEX "BaleNotification_nextAttemptAt_idx" ON "BaleNotification"("nextAttemptAt");
