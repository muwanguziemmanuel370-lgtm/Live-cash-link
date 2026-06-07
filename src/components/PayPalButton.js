import React, { useEffect } from 'react';
import './PayPalButton.css';

function PayPalButton({ amount, onSuccess, onError }) {
  useEffect(() => {
    const script = document.createElement('script');
    script.src = `https://www.paypal.com/sdk/js?client-id=${process.env.REACT_APP_PAYPAL_CLIENT_ID}`;
    script.async = true;
    script.onload = () => {
      if (window.paypal) {
        window.paypal
          .Buttons({
            createOrder: (data, actions) => {
              return actions.order.create({
                purchase_units: [
                  {
                    amount: {
                      value: amount.toString(),
                    },
                  },
                ],
              });
            },
            onApprove: (data, actions) => {
              return actions.order.capture().then((details) => {
                console.log('Payment successful:', details);
                onSuccess(details);
              });
            },
            onError: (err) => {
              console.error('Payment error:', err);
              onError(err);
            },
          })
          .render('#paypal-button-container');
      }
    };
    document.body.appendChild(script);

    return () => {
      if (document.body.contains(script)) {
        document.body.removeChild(script);
      }
    };
  }, [amount, onSuccess, onError]);

  return (
    <div className="paypal-button-wrapper">
      <div id="paypal-button-container"></div>
    </div>
  );
}

export default PayPalButton;
