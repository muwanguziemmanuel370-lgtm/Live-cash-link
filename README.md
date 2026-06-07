# Live Cash Link - Fundraising Payment App

A React-based fundraising platform with PayPal integration for accepting donations and payments.

## Features

- **Live Payment Page**: Secure payment processing with PayPal
- **Real-time Donation Tracking**: See funds raised in real-time
- **Campaign Management**: Create and manage fundraising campaigns
- **Responsive Design**: Works on desktop and mobile devices
- **Transaction History**: Track all donations and payments

## Tech Stack

- **Frontend**: React, React Router
- **Payment**: PayPal SDK
- **Styling**: CSS/Tailwind CSS
- **State Management**: React Context API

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

# Start the development server
npm start
```

## Configuration

1. Get your PayPal Client ID from [PayPal Developer Dashboard](https://developer.paypal.com/dashboard/)
2. Add it to your `.env` file
3. Configure campaign details in the settings

## Usage

1. Start the app: `npm start`
2. Navigate to the payment page
3. Enter donation amount
4. Complete payment through PayPal
5. View real-time fundraising progress

## License

MIT
