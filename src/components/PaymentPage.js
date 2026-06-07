import React, { useState } from 'react';
import PayPalButton from './PayPalButton';
import './PaymentPage.css';

function PaymentPage({ onDonationSuccess }) {
  const [donationAmount, setDonationAmount] = useState(50);
  const [customAmount, setCustomAmount] = useState('');
  const [donorName, setDonorName] = useState('');
  const [donorEmail, setDonorEmail] = useState('');
  const [donorMessage, setDonorMessage] = useState('');
  const [showPayment, setShowPayment] = useState(false);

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

        <div className="payment-summary">
          <p>Donation Amount: <strong>${finalAmount.toFixed(2)}</strong></p>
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
              amount={finalAmount}
              onSuccess={() => {
                onDonationSuccess(finalAmount, {
                  name: donorName,
                  email: donorEmail,
                  message: donorMessage
                });
                // Reset form
                setShowPayment(false);
                setCustomAmount('');
                setDonorName('');
                setDonorEmail('');
                setDonorMessage('');
                setDonationAmount(50);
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
