import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../api';

function MemberDetails() {
  const { id } = useParams();
  const [member, setMember] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchMember = async () => {
      try {
        const response = await api.get(`/members/${id}`);
        setMember(response.data);
      } catch (err) {
        setError('Failed to fetch member details.');
      } finally {
        setLoading(false);
      }
    };
    fetchMember();
  }, [id]);

  if (loading) return <div style={{ textAlign: 'center', padding: '3rem' }}>Loading member profile...</div>;
  if (error) return <div className="error-text" style={{ textAlign: 'center', padding: '3rem' }}>{error}</div>;
  if (!member) return null;

  return (
    <div>
      <Link to="/members" className="back-link">
        <span style={{ marginRight: '0.5rem' }}>←</span> Back to Team Roster
      </Link>
      
      <div className="details-layout">
        <div className="details-img-container">
          {member.profileImage ? (
            <img 
              src={`http://localhost:5000/uploads/${member.profileImage}`} 
              alt={member.name} 
              className="details-img"
              onError={(e) => { e.target.style.display = 'none'; e.target.nextSibling.style.display = 'flex'; }}
            />
          ) : (
             <div className="member-placeholder" style={{ borderRadius: '0.75rem', height: '100%', minHeight: '300px' }}>
                {member.name.charAt(0).toUpperCase()}
             </div>
          )}
          {member.profileImage && <div className="member-placeholder" style={{ display: 'none', borderRadius: '0.75rem', height: '100%', minHeight: '300px' }}>{member.name.charAt(0).toUpperCase()}</div>}
        </div>
        
        <div className="details-info">
          <h1>{member.name}</h1>
          <div className="details-role">{member.role}</div>
          
          <div className="detail-item" style={{ marginTop: '1rem' }}>
            <div className="detail-label">Contact Email</div>
            <div className="detail-value">
              <a href={`mailto:${member.email}`} style={{ color: 'var(--text-main)', textDecoration: 'underline', textDecorationColor: 'var(--border)' }}>
                {member.email}
              </a>
            </div>
          </div>
          
          <div className="detail-item">
            <div className="detail-label">Phone Number</div>
            <div className="detail-value">{member.contact}</div>
          </div>

          <div className="detail-item">
            <div className="detail-label">Biography</div>
            <div className="detail-value" style={{ lineHeight: '1.7', color: 'var(--text-muted)', whiteSpace: 'pre-wrap' }}>
              {member.bio || "No biography provided for this team member."}
            </div>
          </div>
          
          <div className="detail-item" style={{ marginTop: '3rem' }}>
            <div className="detail-label">Joined</div>
            <div className="detail-value" style={{ color: 'var(--text-muted)' }}>
              {new Date(member.createdAt).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default MemberDetails;
