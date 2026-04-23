import React from 'react';
import { Link } from 'react-router-dom';

function Home() {
  return (
    <div className="home-hero">
      <div className="banner">
        <h1 className="home-title">Next-Gen Team Management</h1>
        <p className="home-desc">
          Welcome to TeamFlow. Organize, manage, and celebrate your incredible team members in one seamless platform.
        </p>
      </div>
      <div className="home-actions">
        <Link to="/add-member" className="btn btn-primary">
          Add Member
        </Link>
        <Link to="/members" className="btn btn-secondary">
          View Members
        </Link>
      </div>
    </div>
  );
}

export default Home;
