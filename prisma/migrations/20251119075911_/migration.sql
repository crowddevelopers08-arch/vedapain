-- CreateTable
CREATE TABLE "public"."Lead" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "phone" TEXT NOT NULL,
    "email" TEXT,
    "department" TEXT,
    "source" TEXT NOT NULL,
    "formType" TEXT,
    "pageSlug" TEXT,
    "status" TEXT NOT NULL DEFAULT 'new',
    "telecrmSynced" BOOLEAN NOT NULL DEFAULT true,
    "telecrmId" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Lead_pkey" PRIMARY KEY ("id")
);
