import React, { useState, useEffect } from 'react';
import { 
  Card, 
  Button, 
  Table, 
  Modal, 
  Form, 
  Alert, 
  Badge,
  Row,
  Col,
  ListGroup
} from 'react-bootstrap';
import axios from 'axios';
import { toast } from 'react-toastify';
import { format } from 'date-fns';

const ManageProjects = () => {
  const [projects, setProjects] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [showAssignModal, setShowAssignModal] = useState(false);
  const [editingProject, setEditingProject] = useState(null);
  const [selectedProject, setSelectedProject] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    startDate: '',
    endDate: '',
    workingStatus: 'pending'
  });
  const [assignFormData, setAssignFormData] = useState({
    employeeId: ''
  });
  const [error, setError] = useState('');

  useEffect(() => {
    fetchProjects();
    fetchEmployees();
  }, []);

  const fetchProjects = async () => {
    try {
      const response = await axios.get('/api/head/projects');
      setProjects(response.data);
    } catch (error) {
      console.error('Error fetching projects:', error);
      toast.error('Failed to fetch projects');
    } finally {
      setLoading(false);
    }
  };

  const fetchEmployees = async () => {
    try {
      const response = await axios.get('/api/employees');
      setEmployees(response.data);
    } catch (error) {
      console.error('Error fetching employees:', error);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    try {
      if (editingProject) {
        // Update existing project
        await axios.put(`/api/projects/${editingProject._id}`, formData);
        toast.success('Project updated successfully!');
      } else {
        // Create new project
        await axios.post('/api/projects', formData);
        toast.success('Project created successfully!');
      }
      
      setShowModal(false);
      setEditingProject(null);
      setFormData({ name: '', description: '', startDate: '', endDate: '', workingStatus: 'pending' });
      fetchProjects();
    } catch (error) {
      setError(error.response?.data?.message || 'Operation failed');
    }
  };

  const handleAssignEmployee = async (e) => {
    e.preventDefault();
    
    try {
      await axios.post(`/api/projects/${selectedProject._id}/assign-employee`, assignFormData);
      toast.success('Employee assigned successfully!');
      setShowAssignModal(false);
      setAssignFormData({ employeeId: '' });
      fetchProjects();
    } catch (error) {
      setError(error.response?.data?.message || 'Failed to assign employee');
    }
  };

  const handleRemoveEmployee = async (projectId, employeeId) => {
    if (window.confirm('Are you sure you want to remove this employee from the project?')) {
      try {
        await axios.delete(`/api/projects/${projectId}/remove-employee/${employeeId}`);
        toast.success('Employee removed from project');
        fetchProjects();
      } catch (error) {
        toast.error('Failed to remove employee');
      }
    }
  };

  const handleEdit = (project) => {
    setEditingProject(project);
    setFormData({
      name: project.name,
      description: project.description || '',
      startDate: format(new Date(project.startDate), 'yyyy-MM-dd'),
      endDate: format(new Date(project.endDate), 'yyyy-MM-dd'),
      workingStatus: project.workingStatus
    });
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this project?')) {
      try {
        await axios.delete(`/api/projects/${id}`);
        toast.success('Project deleted successfully!');
        fetchProjects();
      } catch (error) {
        toast.error('Failed to delete project');
      }
    }
  };

  const openAddModal = () => {
    setEditingProject(null);
    setFormData({ name: '', description: '', startDate: '', endDate: '', workingStatus: 'pending' });
    setError('');
    setShowModal(true);
  };

  const openAssignModal = (project) => {
    setSelectedProject(project);
    setAssignFormData({ employeeId: '' });
    setError('');
    setShowAssignModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setEditingProject(null);
    setFormData({ name: '', description: '', startDate: '', endDate: '', workingStatus: 'pending' });
    setError('');
  };

  const getStatusBadge = (status) => {
    const variants = {
      'pending': 'warning',
      'in-progress': 'info',
      'completed': 'success',
      'on-hold': 'danger'
    };
    return <Badge bg={variants[status]}>{status.replace('-', ' ')}</Badge>;
  };

  if (loading) {
    return (
      <div className="text-center p-5">
        <div className="spinner-border" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>Manage Projects</h2>
        <Button variant="primary" onClick={openAddModal}>
          Create New Project
        </Button>
      </div>

      <Card>
        <Card.Header>
          <h5>Department Projects</h5>
        </Card.Header>
        <Card.Body>
          {projects.length === 0 ? (
            <p className="text-center text-muted">No projects found. Create your first project!</p>
          ) : (
            <Table responsive striped hover>
              <thead>
                <tr>
                  <th>Project Name</th>
                  <th>Status</th>
                  <th>Start Date</th>
                  <th>End Date</th>
                  <th>Assigned Employees</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {projects.map((project) => (
                  <tr key={project._id}>
                    <td>
                      <strong>{project.name}</strong>
                      {project.description && (
                        <div className="text-muted small">{project.description}</div>
                      )}
                    </td>
                    <td>{getStatusBadge(project.workingStatus)}</td>
                    <td>{format(new Date(project.startDate), 'MMM dd, yyyy')}</td>
                    <td>{format(new Date(project.endDate), 'MMM dd, yyyy')}</td>
                    <td>
                      {project.assignedEmployees.length === 0 ? (
                        <span className="text-muted">No employees assigned</span>
                      ) : (
                        <div>
                          {project.assignedEmployees.map((assignment, index) => (
                            <Badge key={index} bg="secondary" className="me-1">
                              {assignment.employee.name}
                            </Badge>
                          ))}
                        </div>
                      )}
                    </td>
                    <td>
                      <Button
                        variant="outline-success"
                        size="sm"
                        className="me-1"
                        onClick={() => openAssignModal(project)}
                      >
                        Assign
                      </Button>
                      <Button
                        variant="outline-primary"
                        size="sm"
                        className="me-1"
                        onClick={() => handleEdit(project)}
                      >
                        Edit
                      </Button>
                      <Button
                        variant="outline-danger"
                        size="sm"
                        onClick={() => handleDelete(project._id)}
                      >
                        Delete
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>
          )}
        </Card.Body>
      </Card>

      {/* Add/Edit Project Modal */}
      <Modal show={showModal} onHide={closeModal} size="lg">
        <Modal.Header closeButton>
          <Modal.Title>
            {editingProject ? 'Edit Project' : 'Create New Project'}
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {error && <Alert variant="danger">{error}</Alert>}
          
          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-3">
              <Form.Label>Project Name</Form.Label>
              <Form.Control
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                placeholder="Enter project name"
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Description</Form.Label>
              <Form.Control
                as="textarea"
                rows={3}
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Enter project description (optional)"
              />
            </Form.Group>

            <Row>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Start Date</Form.Label>
                  <Form.Control
                    type="date"
                    name="startDate"
                    value={formData.startDate}
                    onChange={handleChange}
                    required
                  />
                </Form.Group>
              </Col>
              
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>End Date</Form.Label>
                  <Form.Control
                    type="date"
                    name="endDate"
                    value={formData.endDate}
                    onChange={handleChange}
                    required
                  />
                </Form.Group>
              </Col>
            </Row>

            <Form.Group className="mb-3">
              <Form.Label>Working Status</Form.Label>
              <Form.Select
                name="workingStatus"
                value={formData.workingStatus}
                onChange={handleChange}
                required
              >
                <option value="pending">Pending</option>
                <option value="in-progress">In Progress</option>
                <option value="completed">Completed</option>
                <option value="on-hold">On Hold</option>
              </Form.Select>
            </Form.Group>

            <div className="d-flex justify-content-end gap-2">
              <Button variant="secondary" onClick={closeModal}>
                Cancel
              </Button>
              <Button variant="primary" type="submit">
                {editingProject ? 'Update Project' : 'Create Project'}
              </Button>
            </div>
          </Form>
        </Modal.Body>
      </Modal>

      {/* Assign Employee Modal */}
      <Modal show={showAssignModal} onHide={() => setShowAssignModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Assign Employee to Project</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {error && <Alert variant="danger">{error}</Alert>}
          
          <Form onSubmit={handleAssignEmployee}>
            <Form.Group className="mb-3">
              <Form.Label>Select Employee</Form.Label>
              <Form.Select
                name="employeeId"
                value={assignFormData.employeeId}
                onChange={(e) => setAssignFormData({ employeeId: e.target.value })}
                required
              >
                <option value="">Choose an employee...</option>
                {employees.map((employee) => (
                  <option key={employee._id} value={employee._id}>
                    {employee.name} ({employee.empId})
                  </option>
                ))}
              </Form.Select>
            </Form.Group>

            <div className="d-flex justify-content-end gap-2">
              <Button variant="secondary" onClick={() => setShowAssignModal(false)}>
                Cancel
              </Button>
              <Button variant="primary" type="submit">
                Assign Employee
              </Button>
            </div>
          </Form>
        </Modal.Body>
      </Modal>
    </div>
  );
};

export default ManageProjects;
