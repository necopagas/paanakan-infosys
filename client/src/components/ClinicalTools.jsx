// src/components/ClinicalTools.jsx

import React, { useState, useMemo } from 'react';
import { Card, Form, Row, Col, Button, Tab, Nav, Alert } from 'react-bootstrap';
import { Calculator, CalendarDays } from 'lucide-react';

const ClinicalTools = () => {
  // State para sa BMI Calculator
  const [bmiData, setBmiData] = useState({ weight: '', height: '' });

  // State para sa EDC/AOG Calculator
  const [lmp, setLmp] = useState('');

  const handleBmiChange = (e) => {
    setBmiData({ ...bmiData, [e.target.name]: e.target.value });
  };

  // --- BMI CALCULATION LOGIC ---
  const calculatedBmi = useMemo(() => {
    const w = parseFloat(bmiData.weight);
    const h = parseFloat(bmiData.height);
    if (!w || !h || w <= 0 || h <= 0) return { value: null, category: '' };

    const heightInMeters = h / 100;
    const bmi = w / (heightInMeters * heightInMeters);
    let category = '';
    let variant = 'secondary';

    if (bmi < 18.5) { category = 'Underweight'; variant = 'info'; }
    else if (bmi >= 18.5 && bmi <= 24.9) { category = 'Normal weight'; variant = 'success'; }
    else if (bmi >= 25 && bmi <= 29.9) { category = 'Overweight'; variant = 'warning'; }
    else { category = 'Obesity'; variant = 'danger'; }

    return { value: bmi.toFixed(1), category, variant };
  }, [bmiData]);

  // --- EDC & AOG CALCULATION LOGIC ---
  const pregnancyCalculations = useMemo(() => {
    if (!lmp) return { edc: null, aog: null };

    const lmpDate = new Date(lmp);

    // Calculate EDC (Naegele's Rule: LMP + 280 days)
    const edcDate = new Date(lmpDate.getTime() + 280 * 24 * 60 * 60 * 1000);
    const edcFormatted = edcDate.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });

    // Calculate AOG
    const today = new Date();
    const diffTime = Math.abs(today - lmpDate);
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
    const weeks = Math.floor(diffDays / 7);
    const days = diffDays % 7;
    const aogFormatted = `${weeks} weeks and ${days} days`;

    return { edc: edcFormatted, aog: aogFormatted };
  }, [lmp]);

  return (
    <Card className="shadow-sm">
      <Card.Header>
        <Tab.Container defaultActiveKey="bmi">
          <Nav variant="pills">
            <Nav.Item>
              <Nav.Link eventKey="bmi" className="d-flex align-items-center">
                <Calculator size={16} className="me-2"/> BMI Calculator
              </Nav.Link>
            </Nav.Item>
            <Nav.Item>
              <Nav.Link eventKey="obgyn" className="d-flex align-items-center">
                <CalendarDays size={16} className="me-2"/> EDC/AOG Calculator
              </Nav.Link>
            </Nav.Item>
          </Nav>

          <Tab.Content className="pt-4">
            <Tab.Pane eventKey="bmi">
              <Form>
                <Row className="g-3">
                  <Col>
                    <Form.Label>Weight (kg)</Form.Label>
                    <Form.Control type="number" name="weight" placeholder="e.g., 55" value={bmiData.weight} onChange={handleBmiChange}/>
                  </Col>
                  <Col>
                    <Form.Label>Height (cm)</Form.Label>
                    <Form.Control type="number" name="height" placeholder="e.g., 158" value={bmiData.height} onChange={handleBmiChange}/>
                  </Col>
                </Row>
                {calculatedBmi.value && (
                  <Alert variant={calculatedBmi.variant} className="mt-3 text-center">
                    <div className="fs-2 fw-bold">{calculatedBmi.value}</div>
                    <div className="fw-semibold">{calculatedBmi.category}</div>
                  </Alert>
                )}
              </Form>
            </Tab.Pane>

            <Tab.Pane eventKey="obgyn">
                <Form.Group controlId="lmp">
                  <Form.Label>Last Menstrual Period (LMP)</Form.Label>
                  <Form.Control type="date" value={lmp} onChange={(e) => setLmp(e.target.value)}/>
                </Form.Group>
                {pregnancyCalculations.edc && (
                    <div className="mt-3">
                        <Alert variant="info">
                            <Row>
                                <Col className="text-center border-end">
                                    <div className="small text-muted">Est. Due Date (EDC)</div>
                                    <div className="fw-bold">{pregnancyCalculations.edc}</div>
                                </Col>
                                <Col className="text-center">
                                    <div className="small text-muted">Age of Gestation (AOG)</div>
                                    <div className="fw-bold">{pregnancyCalculations.aog}</div>
                                </Col>
                            </Row>
                        </Alert>
                    </div>
                )}
            </Tab.Pane>
          </Tab.Content>
        </Tab.Container>
      </Card.Header>
    </Card>
  );
};

export default ClinicalTools;