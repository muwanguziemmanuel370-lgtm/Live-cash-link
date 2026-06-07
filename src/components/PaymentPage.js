import React, { useState } from 'react';
import PayPalButton from './PayPalButton';
import './PaymentPage.css';

const PLATFORM_FEE_PERCENTAGE = parseFloat(process.env.REACT_APP_PLATFORM_FEE_PERCENTAGE || 3);
const PLATFORM_FEE_FIXED = parseFloat(process.env.REACT_APP_PLATFORM_FEE_FIXED || 0.30);

function PaymentPage({ onDonationSuccess }) {
  const [donationAmount, setDonationAmount] = useState(50);
  const [customAmount, setCustomAmount] = useState('');
  const [donorName, setDonorName] = useState('');
  const [donorEmail, setDonorEmail] = useState('');
  const [donorMessage, setDonorMessage] = useState('');
  const [showPayment, setShowPayment] = useState(false);
  const [acceptFee, setAcceptFee] = useState(false);

  const predefinedAmounts = [10, 25, 50, 100, 250, 500];

  const handleAmountSelect = (amount) => {
    setDonationAmount(amount);
    setCustomAmount('');
  };

  const handleCustomAmount = (e) => {
    setCustomAmount(e.target.value);
    if (e.target.value) {
      setDonationAmount(parseFloat(e.target.value) || 0);
    }
  };

  const finalAmount = customAmount ? parseFloat(customAmount) : donationAmount;
  const platformFee = (finalAmount * PLATFORM_FEE_PERCENTAGE) / 100 + PLATFORM_FEE_FIXED;
  const totalCharge = acceptFee ? finalAmount + platformFee : finalAmount;
  const organizationReceives = acceptFee ? finalAmount : finalAmount - platformFee;

  return (
    <div className="payment-container">
      <div className="payment-card">
        <h1>Support Our Mission</h1>
        <p className="subtitle">Your donation makes a difference</p>

        <div className="amount-section">
          <h3>Select Donation Amount</h3>
          <div className="amount-buttons">
            {predefinedAmounts.map((amount) => (
              <button
                key={amount}
                className={`amount-btn ${donationAmount === amount && !customAmount ? 'active' : ''}`}
                onClick={() => handleAmountSelect(amount)}
              >
                ${amount}
              </button>
            ))}
          </div>

          <div className="custom-amount">
            <label htmlFor="custom">Or enter custom amount:</label>
            <input
              id="custom"
              type="number"
              placeholder="Enter amount"
              value={customAmount}
              onChange={handleCustomAmount}
              min="1"
              step="0.01"
            />
          </div>
        </div>

        <div className="donor-info-section">
          <h3>Your Information</h3>
          <input
            type="text"
            placeholder="Your Name (Optional)"
            value={donorName}
            onChange={(e) => setDonorName(e.target.value)}
            className="input-field"
          />
          <input
            type="email"
            placeholder="Your Email (Optional)"
            value={donorEmail}
            onChange={(e) => setDonorEmail(e.target.value)}
            className="input-field"
          />
          <textarea
            placeholder="Leave a message (Optional)"
            value={donorMessage}
            onChange={(e) => setDonorMessage(e.target.value)}
            className="input-field"
            rows="3"
          />
        </div>

        <div className="payment-breakdown">
          <h3>Payment Breakdown</h3>
          <div className="breakdown-row">
            <span>Donation Amount:</span>
            <span>${finalAmount.toFixed(2)}</span>
          </div>
          <div className="breakdown-row fee-row">
            <span>Platform Fee ({PLATFORM_FEE_PERCENTAGE}% + ${PLATFORM_FEE_FIXED.toFixed(2)}):</span>
            <span>${platformFee.toFixed(2)}</span>
          </div>
          <div className="breakdown-row highlight">
            <span><strong>Organization Receives:</strong></span>
            <span><strong>${organizationReceives.toFixed(2)}</strong></span>
          </div>
          {!acceptFee && (
            <div className="breakdown-row highlight-total">
              <span><strong>You Pay:</strong></span>
              <span><strong>${totalCharge.toFixed(2)}</strong></span>
            </div>
          )}
        </div>

        <div className="fee-options">
          <label className="fee-option">
            <input
              type="radio"
              name="fee"
              checked={!acceptFee}
              onChange={() => setAcceptFee(false)}
            />
            <span>I'll cover the fees - Organization gets ${finalAmount.toFixed(2)}</span>
          </label>
          <label className="fee-option">
            <input
              type="radio"
              name="fee"
              checked={acceptFee}
              onChange={() => setAcceptFee(true)}
            />
            <span>Add fees to my donation - I'll pay ${(finalAmount + platformFee).toFixed(2)}</span>
          </label>
        </div>

        {!showPayment ? (
          <button
            className="proceed-btn"
            onClick={() => setShowPayment(true)}
            disabled={finalAmount <= 0}
          >
            Proceed to Payment
          </button>
        ) : (
          <div className="paypal-container">
            <PayPalButton
              amount={totalCharge}
              onSuccess={() => {
                onDonationSuccess(finalAmount, {
                  name: donorName,
                  email: donorEmail,
                  message: donorMessage,
                  platformFee: platformFee,
                  totalCharge: totalCharge
                });
                // Reset form
                setShowPayment(false);
                setCustomAmount('');
                setDonorName('');
                setDonorEmail('');
                setDonorMessage('');
                setDonationAmount(50);
                setAcceptFee(false);
              }}
              onError={() => setShowPayment(false)}
            />
          </div>
        )}
      </div>
    </div>
  );
}

export default PaymentPage;
