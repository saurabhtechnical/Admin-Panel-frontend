import React from 'react';
import { Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import { Container, Row, Col, Nav, Button } from 'react-bootstrap';
import { useAuth } from '../../contexts/AuthContext';

import AdminOverview from './AdminOverview';
import ManageHeads from './ManageHeads';
import ViewProjects from './ViewProjects';
import AddHeadForm from './AddHeadForm';

const AdminDashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const navItems = [
    { path: '/admin', label: 'Overview', component: AdminOverview },
    { path: '/admin/heads', label: 'Manage Heads', component: ManageHeads },
    { path: '/admin/projects', label: 'View Projects', component: ViewProjects },
    { path: '/admin/add-head', label: 'Add Head', component: AddHeadForm }
  ];

  const getActiveKey = () => {
    const currentPath = location.pathname;
    const activeItem = navItems.find(item => 
      currentPath === item.path || currentPath.startsWith(item.path + '/')
    );
    return activeItem ? activeItem.path : '/admin';
  };

  return (
    <Container fluid>
      <Row>
        {/* Header */}
        <Col className="bg-dark text-white p-3">
          <div className="d-flex justify-content-between align-items-center">
            <h4 className="mb-0">Admin Dashboard</h4>
            <div className="d-flex align-items-center">
              <span className="me-3">Welcome, {user?.name}</span>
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
                path={item.path === '/admin' ? '' : item.path.replace('/admin', '')}
                element={<item.component />}
              />
            ))}
          </Routes>
        </Col>
      </Row>
    </Container>
  );
};

export default AdminDashboard;
