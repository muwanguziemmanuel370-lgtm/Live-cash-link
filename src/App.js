import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import PaymentPage from './components/PaymentPage';
import Dashboard from './components/Dashboard';
import Pricing from './components/Pricing';
import Header from './components/Header';
import './App.css';

function App() {
  const [totalRaised, setTotalRaised] = useState(0);
  const [donations, setDonations] = useState([]);

  useEffect(() => {
    // Load donations from localStorage
    const savedDonations = localStorage.getItem('donations');
    if (savedDonations) {
      const parsedDonations = JSON.parse(savedDonations);
      setDonations(parsedDonations);
      const total = parsedDonations.reduce((sum, donation) => sum + donation.amount, 0);
      setTotalRaised(total);
    }
  }, []);

  const handleDonationSuccess = (amount, donorInfo) => {
    const newDonation = {
      id: Date.now(),
      amount,
      donorName: donorInfo.name || 'Anonymous',
      email: donorInfo.email || '',
      timestamp: new Date().toISOString(),
      message: donorInfo.message || '',
      platformFee: donorInfo.platformFee || 0,
      totalCharge: donorInfo.totalCharge || amount
    };

    const updatedDonations = [...donations, newDonation];
    setDonations(updatedDonations);
    setTotalRaised(totalRaised + amount);

    // Save to localStorage
    localStorage.setItem('donations', JSON.stringify(updatedDonations));
  };

  return (
    <Router>
      <div className="app">
        <Header totalRaised={totalRaised} />
        <Routes>
          <Route path="/" element={<PaymentPage onDonationSuccess={handleDonationSuccess} />} />
          <Route path="/dashboard" element={<Dashboard donations={donations} totalRaised={totalRaised} />} />
          <Route path="/pricing" element={<Pricing />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
