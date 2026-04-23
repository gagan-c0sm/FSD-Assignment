import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api';

function AddMember() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    role: '',
    email: '',
    contact: '',
    bio: ''
  });
  const [image, setImage] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleImageChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setImage(e.target.files[0]);
    }
  };

  const validate = () => {
    if (!formData.name.trim()) return 'Name is required';
    if (!formData.role.trim()) return 'Role is required';
    if (!formData.email.trim() || !/^\S+@\S+\.\S+$/.test(formData.email)) return 'Valid email is required';
    if (!formData.contact.trim()) return 'Contact number is required';
    return null;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationError = validate();
    if (validationError) {
      setError(validationError);
      return;
    }

    setLoading(true);
    setError('');

    try {
      const data = new FormData();
      Object.keys(formData).forEach(key => {
        data.append(key, formData[key]);
      });
      if (image) {
        data.append('profileImage', image);
      }

      await api.post('/members', data, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      navigate('/members');
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to add member. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h1 className="page-title">Add New Member</h1>
      <p className="page-subtitle">Enter details to onboard a new team member.</p>

      <form className="form-card" onSubmit={handleSubmit}>
        {error && <div className="error-text" style={{ marginBottom: '1rem', padding: '0.75rem', backgroundColor: 'rgba(239, 68, 68, 0.1)', borderRadius: '0.5rem' }}>{error}</div>}
        
        <div className="form-group">
          <label htmlFor="name">Full Name *</label>
          <input type="text" id="name" name="name" className="form-control" value={formData.name} onChange={handleChange} placeholder="e.g. Jane Doe" required />
        </div>

        <div className="form-group">
          <label htmlFor="role">Role *</label>
          <input type="text" id="role" name="role" className="form-control" value={formData.role} onChange={handleChange} placeholder="e.g. Senior Frontend Engineer" required />
        </div>

        <div className="form-group">
          <label htmlFor="email">Email Address *</label>
          <input type="email" id="email" name="email" className="form-control" value={formData.email} onChange={handleChange} placeholder="jane@example.com" required />
        </div>

        <div className="form-group">
          <label htmlFor="contact">Contact Number *</label>
          <input type="text" id="contact" name="contact" className="form-control" value={formData.contact} onChange={handleChange} placeholder="+1 (555) 000-0000" required />
        </div>

        <div className="form-group">
          <label htmlFor="bio">Biography / Additional Details</label>
          <textarea id="bio" name="bio" className="form-control" value={formData.bio} onChange={handleChange} rows="4" placeholder="Tell us about the member..."></textarea>
        </div>

        <div className="form-group">
          <label htmlFor="profileImage">Profile Photo</label>
          <input type="file" id="profileImage" name="profileImage" className="form-control" onChange={handleImageChange} accept="image/jpeg, image/png, image/webp" style={{ padding: '0.5rem' }} />
        </div>

        <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '1rem' }} disabled={loading}>
          {loading ? 'Adding Member...' : 'Add Team Member'}
        </button>
      </form>
    </div>
  );
}

export default AddMember;
