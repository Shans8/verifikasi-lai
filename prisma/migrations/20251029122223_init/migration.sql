-- CreateTable
CREATE TABLE "LaiRecord" (
    "id" TEXT NOT NULL PRIMARY KEY,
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
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);

-- CreateTable
CREATE TABLE "Admin" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "username" TEXT NOT NULL,
    "password" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);

-- CreateIndex
CREATE UNIQUE INDEX "LaiRecord_code_key" ON "LaiRecord"("code");

-- CreateIndex
CREATE UNIQUE INDEX "Admin_username_key" ON "Admin"("username");

-- CreateIndex
CREATE UNIQUE INDEX "Admin_email_key" ON "Admin"("email");
