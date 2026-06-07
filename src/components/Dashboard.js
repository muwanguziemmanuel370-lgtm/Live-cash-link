import React from 'react';
import { Link } from 'react-router-dom';
import './Dashboard.css';

const PLATFORM_FEE_PERCENTAGE = parseFloat(process.env.REACT_APP_PLATFORM_FEE_PERCENTAGE || 3);
const PLATFORM_FEE_FIXED = parseFloat(process.env.REACT_APP_PLATFORM_FEE_FIXED || 0.30);

function Dashboard({ donations, totalRaised }) {
  const campaignGoal = parseFloat(process.env.REACT_APP_CAMPAIGN_GOAL) || 10000;
  const progressPercentage = (totalRaised / campaignGoal) * 100;

  // Calculate platform revenue
  const totalPlatformFees = donations.reduce((sum, donation) => sum + (donation.platformFee || 0), 0);
  const organizationRevenue = donations.reduce((sum, donation) => sum + (donation.amount || 0), 0);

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
            <h3>Organization Revenue</h3>
            <p className="stat-value">${organizationRevenue.toFixed(2)}</p>
            <p className="stat-label">Total donations received</p>
          </div>
          <div className="stat-card">
            <h3>Platform Fees Generated</h3>
            <p className="stat-value platform-revenue">${totalPlatformFees.toFixed(2)}</p>
            <p className="stat-label">Your earnings</p>
          </div>
          <div className="stat-card">
            <h3>Number of Donors</h3>
            <p className="stat-value">{donations.length}</p>
            <p className="stat-label">Total supporters</p>
          </div>
          <div className="stat-card">
            <h3>Average Donation</h3>
            <p className="stat-value">
              ${donations.length > 0 ? (totalRaised / donations.length).toFixed(2) : '0.00'}
            </p>
            <p className="stat-label">Per donor</p>
          </div>
        </div>

        <div className="revenue-breakdown">
          <h2>Revenue Breakdown</h2>
          <div className="breakdown-chart">
            <div className="chart-item">
              <div className="chart-bar organization">
                <div className="bar-fill" style={{ width: `${(organizationRevenue / (organizationRevenue + totalPlatformFees)) * 100 || 0}%` }}></div>
              </div>
              <p>Organization: ${organizationRevenue.toFixed(2)}</p>
            </div>
            <div className="chart-item">
              <div className="chart-bar platform">
                <div className="bar-fill" style={{ width: `${(totalPlatformFees / (organizationRevenue + totalPlatformFees)) * 100 || 0}%` }}></div>
              </div>
              <p>Platform Fees: ${totalPlatformFees.toFixed(2)}</p>
            </div>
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
                  <div className="donation-amounts">
                    <div className="amount-detail">
                      <p className="donation-amount">${donation.amount.toFixed(2)}</p>
                      <p className="amount-label">Donation</p>
                    </div>
                    {donation.platformFee > 0 && (
                      <div className="amount-detail fee">
                        <p className="donation-amount">${donation.platformFee.toFixed(2)}</p>
                        <p className="amount-label">Fee</p>
                      </div>
                    )}
                  </div>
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
