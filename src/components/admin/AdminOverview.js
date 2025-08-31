import React, { useState, useEffect } from 'react';
import { Row, Col, Card, Badge } from 'react-bootstrap';
import axios from 'axios';

const AdminOverview = () => {
  const [stats, setStats] = useState({
    totalHeads: 0,
    totalProjects: 0,
    pendingProjects: 0,
    completedProjects: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardStats();
  }, []);

  const fetchDashboardStats = async () => {
    try {
      const response = await axios.get('/api/admin/dashboard');
      setStats(response.data);
    } catch (error) {
      console.error('Error fetching dashboard stats:', error);
    } finally {
      setLoading(false);
    }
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
      <h2 className="mb-4">Dashboard Overview</h2>
      
      <Row>
        <Col md={3} className="mb-4">
          <Card className="text-center">
            <Card.Body>
              <Card.Title>Total Heads</Card.Title>
              <h2 className="text-primary">{stats.totalHeads}</h2>
              <Card.Text>Department Heads</Card.Text>
            </Card.Body>
          </Card>
        </Col>
        
        <Col md={3} className="mb-4">
          <Card className="text-center">
            <Card.Body>
              <Card.Title>Total Projects</Card.Title>
              <h2 className="text-info">{stats.totalProjects}</h2>
              <Card.Text>All Projects</Card.Text>
            </Card.Body>
          </Card>
        </Col>
        
        <Col md={3} className="mb-4">
          <Card className="text-center">
            <Card.Body>
              <Card.Title>Pending Projects</Card.Title>
              <h2 className="text-warning">{stats.pendingProjects}</h2>
              <Card.Text>Awaiting Start</Card.Text>
            </Card.Body>
          </Card>
        </Col>
        
        <Col md={3} className="mb-4">
          <Card className="text-center">
            <Card.Body>
              <Card.Title>Completed</Card.Title>
              <h2 className="text-success">{stats.completedProjects}</h2>
              <Card.Text>Finished Projects</Card.Text>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <Row>
        <Col>
          <Card>
            <Card.Header>
              <h5>Quick Actions</h5>
            </Card.Header>
            <Card.Body>
              <p>Welcome to the Admin Dashboard. Here you can:</p>
              <ul>
                <li>View all department heads and their departments</li>
                <li>Add new heads of department</li>
                <li>Monitor all projects across departments</li>
                <li>Track project progress and status</li>
              </ul>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default AdminOverview;
