import React from 'react';

const PaymentSuccess = () => {
  return (
    <div style={styles.wrapper}>
      <div style={styles.card}>
        <div style={styles.icon}>✔</div>
        <h1 style={styles.title}>Payment Successful</h1>
        <p style={styles.message}>
          Thank you for your purchase. Your payment has been received successfully.
        </p>
        <p style={styles.notice}>Please go back to home.</p>
      </div>
    </div>
  );
};

const styles = {
  wrapper: {
    width: '100vw',
    height: '100vh',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f0fff4',
    padding: '1rem',
    boxSizing: 'border-box',
  },
  card: {
    width: '100%',
    maxWidth: '400px',
    textAlign: 'center',
    backgroundColor: '#ffffff',
    padding: '2rem',
    borderRadius: '12px',
    boxShadow: '0 8px 20px rgba(0, 0, 0, 0.1)',
  },
  icon: {
    fontSize: '3rem',
    color: '#22c55e',
    marginBottom: '1rem',
  },
  title: {
    fontSize: '1.8rem',
    marginBottom: '0.5rem',
    color: '#16a34a',
  },
  message: {
    fontSize: '1rem',
    marginBottom: '1.5rem',
    color: '#4b5563',
  },
  notice: {
    marginTop: '2rem',
    fontSize: '0.95rem',
    color: '#6b7280', // gray-500
    fontStyle: 'italic',
  },
};

export default PaymentSuccess;
