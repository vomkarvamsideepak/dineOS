import React, { useEffect } from 'react';
import { CheckCircle, AlertCircle } from 'lucide-react';

const Toast = ({ message, type, onClose }) => {
    useEffect(() => {
        const timer = setTimeout(() => {
            onClose();
        }, 3000);
        return () => clearTimeout(timer);
    }, [onClose]);

    const isSuccess = type === 'success';

    return (
        <div className={`fixed bottom-5 right-5 flex items-center p-4 rounded-lg shadow-lg text-white animate-fade-in-up z-50 ${isSuccess ? 'bg-green-600' : 'bg-red-600'}`}>
            {isSuccess ? <CheckCircle className="mr-3" /> : <AlertCircle className="mr-3" />}
            <span>{message}</span>
        </div>
    );
};

export default Toast;