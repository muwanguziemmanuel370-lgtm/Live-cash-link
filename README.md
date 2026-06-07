# Live Cash Link - Fundraising Payment App

A React-based fundraising platform with PayPal integration for accepting donations and payments, complete with monetization features.

## Features

### Core Features
- **Live Payment Page**: Secure payment processing with PayPal
- **Real-time Donation Tracking**: See funds raised in real-time
- **Campaign Management**: Create and manage fundraising campaigns
- **Responsive Design**: Works on desktop and mobile devices
- **Transaction History**: Track all donations and payments

### Monetization Features ✨
- **Transaction Fees**: Earn 3% + $0.30 on each transaction
- **Fee Options**: Donors can choose to cover fees or add them to donation
- **Revenue Dashboard**: Track platform earnings
- **Pricing Plans**: Free, Pro, and Business tiers
- **Add-ons**: Premium features like custom domains and analytics
- **Real-time Revenue Tracking**: Monitor all platform earnings

## Tech Stack

- **Frontend**: React, React Router
- **Payment**: PayPal SDK
- **Styling**: CSS
- **State Management**: React Context API & localStorage
- **Payments**: Stripe ready (add-on)

## Getting Started

### Prerequisites

- Node.js 14+
- npm or yarn
- PayPal Developer Account

### Installation

```bash
# Clone the repository
git clone https://github.com/muwanguziemmanuel370-lgtm/live-cash-link.git

# Install dependencies
cd live-cash-link
npm install

# Create .env file
cp .env.example .env

# Add your PayPal Client ID to .env
REACT_APP_PAYPAL_CLIENT_ID=your_client_id_here
REACT_APP_PLATFORM_FEE_PERCENTAGE=3
REACT_APP_PLATFORM_FEE_FIXED=0.30

# Start the development server
npm start
```

## Configuration

1. Get your PayPal Client ID from [PayPal Developer Dashboard](https://developer.paypal.com/dashboard/)
2. Add it to your `.env` file
3. Configure platform fees (default: 3% + $0.30)
4. Customize campaign details in the settings

## Monetization Model

### Transaction Fees
- Platform charge: **3% + $0.30** per transaction
- Donors can choose to cover fees or add them to their donation
- Real-time tracking of platform revenue on dashboard

### Pricing Plans (Coming Soon)
- **Free**: 1 campaign, basic dashboard, up to $1,000
- **Pro**: $9.99/month - unlimited campaigns, advanced features
- **Business**: $29.99/month - team management, API access, custom domain

### Add-ons
- Custom Domain: $4.99/month
- Branded Emails: $2.99/month
- Advanced Analytics: $9.99/month
- Donor Management: $14.99/month

## Usage

1. Start the app: `npm start`
2. Navigate to the payment page
3. Select or enter donation amount
4. Choose fee option (cover fees or add to donation)
5. Complete payment through PayPal
6. View real-time fundraising progress and platform revenue on dashboard

## Dashboard Features

- **Campaign Progress**: Visual progress toward fundraising goal
- **Organization Revenue**: Total donations received
- **Platform Fees Generated**: Your earnings from transactions
- **Donor Statistics**: Number of donors and average donation
- **Revenue Breakdown**: Chart showing organization vs platform earnings
- **Donation History**: Detailed list with donor info and fee breakdown

## Revenue Tracking

All platform earnings are:
- Calculated in real-time
- Displayed on the dashboard
- Tracked per transaction
- Visible in donation history
- Automatically calculated based on configured fees

## Future Enhancements

- [ ] User authentication and multi-campaign support
- [ ] Stripe integration for subscription management
- [ ] Email receipts and notifications
- [ ] Advanced analytics and reporting
- [ ] Donor CRM tools
- [ ] Custom branding options
- [ ] API for third-party integrations

## License

MIT
