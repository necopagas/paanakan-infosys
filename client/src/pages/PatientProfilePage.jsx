// src/pages/PatientProfilePage.jsx

import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../api'; // GI-ILISDAN
import toast from 'react-hot-toast';
import AddConsultationForm from '../components/AddConsultationForm';
import ConsultationHistory from '../components/ConsultationHistory';
import { User, ArrowLeft } from 'lucide-react';
import { Card, Row, Col, Spinner } from 'react-bootstrap';

const formatDate = (dateString) => {
  if (!dateString) return 'N/A';
  const options = { year: 'numeric', month: 'long', day: 'numeric' };
  return new Date(dateString).toLocaleDateString(undefined, options);
};

const calculateAge = (birthDate) => {
  if (!birthDate) return 'N/A';
  const today = new Date();
  const birth = new Date(birthDate);
  let age = today.getFullYear() - birth.getFullYear();
  const m = today.getMonth() - birth.getMonth();
  if (m < 0 || (m === 0 && today.getDate() < birth.getDate())) {
    age--;
  }
  return age;
};

function PatientProfilePage() {
  const [patient, setPatient] = useState(null);
  const [loading, setLoading] = useState(true);
  const { id } = useParams();

  const fetchPatientData = async () => {
    try {
      setLoading(true);
      const response = await api.get(`/api/patients/${id}`); // GI-ILISDAN
      setPatient(response.data);
    } catch (error) {
      console.error("Failed to fetch patient data:", error);
      toast.error("Could not fetch patient data.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPatientData();
  }, [id]);

  const handleSaveConsultation = async (consultationData) => {
    const savePromise = api.post('/api/consultations', consultationData); // GI-ILISDAN
    
    toast.promise(savePromise, {
      loading: 'Saving consultation...',
      success: (response) => {
        setPatient(prevPatient => ({
          ...prevPatient,
          consultations: [response.data, ...prevPatient.consultations]
        }));
        return 'Consultation saved successfully!';
      },
      error: 'Error: Could not save consultation.',
    });
  };

  if (loading) {
    return (
        <div className="text-center py-5">
            <Spinner animation="border" variant="primary" />
            <p className="mt-2 text-muted">Loading patient data...</p>
        </div>
    );
  }

  if (!patient) {
    return <div className="text-center text-danger py-5">Failed to load patient data.</div>;
  }

  return (
    <div className="d-grid gap-4">
      <Link to="/" className="text-primary fw-medium text-decoration-none d-inline-flex align-items-center">
        <ArrowLeft size={16} className="me-2" />
        Back to Patient List
      </Link>

      <Card className="shadow-sm">
        <Card.Body className="p-4">
          <Row className="align-items-center">
            <Col xs="auto">
              <div className="d-flex align-items-center justify-content-center bg-primary-subtle rounded-circle" style={{ width: '80px', height: '80px' }}>
                <User className="text-primary" size={40} />
              </div>
            </Col>
            <Col>
              <h2 className="h3 fw-bold mb-1">{`${patient.lastName}, ${patient.firstName} ${patient.middleName || ''}`}</h2>
              <p className="text-muted mb-2 font-monospace">Case No: {patient.caseNumber}</p>
            </Col>
          </Row>
          <hr/>
          <Row as="dl" className="mb-0 g-3">
              <Col md={4}>
                  <dt className="small text-muted">Date of Birth</dt>
                  <dd className="mb-0">{formatDate(patient.birthDate)} ({calculateAge(patient.birthDate)} yrs old)</dd>
              </Col>
              <Col md={4}>
                  <dt className="small text-muted">Sex</dt>
                  <dd className="mb-0">{patient.sex}</dd>
              </Col>
              <Col md={4}>
                  <dt className="small text-muted">PhilHealth Member</dt>
                  <dd className="mb-0">{patient.philhealthMember ? 'Yes' : 'No'}</dd>
              </Col>
              <Col md={4}>
                  <dt className="small text-muted">Contact Number</dt>
                  <dd className="mb-0">{patient.contactNumber || 'N/A'}</dd>
              </Col>
              <Col md={8}>
                  <dt className="small text-muted">Address</dt>
                  <dd className="mb-0">{patient.addressWithPurok}</dd>
              </Col>
          </Row>
        </Card.Body>
      </Card>
      
      <AddConsultationForm 
        patientId={patient.id} 
        onSave={handleSaveConsultation} 
      />
      
      <ConsultationHistory consultations={patient.consultations} />
    </div>
  );
}

export default PatientProfilePage;