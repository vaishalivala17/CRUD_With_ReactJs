import { useState, useEffect } from 'react';
import { Container, Form, Button, Table, Modal, Alert } from 'react-bootstrap';
import './App.css';
import { addEmployee, getEmployees, updateEmployee, deleteEmployee, getDeletedEmployees, restoreEmployee, permanentlyDeleteEmployee } from './utils/crud';

export default function App() {
  const [employees, setEmployees] = useState([]);
  const [deletedEmployees, setDeletedEmployees] = useState([]);
  const [showAddModal, setShowAddModal] = useState(false);
  const [showDeletedModal, setShowDeletedModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [successMessage, setSuccessMessage] = useState('');
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    address: '',
    phone: ''
  });

  useEffect(() => {
    loadEmployees();
  }, []);

  const loadEmployees = () => {
    setEmployees(getEmployees());
    setDeletedEmployees(getDeletedEmployees());
  };

  const handleShowAlert = (message) => {
    setSuccessMessage(message);
    setTimeout(() => setSuccessMessage(''), 3000);
  };

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleAddOrUpdate = (e) => {
    e.preventDefault();

    if (!formData.firstName || !formData.lastName || !formData.email || !formData.address || !formData.phone) {
      handleShowAlert('Please fill all fields!');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      handleShowAlert('Please enter a valid email!');
      return;
    }

    const phoneRegex = /^[0-9]{10}$/;
    if (!phoneRegex.test(formData.phone)) {
      handleShowAlert('Please enter a valid 10-digit phone number!');
      return;
    }

    if (editingId) {
      updateEmployee(editingId, formData);
      handleShowAlert('Employee updated successfully!');
      setEditingId(null);
    } else {
      addEmployee(formData);
      handleShowAlert('Employee added successfully!');
    }

    setFormData({
      firstName: '',
      lastName: '',
      email: '',
      address: '',
      phone: ''
    });
    setShowAddModal(false);
    loadEmployees();
  };

  const handleEdit = (employee) => {
    setFormData(employee);
    setEditingId(employee.id);
    setShowAddModal(true);
  };

  const handleDelete = (id) => {
    deleteEmployee(id);
    handleShowAlert('Employee deleted successfully!');
    loadEmployees();
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setFormData({
      firstName: '',
      lastName: '',
      email: '',
      address: '',
      phone: ''
    });
    setShowAddModal(false);
  };

  const handleRestore = (id) => {
    restoreEmployee(id);
    handleShowAlert('Employee restored successfully!');
    loadEmployees();
  };

  const handlePermanentDelete = (id) => {
    if (window.confirm('Are you sure you want to permanently delete this employee?')) {
      permanentlyDeleteEmployee(id);
      handleShowAlert('Employee permanently deleted!');
      loadEmployees();
    }
  };

  return (
    <div className="app-container">
      <Container className="py-5">
        <h1 className="text-center mb-4">Employee Management System</h1>

        {successMessage && (
          <Alert variant="success" dismissible onClose={() => setSuccessMessage('')}>
            {successMessage}
          </Alert>
        )}

        <div className="button-container mb-4">
          <Button
            variant="primary"
            onClick={() => {
              setEditingId(null);
              setFormData({
                firstName: '',
                lastName: '',
                email: '',
                address: '',
                phone: ''
              });
              setShowAddModal(true);
            }}
            className="me-2"
          >
            + Add Employee
          </Button>
          <Button
            variant="danger"
            onClick={() => setShowDeletedModal(true)}
          >
            🗑️ Recently Deleted
          </Button>
        </div>

        {/* Employees Table */}
        <div className="table-responsive">
          <Table striped bordered hover>
            <thead className="table-dark-blue">
              <tr>
                <th>ID</th>
                <th>First Name</th>
                <th>Last Name</th>
                <th>Email</th>
                <th>Address</th>
                <th>Phone</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {employees.length > 0 ? (
                employees.map((employee) => (
                  <tr key={employee.id}>
                    <td>{employee.id}</td>
                    <td>{employee.firstName}</td>
                    <td>{employee.lastName}</td>
                    <td>{employee.email}</td>
                    <td>{employee.address}</td>
                    <td>{employee.phone}</td>
                    <td>
                      <Button
                        variant="info"
                        size="sm"
                        onClick={() => handleEdit(employee)}
                        className="me-2"
                      >
                        Edit
                      </Button>
                      <Button
                        variant="danger"
                        size="sm"
                        onClick={() => handleDelete(employee.id)}
                      >
                        Delete
                      </Button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="7" className="text-center">
                    No employees found
                  </td>
                </tr>
              )}
            </tbody>
          </Table>
        </div>

        {/* Add/Edit Employee Modal */}
        <Modal show={showAddModal} onHide={handleCancelEdit} size="xl">
          <Modal.Header closeButton>
            <Modal.Title>
              {editingId ? 'Edit Employee' : 'Add New Employee'}
            </Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <Form onSubmit={handleAddOrUpdate}>
              <Form.Group className="mb-3">
                <Form.Label>First Name</Form.Label>
                <Form.Control
                  type="text"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleFormChange}
                  placeholder="Enter first name"
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Last Name</Form.Label>
                <Form.Control
                  type="text"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleFormChange}
                  placeholder="Enter last name"
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Email</Form.Label>
                <Form.Control
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleFormChange}
                  placeholder="Enter email"
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Address</Form.Label>
                <Form.Control
                  type="text"
                  name="address"
                  value={formData.address}
                  onChange={handleFormChange}
                  placeholder="Enter address"
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Phone</Form.Label>
                <Form.Control
                  type="text"
                  name="phone"
                  value={formData.phone}
                  onChange={handleFormChange}
                  placeholder="Enter 10-digit phone number"
                  maxLength="10"
                />
              </Form.Group>

              <Modal.Footer>
                <Button variant="secondary" onClick={handleCancelEdit}>
                  Cancel
                </Button>
                <Button variant="primary" type="submit">
                  {editingId ? 'Update' : 'Add'} Employee
                </Button>
              </Modal.Footer>
            </Form>
          </Modal.Body>
        </Modal>

        {/* Recently Deleted Modal */}
        <Modal show={showDeletedModal} onHide={() => setShowDeletedModal(false)} size="xl">
          <Modal.Header closeButton>
            <Modal.Title>Recently Deleted Employees</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            {deletedEmployees.length > 0 ? (
              <div className="table-responsive">
                <Table striped bordered hover>
                  <thead className="table-dark-blue">
                    <tr>
                      <th>ID</th>
                      <th>First Name</th>
                      <th>Last Name</th>
                      <th>Email</th>
                      <th>Address</th>
                      <th>Phone</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {deletedEmployees.map((employee) => (
                      <tr key={employee.id}>
                        <td>{employee.id}</td>
                        <td>{employee.firstName}</td>
                        <td>{employee.lastName}</td>
                        <td>{employee.email}</td>
                        <td>{employee.address}</td>
                        <td>{employee.phone}</td>
                        <td>
                          <Button
                            variant="success"
                            size="sm"
                            onClick={() => handleRestore(employee.id)}
                            className="me-2"
                          >
                            Restore
                          </Button>
                          <Button
                            variant="danger"
                            size="sm"
                            onClick={() => handlePermanentDelete(employee.id)}
                          >
                            Delete
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </Table>
              </div>
            ) : (
              <p className="text-center">No deleted employees</p>
            )}
          </Modal.Body>
        </Modal>
      </Container>
    </div>
  );
}
