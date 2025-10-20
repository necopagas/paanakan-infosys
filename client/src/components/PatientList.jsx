// src/components/PatientList.jsx

import React from 'react';
import { Link } from 'react-router-dom';
import { List, Edit, Trash2 } from 'lucide-react';
import { Card, Table, Badge, Button, ButtonGroup } from 'react-bootstrap';

const formatDate = (dateString) => { /* ... no changes */ };

// Gidugang nato ang onEdit ug onDelete props
const PatientList = ({ patients, onEdit, onDelete }) => {
  return (
    <Card className="shadow-sm">
      <Card.Header>
        <Card.Title as="h2" className="d-flex align-items-center h5 mb-0">
          <List className="me-2 text-primary"/>
          Registered Patients
        </Card.Title>
      </Card.Header>
      <Card.Body className="p-0">
        <Table hover responsive className="mb-0">
          <thead className="bg-light">
            <tr>
              <th className="py-3 px-3">Case Number</th>
              <th className="py-3 px-3">Full Name</th>
              <th className="py-3 px-3">Date of Birth</th>
              <th className="py-3 px-3">Address</th>
              <th className="py-3 px-3">PhilHealth</th>
              <th className="py-3 px-3 text-end">Actions</th> {/* Bag-ong Column */}
            </tr>
          </thead>
          <tbody>
            {patients.length === 0 ? (
              <tr><td colSpan="6" className="text-center text-muted py-5">No patient records found.</td></tr>
            ) : (
              patients.map((patient) => (
                <tr key={patient.id}>
                  <td className="align-middle px-3"><span className="font-monospace small">{patient.caseNumber}</span></td>
                  <td className="align-middle px-3"><Link to={`/patient/${patient.id}`} className="fw-bold text-decoration-none">{`${patient.lastName}, ${patient.firstName} ${patient.middleName || ''}`}</Link></td>
                  <td className="align-middle px-3">{formatDate(patient.birthDate)}</td>
                  <td className="align-middle px-3">{patient.addressWithPurok}</td>
                  <td className="align-middle px-3">{patient.philhealthMember ? <Badge bg="success">Yes</Badge> : <Badge bg="secondary">No</Badge>}</td>
                  {/* --- BAG-O NGA ACTIONS CELL --- */}
                  <td className="align-middle px-3 text-end">
                    <ButtonGroup size="sm">
                      <Button variant="outline-primary" onClick={() => onEdit(patient)}>
                        <Edit size={14} />
                      </Button>
                      <Button variant="outline-danger" onClick={() => onDelete(patient)}>
                        <Trash2 size={14} />
                      </Button>
                    </ButtonGroup>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </Table>
      </Card.Body>
    </Card>
  );
};

export default PatientList;