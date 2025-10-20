// server/index.js

import express from 'express';
import cors from 'cors';
import multer from 'multer';
import { PrismaClient } from '@prisma/client';

const app = express();
const prisma = new PrismaClient();
const PORT = 3001;

const upload = multer({ storage: multer.memoryStorage() });

app.use(cors({
  exposeHeaders: ['Content-Disposition'],
}));
app.use(express.json());

async function generateCaseNumber() {
  const currentYear = new Date().getFullYear();
  const prefix = `${currentYear}-`;
  const lastPatient = await prisma.patient.findFirst({
    where: { caseNumber: { startsWith: prefix } },
    orderBy: { caseNumber: 'desc' },
  });
  let nextNumber = 1;
  if (lastPatient) {
    const lastNumber = parseInt(lastPatient.caseNumber.split('-')[1]);
    nextNumber = lastNumber + 1;
  }
  const paddedNumber = String(nextNumber).padStart(4, '0');
  return `${prefix}${paddedNumber}`;
}

// === PATIENT ROUTES ===

app.post('/api/patients', async (req, res) => {
  try {
    const patientData = req.body;
    const newCaseNumber = await generateCaseNumber();
    const newPatient = await prisma.patient.create({
      data: { ...patientData, caseNumber: newCaseNumber, birthDate: new Date(patientData.birthDate) },
    });
    res.status(201).json(newPatient);
  } catch (error) {
    console.error("Error creating patient:", error);
    res.status(500).json({ message: "Failed to create patient", error: error.message });
  }
});

app.get('/api/patients', async (req, res) => {
    try {
        const allPatients = await prisma.patient.findMany({ orderBy: { createdAt: 'desc' } });
        res.status(200).json(allPatients);
    } catch (error) {
        console.error("Error fetching patients:", error);
        res.status(500).json({ message: "Failed to fetch patients", error: error.message });
    }
});

app.get('/api/patients/:id', async (req, res) => {
  const { id } = req.params;
  try {
    const patient = await prisma.patient.findUnique({
      where: { id: parseInt(id) },
      include: { consultations: { orderBy: { consultationDate: 'desc' } } }
    });
    if (!patient) return res.status(404).json({ message: 'Patient not found' });
    res.status(200).json(patient);
  } catch (error) {
    console.error("Error fetching patient:", error);
    res.status(500).json({ message: "Failed to fetch patient", error: error.message });
  }
});

app.put('/api/patients/:id', async (req, res) => {
  const { id } = req.params;
  const patientData = req.body;
  try {
    const updatedPatient = await prisma.patient.update({
      where: { id: parseInt(id) },
      data: { ...patientData, birthDate: new Date(patientData.birthDate) },
    });
    res.status(200).json(updatedPatient);
  } catch (error) {
    console.error("Error updating patient:", error);
    res.status(500).json({ message: "Failed to update patient", error: error.message });
  }
});

app.delete('/api/patients/:id', async (req, res) => {
  const { id } = req.params;
  try {
    await prisma.patient.delete({ where: { id: parseInt(id) } });
    res.status(204).send();
  } catch (error) {
    console.error("Error deleting patient:", error);
    res.status(500).json({ message: "Failed to delete patient", error: error.message });
  }
});

// === CONSULTATION ROUTE ===

app.post('/api/consultations', async (req, res) => {
  try {
    const { patientId, ...consultationData } = req.body;
    const dataToSave = {
      ...consultationData,
      patient: { connect: { id: parseInt(patientId) } },
      consultationDate: consultationData.consultationDate ? new Date(consultationData.consultationDate) : null,
      lmp: consultationData.lmp ? new Date(consultationData.lmp) : null,
      edc: consultationData.edc ? new Date(consultationData.edc) : null,
      deliveryDate: consultationData.deliveryDate ? new Date(consultationData.deliveryDate) : null,
      dischargeDate: consultationData.dischargeDate ? new Date(consultationData.dischargeDate) : null,
      nextVisitDate: consultationData.nextVisitDate ? new Date(consultationData.nextVisitDate) : null,
      gravida: parseInt(consultationData.gravida) || null,
      para: parseInt(consultationData.para) || null,
      abortion: parseInt(consultationData.abortion) || null,
      livingChildren: parseInt(consultationData.livingChildren) || null,
    };
    const newConsultation = await prisma.consultation.create({ data: dataToSave });
    res.status(201).json(newConsultation);
  } catch (error) {
    console.error("Error creating consultation:", error);
    res.status(500).json({ message: "Failed to create consultation", error: error.message });
  }
});

