// src/pages/HomePage.jsx

import React, { useState, useEffect, useMemo } from 'react';
import api from '../api'; // GI-ILISDAN ANG IMPORT
import toast from 'react-hot-toast';
import AddPatientForm from '../components/AddPatientForm';
import PatientList from '../components/PatientList';
import ClinicalTools from '../components/ClinicalTools';
import { Row, Col, Card, Form, InputGroup, Modal, Button } from 'react-bootstrap';
import { Search, Edit, Trash2, Save, X } from 'lucide-react';

function HomePage() {
  const [patients, setPatients] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [editFormData, setEditFormData] = useState({});

  const fetchPatients = async () => {
    try {
      const response = await api.get('/api/patients');
      setPatients(response.data);
    } catch (error) {
      toast.error("Could not fetch patient list.");
    }
  };

  useEffect(() => { fetchPatients(); }, []);

  const handleSavePatient = (patientData) => {
    const savePromise = api.post('/api/patients', patientData);
    toast.promise(savePromise, {
      loading: 'Saving new patient...',
      success: (response) => {
        setPatients(prev => [response.data, ...prev]);
        return 'Patient saved successfully!';
      },
      error: 'Error: Could not save patient.',
    });
  };

  const openEditModal = (patient) => {
    setSelectedPatient(patient);
    setEditFormData({
        ...patient,
        birthDate: new Date(patient.birthDate).toISOString().split('T')[0]
    });
    setShowEditModal(true);
  };
  const closeEditModal = () => setShowEditModal(false);

  const handleEditFormChange = (e) => {
    const { name, value, type, checked } = e.target;
    setEditFormData(prev => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
  };

  const handleUpdatePatient = () => {
    const updatePromise = api.put(`/api/patients/${selectedPatient.id}`, editFormData);
    toast.promise(updatePromise, {
      loading: 'Updating patient data...',
      success: (response) => {
        setPatients(prev => prev.map(p => p.id === selectedPatient.id ? response.data : p));
        closeEditModal();
        return 'Patient updated successfully!';
      },
      error: 'Error: Could not update patient.',
    });
  };

  const openDeleteModal = (patient) => {
    setSelectedPatient(patient);
    setShowDeleteModal(true);
  };
  const closeDeleteModal = () => setShowDeleteModal(false);

  const handleDeletePatient = () => {
    const deletePromise = api.delete(`/api/patients/${selectedPatient.id}`);
    toast.promise(deletePromise, {
      loading: 'Deleting patient record...',
      success: () => {
        setPatients(prev => prev.filter(p => p.id !== selectedPatient.id));
        closeDeleteModal();
        return 'Patient deleted successfully!';
      },
      error: 'Error: Could not delete patient.',
    });
  };

  const filteredPatients = useMemo(() => {
    if (!searchQuery) return patients;
    return patients.filter(patient => {
      const fullName = `${patient.firstName} ${patient.middleName || ''} ${patient.lastName}`.toLowerCase();
      const caseNumber = patient.caseNumber.toLowerCase();
      return fullName.includes(searchQuery.toLowerCase()) || caseNumber.includes(searchQuery.toLowerCase());
    });
  }, [patients, searchQuery]);

  return (
    <>
      <Row className="g-4">
        <Col lg={8}>
          <div className="d-grid gap-4">
            <AddPatientForm onSave={handleSavePatient} onCancel={() => {}}/>
            <PatientList 
              patients={filteredPatients} 
              onEdit={openEditModal}
              onDelete={openDeleteModal}
            />
          </div>
        </Col>
        <Col lg={4}>
          <div className="d-grid gap-4">
            <ClinicalTools />
            <Card className="shadow-sm">
              <Card.Header>
                <Card.Title as="h2" className="d-flex align-items-center h5 mb-0"><Search className="me-2 text-primary"/>Find Patient Record</Card.Title>
              </Card.Header>
              <Card.Body>
                <Form.Group controlId="searchPatient">
                  <InputGroup>
                    <Form.Control type="text" placeholder="Type name or case number..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)}/>
                  </InputGroup>
                </Form.Group>
              </Card.Body>
            </Card>
          </div>
        </Col>
      </Row>

      <Modal show={showEditModal} onHide={closeEditModal} centered size="lg">
        <Modal.Header closeButton>
          <Modal.Title className="d-flex align-items-center h5"><Edit className="me-2 text-primary"/> Edit Patient Details</Modal.Title>
        </Modal.Header>
        <Modal.Body>
            {selectedPatient && (
                <Form>
                    <Row className="mb-3 g-3">
                        <Form.Group as={Col} md="4"><Form.Label>First Name</Form.Label><Form.Control type="text" name="firstName" value={editFormData.firstName || ''} onChange={handleEditFormChange} required /></Form.Group>
                        <Form.Group as={Col} md="4"><Form.Label>Middle Name</Form.Label><Form.Control type="text" name="middleName" value={editFormData.middleName || ''} onChange={handleEditFormChange} /></Form.Group>
                        <Form.Group as={Col} md="4"><Form.Label>Last Name</Form.Label><Form.Control type="text" name="lastName" value={editFormData.lastName || ''} onChange={handleEditFormChange} required /></Form.Group>
                    </Row>
                    <Row className="mb-3 g-3">
                        <Form.Group as={Col} md="4"><Form.Label>Date of Birth</Form.Label><Form.Control type="date" name="birthDate" value={editFormData.birthDate || ''} onChange={handleEditFormChange} required /></Form.Group>
                        <Form.Group as={Col} md="4"><Form.Label>Sex</Form.Label><Form.Select name="sex" value={editFormData.sex || 'Female'} onChange={handleEditFormChange}><option>Female</option><option>Male</option></Form.Select></Form.Group>
                        <Form.Group as={Col} md="4"><Form.Label>Contact Number</Form.Label><Form.Control type="text" name="contactNumber" value={editFormData.contactNumber || ''} onChange={handleEditFormChange} /></Form.Group>
                    </Row>
                    <Form.Group className="mb-3"><Form.Label>Address</Form.Label><Form.Control type="text" name="addressWithPurok" value={editFormData.addressWithPurok || ''} onChange={handleEditFormChange} required /></Form.Group>
                    <Form.Group><Form.Check type="checkbox" name="philhealthMember" label="PhilHealth Member?" checked={editFormData.philhealthMember || false} onChange={handleEditFormChange} /></Form.Group>
                </Form>
            )}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="light" onClick={closeEditModal}><X size={16} className="me-1"/> Cancel</Button>
          <Button variant="primary" onClick={handleUpdatePatient}><Save size={16} className="me-1"/> Save Changes</Button>
        </Modal.Footer>
      </Modal>

      <Modal show={showDeleteModal} onHide={closeDeleteModal} centered>
        <Modal.Header closeButton>
          <Modal.Title className="d-flex align-items-center h5"><Trash2 className="me-2 text-danger"/> Confirm Deletion</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          Are you sure you want to delete the record for <strong>{selectedPatient?.firstName} {selectedPatient?.lastName}</strong>? This action cannot be undone. All associated consultation records will also be permanently deleted.
        </Modal.Body>
        <Modal.Footer>
          <Button variant="light" onClick={closeDeleteModal}>Cancel</Button>
          <Button variant="danger" onClick={handleDeletePatient}>Delete Patient</Button>
        </Modal.Footer>
      </Modal>
    </>
  );
}

export default HomePage;