// src/components/AddConsultationForm.jsx

import React, { useState } from 'react';
import { Save, FilePlus2 } from 'lucide-react';
import { Card, Form, Row, Col, Button } from 'react-bootstrap';

const AddConsultationForm = ({ patientId, onSave }) => {
  const initialState = {
    consultationDate: new Date().toISOString().split('T')[0],
    admissionTime: new Date().toTimeString().substring(0,5),
    visitStatus: 'Outpatient',
    bp: '', hr: '', rr: '', temp: '', wt: '', ht: '',
    lmp: '', aog: '', edc: '', fht: '', presentation: '',
    gravida: '', para: '', abortion: '', livingChildren: '',
    isPrenatal: false, isFamilyPlanning: false, isPostpartum: false,
    diagnosis: '', remarks: '', nextVisitDate: '', 
    deliveryDate: '', deliveryTime: '', outcome: '',
    dischargeDate: '', dischargeTime: '',
  };

  const [formData, setFormData] = useState(initialState);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({ ...formData, patientId });
    setFormData(initialState);
  };

  return (
    <Card as={Form} onSubmit={handleSubmit} className="shadow-sm">
      <Card.Header>
        <Card.Title as="h2" className="d-flex align-items-center h5 mb-0">
          <FilePlus2 className="me-2 text-primary"/>
          Add New Consultation (Logbook Entry)
        </Card.Title>
      </Card.Header>
      <Card.Body className="p-4 d-grid gap-4">

        <fieldset className="border p-3 rounded">
          <legend className="float-none w-auto px-2 h6 mb-0">Visit Details & Vitals</legend>
          <Row className="g-3">
            <Form.Group as={Col} md={4} lg={3}>
              <Form.Label>Date of Visit</Form.Label>
              <Form.Control type="date" name="consultationDate" value={formData.consultationDate} onChange={handleChange} />
            </Form.Group>
            <Form.Group as={Col} md={4} lg={2}>
              <Form.Label>Time</Form.Label>
              <Form.Control type="time" name="admissionTime" value={formData.admissionTime} onChange={handleChange} />
            </Form.Group>
            <Form.Group as={Col} md={4} lg={3}>
              <Form.Label>Visit Status</Form.Label>
              <Form.Select name="visitStatus" value={formData.visitStatus} onChange={handleChange}>
                <option>Outpatient</option>
                <option>Admitted</option>
                <option>Referred</option>
              </Form.Select>
            </Form.Group>
            <Form.Group as={Col} sm={4} md={3} lg={2}>
              <Form.Label>BP</Form.Label>
              <Form.Control type="text" name="bp" value={formData.bp} onChange={handleChange} />
            </Form.Group>
            <Form.Group as={Col} sm={4} md={3} lg={2}>
              <Form.Label>Heart Rate</Form.Label>
              <Form.Control type="text" name="hr" value={formData.hr} onChange={handleChange} />
            </Form.Group>
            <Form.Group as={Col} sm={4} md={3} lg={2}>
              <Form.Label>Resp. Rate</Form.Label>
              <Form.Control type="text" name="rr" value={formData.rr} onChange={handleChange} />
            </Form.Group>
             <Form.Group as={Col} sm={4} md={3} lg={2}>
              <Form.Label>Temp</Form.Label>
              <Form.Control type="text" name="temp" value={formData.temp} onChange={handleChange} />
            </Form.Group>
             <Form.Group as={Col} sm={4} md={6} lg={2}>
              <Form.Label>Weight</Form.Label>
              <Form.Control type="text" name="wt" value={formData.wt} onChange={handleChange} />
            </Form.Group>
            <Form.Group as={Col} sm={4} md={6} lg={2}>
              <Form.Label>Height</Form.Label>
              <Form.Control type="text" name="ht" value={formData.ht} onChange={handleChange} />
            </Form.Group>
          </Row>
        </fieldset>

        <fieldset className="border p-3 rounded">
          <legend className="float-none w-auto px-2 h6 mb-0">OB Assessment (G-P-A-L)</legend>
          <Row className="g-3">
              <Form.Group as={Col} sm={6} md={3}><Form.Label>Gravida (G)</Form.Label><Form.Control type="number" name="gravida" value={formData.gravida} onChange={handleChange} /></Form.Group>
              <Form.Group as={Col} sm={6} md={3}><Form.Label>Para (P)</Form.Label><Form.Control type="number" name="para" value={formData.para} onChange={handleChange} /></Form.Group>
              <Form.Group as={Col} sm={6} md={3}><Form.Label>Abortion (A)</Form.Label><Form.Control type="number" name="abortion" value={formData.abortion} onChange={handleChange} /></Form.Group>
              <Form.Group as={Col} sm={6} md={3}><Form.Label>Living (L)</Form.Label><Form.Control type="number" name="livingChildren" value={formData.livingChildren} onChange={handleChange} /></Form.Group>
              <Form.Group as={Col} md={4}><Form.Label>LMP</Form.Label><Form.Control type="date" name="lmp" value={formData.lmp} onChange={handleChange} /></Form.Group>
              <Form.Group as={Col} md={4}><Form.Label>EDC</Form.Label><Form.Control type="date" name="edc" value={formData.edc} onChange={handleChange} /></Form.Group>
              <Form.Group as={Col} md={4}><Form.Label>AOG</Form.Label><Form.Control type="text" name="aog" placeholder="e.g., 32 wks" value={formData.aog} onChange={handleChange} /></Form.Group>
              <Form.Group as={Col} md={6}><Form.Label>FHT</Form.Label><Form.Control type="text" name="fht" placeholder="e.g., 140 bpm" value={formData.fht} onChange={handleChange} /></Form.Group>
              <Form.Group as={Col} md={6}><Form.Label>Presentation (PRES)</Form.Label><Form.Control type="text" name="presentation" placeholder="e.g., Cephalic" value={formData.presentation} onChange={handleChange} /></Form.Group>
          </Row>
        </fieldset>

        <fieldset className="border p-3 rounded">
          <legend className="float-none w-auto px-2 h6 mb-0">Diagnosis & Plan</legend>
          <div className="d-flex flex-wrap gap-4 mb-3">
            <Form.Check type="checkbox" name="isPrenatal" label="Prenatal Check-up" checked={formData.isPrenatal} onChange={handleChange} />
            <Form.Check type="checkbox" name="isFamilyPlanning" label="Family Planning" checked={formData.isFamilyPlanning} onChange={handleChange} />
            <Form.Check type="checkbox" name="isPostpartum" label="Postpartum Visit" checked={formData.isPostpartum} onChange={handleChange} />
          </div>
          <Row className="g-3">
            <Col md={6}><Form.Label>Specific Diagnosis / Findings</Form.Label><Form.Control as="textarea" rows={2} name="diagnosis" value={formData.diagnosis} onChange={handleChange} /></Col>
            <Col md={6}><Form.Label>Remarks</Form.Label><Form.Control as="textarea" rows={2} name="remarks" value={formData.remarks} onChange={handleChange} /></Col>
            <Col md={6}><Form.Label>Next Visit Date</Form.Label><Form.Control type="date" name="nextVisitDate" value={formData.nextVisitDate} onChange={handleChange} /></Col>
          </Row>
        </fieldset>

        <fieldset className="border p-3 rounded">
          <legend className="float-none w-auto px-2 h6 mb-0">Outcome (If Delivery)</legend>
          <Row className="g-3">
              <Form.Group as={Col} md={4}><Form.Label>Delivery Date</Form.Label><Form.Control type="date" name="deliveryDate" value={formData.deliveryDate} onChange={handleChange} /></Form.Group>
              <Form.Group as={Col} md={4}><Form.Label>Delivery Time</Form.Label><Form.Control type="time" name="deliveryTime" value={formData.deliveryTime} onChange={handleChange} /></Form.Group>
              <Form.Group as={Col} md={4}><Form.Label>Outcome</Form.Label><Form.Control type="text" name="outcome" placeholder="e.g., Live Birth" value={formData.outcome} onChange={handleChange} /></Form.Group>
              <Form.Group as={Col} md={4}><Form.Label>Discharge Date</Form.Label><Form.Control type="date" name="dischargeDate" value={formData.dischargeDate} onChange={handleChange} /></Form.Group>
              <Form.Group as={Col} md={4}><Form.Label>Discharge Time</Form.Label><Form.Control type="time" name="dischargeTime" value={formData.dischargeTime} onChange={handleChange} /></Form.Group>
          </Row>
        </fieldset>

      </Card.Body>
      <Card.Footer className="bg-light text-end">
        <Button variant="primary" type="submit" className="d-flex align-items-center d-inline-flex">
          <Save size={16} className="me-2" />
          Save Consultation
        </Button>
      </Card.Footer>
    </Card>
  );
};

export default AddConsultationForm;