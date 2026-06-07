import React from 'react';
import { Link } from 'react-router-dom';
import './Dashboard.css';

function Dashboard({ donations, totalRaised }) {
  const campaignGoal = parseFloat(process.env.REACT_APP_CAMPAIGN_GOAL) || 10000;
  const progressPercentage = (totalRaised / campaignGoal) * 100;

  return (
    <div className="dashboard-container">
      <Link to="/" className="back-link">← Back to Donation</Link>

      <div className="dashboard-card">
        <h1>Fundraising Dashboard</h1>

        <div className="progress-section">
          <h2>Campaign Progress</h2>
          <div className="progress-bar-container">
            <div
              className="progress-bar"
              style={{ width: `${Math.min(progressPercentage, 100)}%` }}
            >
              <span className="progress-text">{progressPercentage.toFixed(0)}%</span>
            </div>
          </div>
          <p className="progress-info">
            ${totalRaised.toFixed(2)} of ${campaignGoal.toFixed(2)} raised
          </p>
        </div>

        <div className="stats-grid">
          <div className="stat-card">
            <h3>Total Donations</h3>
            <p className="stat-value">${totalRaised.toFixed(2)}</p>
          </div>
          <div className="stat-card">
            <h3>Number of Donors</h3>
            <p className="stat-value">{donations.length}</p>
          </div>
          <div className="stat-card">
            <h3>Average Donation</h3>
            <p className="stat-value">
              ${donations.length > 0 ? (totalRaised / donations.length).toFixed(2) : '0.00'}
            </p>
          </div>
        </div>

        <div className="donations-list">
          <h2>Recent Donations</h2>
          {donations.length === 0 ? (
            <p className="no-donations">No donations yet. Be the first to contribute!</p>
          ) : (
            <div className="donation-items">
              {[...donations].reverse().map((donation) => (
                <div key={donation.id} className="donation-item">
                  <div className="donation-info">
                    <p className="donor-name">{donation.donorName}</p>
                    {donation.message && <p className="donor-message">"{donation.message}"</p>}
                    <p className="donation-date">
                      {new Date(donation.timestamp).toLocaleDateString()}
                    </p>
                  </div>
                  <p className="donation-amount">${donation.amount.toFixed(2)}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
