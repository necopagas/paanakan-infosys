// src/components/ConsultationHistory.jsx

import React from 'react';
import { Baby, HeartPulse, ShieldCheck, ClipboardList, CalendarClock } from 'lucide-react';
import { Card, Table, Badge } from 'react-bootstrap';

const formatDate = (dateString) => {
  if (!dateString) return 'N/A';
  const options = { year: 'numeric', month: 'short', day: 'numeric' };
  return new Date(dateString).toLocaleDateString(undefined, options);
};

const DiagnosisTag = ({ text, bg, icon }) => (
  <Badge pill bg={bg || 'light'} text="dark" className="d-inline-flex align-items-center py-1 px-2 fw-normal">
    {icon}
    <span className="ms-1">{text}</span>
  </Badge>
);

const ConsultationHistory = ({ consultations }) => {
  return (
    <Card className="shadow-sm">
      <Card.Header>
        <Card.Title as="h2" className="d-flex align-items-center h5 mb-0">
          <ClipboardList className="me-2 text-primary"/>
          Consultation History
        </Card.Title>
      </Card.Header>
      <Card.Body className="p-0">
        {consultations.length === 0 ? (
          <p className="text-muted text-center py-5">No consultation history found.</p>
        ) : (
          <Table responsive className="mb-0">
            <thead className="bg-light">
              <tr>
                <th className="py-3 px-3">Visit Details</th>
                <th className="py-3 px-3">Vitals</th>
                <th className="py-3 px-3">OB Assessment</th>
                <th className="py-3 px-3">Diagnosis & Plan</th>
                <th className="py-3 px-3">Outcome</th>
              </tr>
            </thead>
            <tbody>
              {consultations.map((consult) => (
                <tr key={consult.id} className="align-top">
                  <td className="px-3 py-3">
                    <div className="fw-bold">{formatDate(consult.consultationDate)}</div>
                    <div className="text-muted small">{consult.admissionTime}</div>
                    <Badge bg={
                        consult.visitStatus === 'Admitted' ? 'danger' :
                        consult.visitStatus === 'Referred' ? 'warning' : 'secondary'
                    } className="mt-2">{consult.visitStatus}</Badge>
                  </td>
                  <td className="px-3 py-3 small text-muted">
                    <div><strong>BP:</strong> {consult.bp || 'N/A'}</div>
                    <div><strong>HR:</strong> {consult.hr || 'N/A'}</div>
                    <div><strong>RR:</strong> {consult.rr || 'N/A'}</div>
                    <div><strong>Temp:</strong> {consult.temp || 'N/A'}</div>
                    <div><strong>WT:</strong> {consult.wt || 'N/A'}</div>
                    <div><strong>HT:</strong> {consult.ht || 'N/A'}</div>
                  </td>
                  <td className="px-3 py-3 small text-muted">
                    <div><strong>AOG:</strong> {consult.aog || 'N/A'}</div>
                    <div><strong>FHT:</strong> {consult.fht || 'N/A'}</div>
                    <div><strong>Pres:</strong> {consult.presentation || 'N/A'}</div>
                    <div className="fw-semibold text-dark mt-1">
                      G{consult.gravida} P{consult.para} A{consult.abortion} L{consult.livingChildren}
                    </div>
                  </td>
                  <td className="px-3 py-3" style={{minWidth: '250px'}}>
                    <div className="d-flex flex-column gap-2">
                       <div className="d-flex flex-wrap gap-2">
                         {consult.isPrenatal && <DiagnosisTag text="Prenatal" bg="primary-subtle" icon={<HeartPulse size={12} />} />}
                         {consult.isFamilyPlanning && <DiagnosisTag text="Family Planning" bg="success-subtle" icon={<ShieldCheck size={12} />} />}
                         {consult.isPostpartum && <DiagnosisTag text="Postpartum" bg="info-subtle" icon={<Baby size={12} />} />}
                       </div>
                       <p className="text-dark mb-0">{consult.diagnosis}</p>
                       {consult.remarks && <p className="text-muted small mb-0 fst-italic"><strong>Remarks:</strong> {consult.remarks}</p>}
                       {consult.nextVisitDate && (
                        <div className="mt-2 p-2 bg-info-subtle border-start border-info border-4 rounded-end">
                           <div className="d-flex align-items-center fw-semibold text-info-emphasis small">
                               <CalendarClock size={16} className="me-2"/>
                               Next Visit: {formatDate(consult.nextVisitDate)}
                           </div>
                        </div>
                       )}
                    </div>
                  </td>
                   <td className="px-3 py-3 small text-muted">
                    {consult.deliveryDate ? (
                      <>
                        <div>{formatDate(consult.deliveryDate)} {consult.deliveryTime}</div>
                        <div className="fw-semibold text-dark">{consult.outcome}</div>
                      </>
                    ) : ('N/A')}
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
        )}
      </Card.Body>
    </Card>
  );
};

export default ConsultationHistory;