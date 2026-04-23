import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api';

function ViewMembers() {
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchMembers = async () => {
      try {
        const response = await api.get('/members');
        setMembers(response.data);
      } catch (err) {
        setError('Failed to fetch members data.');
      } finally {
        setLoading(false);
      }
    };
    fetchMembers();
  }, []);

  if (loading) return <div style={{ textAlign: 'center', padding: '3rem' }}>Loading team members...</div>;
  if (error) return <div className="error-text" style={{ textAlign: 'center', padding: '3rem' }}>{error}</div>;

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 className="page-title">Team Roster</h1>
          <p className="page-subtitle">Meet the amazing people building our platform.</p>
        </div>
        <Link to="/add-member" className="btn btn-primary">
          + Add New
        </Link>
      </div>

      {members.length === 0 ? (
        <div className="form-card" style={{ textAlign: 'center', marginTop: '2rem' }}>
          <h3 style={{ marginBottom: '1rem' }}>No members found!</h3>
          <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>Start building your team by adding the first member.</p>
          <Link to="/add-member" className="btn btn-primary">Add First Member</Link>
        </div>
      ) : (
        <div className="members-grid">
          {members.map(member => (
            <div key={member._id} className="member-card">
              <div className="member-img-container">
                {member.profileImage ? (
                  <img 
                    src={`http://localhost:5000/uploads/${member.profileImage}`} 
                    alt={member.name} 
                    className="member-img"
                    onError={(e) => { e.target.style.display = 'none'; e.target.nextSibling.style.display = 'flex'; }}
                  />
                ) : (
                  <div className="member-placeholder">{member.name.charAt(0).toUpperCase()}</div>
                )}
                {member.profileImage && <div className="member-placeholder" style={{ display: 'none' }}>{member.name.charAt(0).toUpperCase()}</div>}
              </div>
              <div className="member-info">
                <h3 className="member-name">{member.name}</h3>
                <span className="member-role">{member.role}</span>
                <div className="member-actions">
                  <Link to={`/members/${member._id}`} className="btn btn-secondary" style={{ width: '100%', fontSize: '0.9rem' }}>
                    View Details
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default ViewMembers;