// === REPORTING ROUTE ===

app.get('/api/reports', async (req, res) => {
  const { startDate, endDate } = req.query;
  if (!startDate || !endDate) {
    return res.status(400).json({ message: 'Start date and end date are required.' });
  }
  try {
    const start = new Date(startDate);
    start.setHours(0, 0, 0, 0);
    const end = new Date(endDate);
    end.setHours(23, 59, 59, 999);
    const consultations = await prisma.consultation.findMany({
      where: { consultationDate: { gte: start, lte: end } },
      include: { patient: true },
      orderBy: { consultationDate: 'asc' },
    });
    res.status(200).json(consultations);
  } catch (error) {
    console.error("Error generating report:", error);
    res.status(500).json({ message: "Failed to generate report", error: error.message });
  }
});

// === BACKUP & RESTORE ROUTES ===

app.get('/api/backup', async (req, res) => {
  try {
    const allData = await prisma.patient.findMany({
      include: {
        consultations: { orderBy: { consultationDate: 'asc' } },
      },
      orderBy: { createdAt: 'asc' }
    });
    const timestamp = new Date().toISOString().replace(/:/g, '-').split('.')[0];
    res.setHeader('Content-Disposition', `attachment; filename=paanakan-backup-${timestamp}.json`);
    res.setHeader('Content-Type', 'application/json');
    res.status(200).json(allData);
  } catch (error) {
    console.error("Error creating backup:", error);
    res.status(500).json({ message: "Failed to create backup" });
  }
});

app.post('/api/restore', upload.single('backupFile'), async (req, res) => {
  if (!req.file) {
    return res.status(400).json({ message: "No backup file uploaded." });
  }
  try {
    const fileContent = req.file.buffer.toString('utf-8');
    const backupData = JSON.parse(fileContent);

    await prisma.$transaction(async (tx) => {
      await tx.consultation.deleteMany({});
      await tx.patient.deleteMany({});

      for (const patient of backupData) {
        const { id, consultations, ...patientData } = patient;

        patientData.birthDate = new Date(patientData.birthDate);
        patientData.createdAt = new Date(patientData.createdAt);
        patientData.updatedAt = new Date(patientData.updatedAt);

        const newPatient = await tx.patient.create({ data: patientData });

        if (consultations && consultations.length > 0) {
          await tx.consultation.createMany({
            data: consultations.map(c => {
              const { id, patientId, ...consultData } = c;
              return {
                ...consultData,
                patientId: newPatient.id,
                consultationDate: consultData.consultationDate ? new Date(consultData.consultationDate) : null,
                lmp: consultData.lmp ? new Date(consultData.lmp) : null,
                edc: consultData.edc ? new Date(consultData.edc) : null,
                nextVisitDate: consultData.nextVisitDate ? new Date(consultData.nextVisitDate) : null,
                deliveryDate: consultData.deliveryDate ? new Date(consultData.deliveryDate) : null,
                dischargeDate: consultData.dischargeDate ? new Date(consultData.dischargeDate) : null,
                createdAt: new Date(consultData.createdAt),
                updatedAt: new Date(consultData.updatedAt),
              }
            }),
          });
        }
      }
    });

    res.status(200).json({ message: "Restore successful! Please refresh the page." });
  } catch (error) {
    console.error("Error restoring data:", error);
    res.status(500).json({ message: "Failed to restore data. File may be invalid." });
  }
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});