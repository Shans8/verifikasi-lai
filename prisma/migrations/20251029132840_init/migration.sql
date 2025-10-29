-- CreateTable
CREATE TABLE "LaiRecord" (
    "id" TEXT NOT NULL,
    "code" TEXT NOT NULL,
    "namaKap" TEXT NOT NULL,
    "namaKlien" TEXT NOT NULL,
    "periodeStart" TEXT NOT NULL,
    "periodeEnd" TEXT NOT NULL,
    "noLai" TEXT NOT NULL,
    "tglLai" TEXT NOT NULL,
    "apPenanggungJawab" TEXT NOT NULL,
    "opini" TEXT NOT NULL,
    "totalAset" TEXT NOT NULL,
    "labaRugiBersih" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "LaiRecord_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Admin" (
    "id" TEXT NOT NULL,
    "username" TEXT NOT NULL,
    "password" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Admin_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "LaiRecord_code_key" ON "LaiRecord"("code");

-- CreateIndex
CREATE UNIQUE INDEX "Admin_username_key" ON "Admin"("username");

-- CreateIndex
CREATE UNIQUE INDEX "Admin_email_key" ON "Admin"("email");
