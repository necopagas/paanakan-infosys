// src/pages/ReportsPage.jsx

import React, { useState, useMemo } from 'react';
import api from '../api'; // GI-ILISDAN
import toast from 'react-hot-toast';
import { Card, Form, Row, Col, Button, Spinner, Table } from 'react-bootstrap';
import { FileText, Printer, Calendar } from 'lucide-react';

const formatDate = (dateString) => {
  if (!dateString) return 'N/A';
  return new Date(dateString).toLocaleDateString('en-CA');
};

const ReportsPage = () => {
  const today = formatDate(new Date());
  const [dates, setDates] = useState({ startDate: today, endDate: today });
  const [reportData, setReportData] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleDateChange = (e) => {
    setDates({ ...dates, [e.target.name]: e.target.value });
  };

  const generateReport = async () => {
    setLoading(true);
    setReportData(null);
    try {
      const response = await api.get('/api/reports', { // GI-ILISDAN
        params: { startDate: dates.startDate, endDate: dates.endDate }
      });
      setReportData(response.data);
      toast.success(`Report generated with ${response.data.length} records.`);
    } catch (error) {
      toast.error('Failed to generate report.');
    } finally {
      setLoading(false);
    }
  };

  const handlePrint = () => {
    const printArea = document.getElementById("printable-area");
    if (printArea) {
      const originalContents = document.body.innerHTML;
      const printContents = printArea.innerHTML;
      document.body.innerHTML = printContents;
      window.print();
      document.body.innerHTML = originalContents;
      window.location.reload();
    }
  };

  const summary = useMemo(() => {
    if (!reportData || reportData.length === 0) return null;
    return {
      totalConsultations: reportData.length,
      prenatal: reportData.filter(c => c.isPrenatal).length,
      postpartum: reportData.filter(c => c.isPostpartum).length,
      familyPlanning: reportData.filter(c => c.isFamilyPlanning).length,
      admitted: reportData.filter(c => c.visitStatus === 'Admitted').length,
      referred: reportData.filter(c => c.visitStatus === 'Referred').length,
      deliveries: reportData.filter(c => c.outcome).length,
    };
  }, [reportData]);

  return (
    <div className="d-grid gap-4">
      <Card className="shadow-sm d-print-none">
        <Card.Header>
          <Card.Title as="h2" className="d-flex align-items-center h5 mb-0">
            <Calendar className="me-2 text-primary"/> Generate Report
          </Card.Title>
        </Card.Header>
        <Card.Body>
          <Row className="g-3 align-items-end">
            <Col md={4}><Form.Label>Start Date</Form.Label><Form.Control type="date" name="startDate" value={dates.startDate} onChange={handleDateChange} /></Col>
            <Col md={4}><Form.Label>End Date</Form.Label><Form.Control type="date" name="endDate" value={dates.endDate} onChange={handleDateChange} /></Col>
            <Col md={4}>
              <Button variant="primary" onClick={generateReport} disabled={loading} className="w-100">
                {loading ? <Spinner as="span" size="sm" animation="border" /> : 'Generate'}
              </Button>
            </Col>
          </Row>
        </Card.Body>
      </Card>

      {reportData && (
        <div id="printable-area">
          <Card className="shadow-sm">
            <Card.Header>
              <div className="d-flex justify-content-between align-items-center">
                <div>
                  <Card.Title as="h3" className="d-flex align-items-center h5 mb-0">
                    <FileText className="me-2 text-primary"/> Report Summary
                  </Card.Title>
                  <Card.Text className="small text-muted mb-0">For period: {dates.startDate} to {dates.endDate}</Card.Text>
                </div>
                <Button variant="outline-secondary" size="sm" className="d-print-none" onClick={handlePrint}>
                  <Printer size={16} className="me-2"/> Print Report
                </Button>
              </div>
            </Card.Header>
            {summary && (
              <Card.Body>
                <Row className="text-center g-3">
                  {Object.entries(summary).map(([key, value]) => (
                    <Col key={key} xs={6} md>
                      <div className="fw-bold fs-4">{value}</div>
                      <div className="small text-muted text-uppercase">{key.replace(/([A-Z])/g, ' $1').trim()}</div>
                    </Col>
                  ))}
                </Row>
              </Card.Body>
            )}
            <Table striped bordered hover responsive className="mb-0">
              <thead className="bg-light">
                <tr><th>Date</th><th>Patient Name</th><th>Age</th><th>Address</th><th>Diagnosis</th><th>Remarks</th></tr>
              </thead>
              <tbody>
                {reportData.length > 0 ? reportData.map(consult => (
                  <tr key={consult.id}>
                    <td>{formatDate(consult.consultationDate)}</td>
                    <td>{`${consult.patient.lastName}, ${consult.patient.firstName}`}</td>
                    <td>{new Date().getFullYear() - new Date(consult.patient.birthDate).getFullYear()}</td>
                    <td>{consult.patient.addressWithPurok}</td>
                    <td>{consult.diagnosis}</td>
                    <td>{consult.remarks}</td>
                  </tr>
                )) : (
                  <tr><td colSpan="6" className="text-center text-muted p-5">No records found for the selected date range.</td></tr>
                )}
              </tbody>
            </Table>
          </Card>
        </div>
      )}
    </div>
  );
};

export default ReportsPage;