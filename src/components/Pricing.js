import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Pricing.css';

function Pricing() {
  const navigate = useNavigate();
  const [billingCycle, setBillingCycle] = useState('monthly');

  const plans = [
    {
      name: 'Free',
      monthlyPrice: 0,
      yearlyPrice: 0,
      description: 'Get started with fundraising',
      features: [
        '✓ 1 Active Campaign',
        '✓ Basic Dashboard',
        '✓ Up to $1,000 raised',
        '✓ Email Support',
        '✗ Custom Branding',
        '✗ Advanced Analytics'
      ],
      cta: 'Get Started',
      color: '#667eea'
    },
    {
      name: 'Pro',
      monthlyPrice: 9.99,
      yearlyPrice: 99.99,
      description: 'For serious fundraisers',
      features: [
        '✓ Unlimited Campaigns',
        '✓ Advanced Dashboard',
        '✓ Unlimited Fundraising',
        '✓ Priority Support',
        '✓ Custom Branding',
        '✗ API Access'
      ],
      cta: 'Upgrade to Pro',
      color: '#764ba2',
      popular: true
    },
    {
      name: 'Business',
      monthlyPrice: 29.99,
      yearlyPrice: 299.99,
      description: 'For organizations',
      features: [
        '✓ Everything in Pro',
        '✓ Team Management',
        '✓ Advanced Analytics',
        '✓ Dedicated Support',
        '✓ Custom Domain',
        '✓ API Access'
      ],
      cta: 'Upgrade to Business',
      color: '#f093fb'
    }
  ];

  const addOns = [
    { name: 'Custom Domain', price: 4.99, description: 'Use your own domain' },
    { name: 'Branded Emails', price: 2.99, description: 'Custom email receipts' },
    { name: 'Advanced Analytics', price: 9.99, description: 'Detailed donor insights' },
    { name: 'Donor Management', price: 14.99, description: 'CRM tools' }
  ];

  return (
    <div className="pricing-container">
      <div className="pricing-header">
        <h1>Simple, Transparent Pricing</h1>
        <p>Choose the perfect plan for your fundraising needs</p>
        
        <div className="billing-toggle">
          <button
            className={`toggle-btn ${billingCycle === 'monthly' ? 'active' : ''}`}
            onClick={() => setBillingCycle('monthly')}
          >
            Monthly
          </button>
          <button
            className={`toggle-btn ${billingCycle === 'yearly' ? 'active' : ''}`}
            onClick={() => setBillingCycle('yearly')}
          >
            Yearly (Save 17%)
          </button>
        </div>
      </div>

      <div className="pricing-cards">
        {plans.map((plan, index) => (
          <div
            key={index}
            className={`pricing-card ${plan.popular ? 'popular' : ''}`}
            style={{ borderTopColor: plan.color }}
          >
            {plan.popular && <div className="popular-badge">Most Popular</div>}
            <h3>{plan.name}</h3>
            <p className="plan-description">{plan.description}</p>
            
            <div className="price">
              <span className="amount">
                ${billingCycle === 'monthly' ? plan.monthlyPrice : plan.yearlyPrice}
              </span>
              <span className="period">/{billingCycle === 'monthly' ? 'month' : 'year'}</span>
            </div>

            <button
              className="cta-btn"
              style={{ backgroundColor: plan.color }}
              onClick={() => navigate('/')}
            >
              {plan.cta}
            </button>

            <div className="features-list">
              {plan.features.map((feature, idx) => (
                <div key={idx} className="feature">
                  {feature}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="add-ons-section">
        <h2>Add-ons</h2>
        <p>Enhance your plan with premium features</p>
        <div className="add-ons-grid">
          {addOns.map((addon, index) => (
            <div key={index} className="add-on-card">
              <h4>{addon.name}</h4>
              <p className="addon-description">{addon.description}</p>
              <p className="addon-price">${addon.price}/month</p>
              <button className="addon-btn">Add to Plan</button>
            </div>
          ))}
        </div>
      </div>

      <div className="faq-section">
        <h2>Frequently Asked Questions</h2>
        <div className="faq-items">
          <div className="faq-item">
            <h4>Do you charge transaction fees?</h4>
            <p>We charge 3% + $0.30 per transaction through our platform. You can choose to cover these fees or add them to your donation.</p>
          </div>
          <div className="faq-item">
            <h4>Can I upgrade or downgrade anytime?</h4>
            <p>Yes! Change your plan anytime. Your new pricing will take effect on your next billing date.</p>
          </div>
          <div className="faq-item">
            <h4>Is there a free trial?</h4>
            <p>Yes, start with our Free plan with no credit card required. Upgrade whenever you're ready.</p>
          </div>
          <div className="faq-item">
            <h4>What payment methods do you accept?</h4>
            <p>We accept all major credit cards, PayPal, and bank transfers for Business plans.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Pricing;
