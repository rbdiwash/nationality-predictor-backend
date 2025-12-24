-- CreateTable
CREATE TABLE "Name" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Name_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "NameCountry" (
    "id" TEXT NOT NULL,
    "countryCode" TEXT NOT NULL,
    "probability" DOUBLE PRECISION NOT NULL,
    "nameId" TEXT NOT NULL,

    CONSTRAINT "NameCountry_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "NameInsight" (
    "id" TEXT NOT NULL,
    "aiExplanation" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "nameId" TEXT NOT NULL,

    CONSTRAINT "NameInsight_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Name_name_key" ON "Name"("name");

-- CreateIndex
CREATE INDEX "NameCountry_nameId_idx" ON "NameCountry"("nameId");

-- CreateIndex
CREATE UNIQUE INDEX "NameInsight_nameId_key" ON "NameInsight"("nameId");

-- AddForeignKey
ALTER TABLE "NameCountry" ADD CONSTRAINT "NameCountry_nameId_fkey" FOREIGN KEY ("nameId") REFERENCES "Name"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "NameInsight" ADD CONSTRAINT "NameInsight_nameId_fkey" FOREIGN KEY ("nameId") REFERENCES "Name"("id") ON DELETE CASCADE ON UPDATE CASCADE;
