// src/components/AddPatientForm.jsx

import React, { useState } from 'react';
import { UserPlus, Save, X } from 'lucide-react';
// Import sa mga Bootstrap components
import { Card, Form, Row, Col, Button } from 'react-bootstrap';

const AddPatientForm = ({ onSave, onCancel }) => {
  const [patientData, setPatientData] = useState({
    firstName: '', middleName: '', lastName: '',
    birthDate: '', sex: 'Female', contactNumber: '',
    addressWithPurok: '', philhealthMember: false,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setPatientData(prevData => ({
      ...prevData,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(patientData);
    setPatientData({
        firstName: '', middleName: '', lastName: '', birthDate: '', sex: 'Female',
        contactNumber: '', addressWithPurok: '', philhealthMember: false,
    });
  };

  return (
    <Card className="shadow-sm">
      <Card.Header>
        <Card.Title as="h2" className="d-flex align-items-center h5 mb-0">
          <UserPlus className="me-2 text-primary"/>
          Register New Patient
        </Card.Title>
      </Card.Header>
      <Card.Body className="p-4">
        <Form onSubmit={handleSubmit}>
          <Row className="mb-3 g-3">
            <Form.Group as={Col} md="4" controlId="firstName">
              <Form.Label>First Name</Form.Label>
              <Form.Control type="text" name="firstName" value={patientData.firstName} onChange={handleChange} required />
            </Form.Group>
            <Form.Group as={Col} md="4" controlId="middleName">
              <Form.Label>Middle Name <span className="text-muted small">(Optional)</span></Form.Label>
              <Form.Control type="text" name="middleName" value={patientData.middleName} onChange={handleChange} />
            </Form.Group>
            <Form.Group as={Col} md="4" controlId="lastName">
              <Form.Label>Last Name</Form.Label>
              <Form.Control type="text" name="lastName" value={patientData.lastName} onChange={handleChange} required />
            </Form.Group>
          </Row>

          <Row className="mb-3 g-3">
            <Form.Group as={Col} md="4" controlId="birthDate">
              <Form.Label>Date of Birth</Form.Label>
              <Form.Control type="date" name="birthDate" value={patientData.birthDate} onChange={handleChange} required />
            </Form.Group>
            <Form.Group as={Col} md="4" controlId="sex">
              <Form.Label>Sex</Form.Label>
              <Form.Select name="sex" value={patientData.sex} onChange={handleChange}>
                <option value="Female">Female</option>
                <option value="Male">Male</option>
              </Form.Select>
            </Form.Group>
            <Form.Group as={Col} md="4" controlId="contactNumber">
              <Form.Label>Contact Number</Form.Label>
              <Form.Control type="text" name="contactNumber" value={patientData.contactNumber} onChange={handleChange} />
            </Form.Group>
          </Row>
          
          <Form.Group className="mb-3" controlId="addressWithPurok">
            <Form.Label>Complete Address (with Purok)</Form.Label>
            <Form.Control type="text" name="addressWithPurok" value={patientData.addressWithPurok} onChange={handleChange} required />
          </Form.Group>
          
          <Form.Group className="mb-4" controlId="philhealthMember">
            <Form.Check type="checkbox" name="philhealthMember" label="PhilHealth Member?" checked={patientData.philhealthMember} onChange={handleChange} />
          </Form.Group>

          <div className="d-flex justify-content-end gap-2">
            <Button variant="light" onClick={onCancel} className="d-flex align-items-center">
              <X size={16} className="me-2" />
              Cancel
            </Button>
            <Button variant="primary" type="submit" className="d-flex align-items-center">
              <Save size={16} className="me-2" />
              Save Patient
            </Button>
          </div>
        </Form>
      </Card.Body>
    </Card>
  );
};

export default AddPatientForm;