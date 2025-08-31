import React, { useState, useEffect } from 'react';
import { Card, Table, Badge } from 'react-bootstrap';
import axios from 'axios';

const ManageHeads = () => {
  const [heads, setHeads] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchHeads();
  }, []);

  const fetchHeads = async () => {
    try {
      const response = await axios.get('/api/admin/heads');
      setHeads(response.data);
    } catch (error) {
      console.error('Error fetching heads:', error);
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
      <h2 className="mb-4">Manage Heads of Department</h2>
      
      <Card>
        <Card.Header>
          <h5>Department Heads</h5>
        </Card.Header>
        <Card.Body>
          {heads.length === 0 ? (
            <p className="text-center text-muted">No department heads found.</p>
          ) : (
            <Table responsive striped hover>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Department</th>
                  <th>Role</th>
                  <th>Created Date</th>
                </tr>
              </thead>
              <tbody>
                {heads.map((head) => (
                  <tr key={head._id}>
                    <td>
                      <strong>{head.name}</strong>
                    </td>
                    <td>{head.email}</td>
                    <td>
                      <Badge bg="info">{head.department}</Badge>
                    </td>
                    <td>
                      <Badge bg="primary">{head.role}</Badge>
                    </td>
                    <td>{new Date(head.createdAt).toLocaleDateString()}</td>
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

export default ManageHeads;
