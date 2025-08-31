import React, { useState, useEffect } from 'react';
import { Card, Table, Badge } from 'react-bootstrap';
import axios from 'axios';
import { format } from 'date-fns';

const ViewProjects = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    try {
      const response = await axios.get('/api/admin/projects');
      setProjects(response.data);
    } catch (error) {
      console.error('Error fetching projects:', error);
    } finally {
      setLoading(false);
    }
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
      <h2 className="mb-4">View All Projects</h2>
      
      <Card>
        <Card.Header>
          <h5>Projects Across All Departments</h5>
        </Card.Header>
        <Card.Body>
          {projects.length === 0 ? (
            <p className="text-center text-muted">No projects found.</p>
          ) : (
            <Table responsive striped hover>
              <thead>
                <tr>
                  <th>Project Name</th>
                  <th>Department</th>
                  <th>Status</th>
                  <th>Start Date</th>
                  <th>End Date</th>
                  <th>Assigned By</th>
                  <th>Assigned Employees</th>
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
                    <td>
                      <Badge bg="info">{project.department}</Badge>
                    </td>
                    <td>{getStatusBadge(project.workingStatus)}</td>
                    <td>{format(new Date(project.startDate), 'MMM dd, yyyy')}</td>
                    <td>{format(new Date(project.endDate), 'MMM dd, yyyy')}</td>
                    <td>{project.assignedBy?.name || 'N/A'}</td>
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
                  </tr>
                ))}
              </tbody>
            </Table>
          )}
        </Card.Body>
      </Card>
    </div>
  );
};

export default ViewProjects;
