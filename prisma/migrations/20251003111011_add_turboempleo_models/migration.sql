-- CreateTable
CREATE TABLE "Aspirante" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "nombre" TEXT NOT NULL,
    "apellido" TEXT NOT NULL,
    "correo" TEXT NOT NULL,
    "telefono" TEXT,
    "estado" TEXT,
    "curriculum" TEXT,
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "usuarioId" INTEGER
);

-- CreateTable
CREATE TABLE "Empresa" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "nombre" TEXT NOT NULL,
    "correo" TEXT,
    "telefono" TEXT,
    "direccion" TEXT
);

-- CreateIndex
CREATE UNIQUE INDEX "Aspirante_correo_key" ON "Aspirante"("correo");
