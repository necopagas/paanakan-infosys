-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_Consultation" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "consultationDate" DATETIME,
    "admissionTime" TEXT,
    "visitStatus" TEXT,
    "rr" TEXT,
    "patientId" INTEGER NOT NULL,
    "bp" TEXT,
    "hr" TEXT,
    "temp" TEXT,
    "wt" TEXT,
    "ht" TEXT,
    "lmp" DATETIME,
    "aog" TEXT,
    "edc" DATETIME,
    "fht" TEXT,
    "presentation" TEXT,
    "gravida" INTEGER,
    "para" INTEGER,
    "abortion" INTEGER,
    "livingChildren" INTEGER,
    "isPrenatal" BOOLEAN NOT NULL DEFAULT false,
    "isFamilyPlanning" BOOLEAN NOT NULL DEFAULT false,
    "isPostpartum" BOOLEAN NOT NULL DEFAULT false,
    "diagnosis" TEXT,
    "remarks" TEXT,
    "nextVisitDate" DATETIME,
    "deliveryDate" DATETIME,
    "deliveryTime" TEXT,
    "outcome" TEXT,
    "dischargeDate" DATETIME,
    "dischargeTime" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    CONSTRAINT "Consultation_patientId_fkey" FOREIGN KEY ("patientId") REFERENCES "Patient" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);
INSERT INTO "new_Consultation" ("abortion", "admissionTime", "aog", "bp", "consultationDate", "createdAt", "deliveryDate", "deliveryTime", "diagnosis", "dischargeDate", "dischargeTime", "edc", "fht", "gravida", "hr", "ht", "id", "isFamilyPlanning", "isPostpartum", "isPrenatal", "livingChildren", "lmp", "nextVisitDate", "outcome", "para", "patientId", "presentation", "remarks", "rr", "temp", "updatedAt", "visitStatus", "wt") SELECT "abortion", "admissionTime", "aog", "bp", "consultationDate", "createdAt", "deliveryDate", "deliveryTime", "diagnosis", "dischargeDate", "dischargeTime", "edc", "fht", "gravida", "hr", "ht", "id", "isFamilyPlanning", "isPostpartum", "isPrenatal", "livingChildren", "lmp", "nextVisitDate", "outcome", "para", "patientId", "presentation", "remarks", "rr", "temp", "updatedAt", "visitStatus", "wt" FROM "Consultation";
DROP TABLE "Consultation";
ALTER TABLE "new_Consultation" RENAME TO "Consultation";
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
