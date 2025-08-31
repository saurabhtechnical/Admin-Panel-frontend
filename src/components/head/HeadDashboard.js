import React from 'react';
import { Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import { Container, Row, Col, Nav, Button } from 'react-bootstrap';
import { useAuth } from '../../contexts/AuthContext';

import HeadOverview from './HeadOverview';
import ManageEmployees from './ManageEmployees';
import ManageProjects from './ManageProjects';

const HeadDashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const navItems = [
    { path: '/head', label: 'Overview', component: HeadOverview },
    { path: '/head/employees', label: 'Manage Employees', component: ManageEmployees },
    { path: '/head/projects', label: 'Manage Projects', component: ManageProjects }
  ];

  return (
    <Container fluid>
      <Row>
        {/* Header */}
        <Col className="bg-primary text-white p-3">
          <div className="d-flex justify-content-between align-items-center">
            <h4 className="mb-0">Head of Department Dashboard</h4>
            <div className="d-flex align-items-center">
              <span className="me-3">
                Welcome, {user?.name} ({user?.department})
              </span>
              <Button variant="outline-light" size="sm" onClick={handleLogout}>
                Logout
              </Button>
            </div>
          </div>
        </Col>
      </Row>
      
      <Row>
        {/* Sidebar */}
        <Col md={3} lg={2} className="sidebar p-0">
          <Nav className="flex-column">
            {navItems.map((item) => (
              <Nav.Link
                key={item.path}
                href={item.path}
                active={location.pathname === item.path}
                className="text-white"
                onClick={(e) => {
                  e.preventDefault();
                  navigate(item.path);
                }}
              >
                {item.label}
              </Nav.Link>
            ))}
          </Nav>
        </Col>
        
        {/* Main Content */}
        <Col md={9} lg={10} className="main-content">
          <Routes>
            {navItems.map((item) => (
              <Route
                key={item.path}
                path={item.path === '/head' ? '' : item.path.replace('/head', '')}
                element={<item.component />}
              />
            ))}
          </Routes>
        </Col>
      </Row>
    </Container>
  );
};

export default HeadDashboard;
