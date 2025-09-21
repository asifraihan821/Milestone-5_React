import React from 'react';
import { Link } from 'react-router';

const PaymentSuccess = () => {
    return (
        <div>
            Payment Success return to <Link to="/dashboard"> Dashboard </Link>
        </div>
    );
};

export default PaymentSuccess;