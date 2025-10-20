// src/pages/SettingsPage.jsx

import React, { useState, useRef } from 'react';
import api from '../api'; // GI-ILISDAN
import toast from 'react-hot-toast';
import { Card, Form, Button, Alert, Modal, Spinner } from 'react-bootstrap';
import { Database, Upload, Download, AlertTriangle } from 'lucide-react';

const SettingsPage = () => {
  const [backupFile, setBackupFile] = useState(null);
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [isRestoring, setIsRestoring] = useState(false);
  const fileInputRef = useRef(null);

  const handleBackup = () => {
    const backupPromise = api({ // GI-ILISDAN
      url: '/api/backup',
      method: 'GET',
      responseType: 'blob',
    }).then((response) => {
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      const contentDisposition = response.headers['content-disposition'];
      let filename = 'paanakan-backup.json';
      if (contentDisposition) {
          const filenameMatch = contentDisposition.match(/filename="(.+)"/);
          if (filenameMatch && filenameMatch.length === 2)
              filename = filenameMatch[1];
      }
      link.href = url;
      link.setAttribute('download', filename);
      document.body.appendChild(link);
      link.click();
      link.remove();
    });

    toast.promise(backupPromise, {
      loading: 'Generating backup...',
      success: 'Backup downloaded successfully!',
      error: 'Failed to generate backup.',
    });
  };

  const handleFileChange = (e) => setBackupFile(e.target.files[0]);

  const handleRestore = async () => {
    setShowConfirmModal(false);
    setIsRestoring(true);

    const formData = new FormData();
    formData.append('backupFile', backupFile);

    const restorePromise = api.post('/api/restore', formData, { // GI-ILISDAN
      headers: { 'Content-Type': 'multipart/form-data' },
    });

    toast.promise(restorePromise, {
      loading: 'Restoring data... Please wait.',
      success: 'Data restored successfully! The page will now refresh.',
      error: (err) => err.response?.data?.message || 'Failed to restore data.',
    })
    .then(() => {
      setTimeout(() => { window.location.href = '/'; }, 2000);
    })
    .finally(() => {
      setIsRestoring(false);
      setBackupFile(null);
      if(fileInputRef.current) fileInputRef.current.value = null;
    });
  };

  return (
    <>
      <Card className="shadow-sm">
        <Card.Header>
          <Card.Title as="h2" className="d-flex align-items-center h5 mb-0">
            <Database className="me-2 text-primary"/> Data Backup and Restore
          </Card.Title>
        </Card.Header>
        <Card.Body className="p-4 d-grid gap-4">
          <div>
            <h5>Backup Data</h5>
            <p className="text-muted small">Download a full backup of all records as a JSON file. Keep this file in a safe place.</p>
            <Button variant="success" onClick={handleBackup} className="d-inline-flex align-items-center">
              <Download size={16} className="me-2"/> Download Backup File
            </Button>
          </div>
          <hr/>
          <div>
            <h5>Restore Data</h5>
            <Alert variant="danger" className="d-flex align-items-center">
              <AlertTriangle size={32} className="me-3"/>
              <div><strong>Warning:</strong> Restoring data will completely <strong>delete all current records</strong> before importing. Proceed with caution.</div>
            </Alert>
            <Form.Group controlId="backupFile" className="mt-3">
              <Form.Label>Select Backup File (.json)</Form.Label>
              <Form.Control type="file" accept=".json" onChange={handleFileChange} ref={fileInputRef}/>
            </Form.Group>
            <Button variant="danger" onClick={() => setShowConfirmModal(true)} disabled={!backupFile || isRestoring} className="mt-3 d-inline-flex align-items-center">
              {isRestoring ? <Spinner as="span" size="sm" animation="border" className="me-2"/> : <Upload size={16} className="me-2"/>}
              {isRestoring ? 'Restoring...' : 'Restore from File'}
            </Button>
          </div>
        </Card.Body>
      </Card>
      <Modal show={showConfirmModal} onHide={() => setShowConfirmModal(false)} centered>
        <Modal.Header closeButton><Modal.Title className="h5">Confirm Restore Action</Modal.Title></Modal.Header>
        <Modal.Body>
          <p>Are you sure you want to restore from <strong>{backupFile?.name}</strong>?</p>
          <p className="fw-bold text-danger">This will permanently delete all existing data.</p>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowConfirmModal(false)}>Cancel</Button>
          <Button variant="danger" onClick={handleRestore}>Yes, I am sure. Restore Data.</Button>
        </Modal.Footer>
      </Modal>
    </>
  );
};

export default SettingsPage;