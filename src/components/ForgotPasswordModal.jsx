import React, { useState } from 'react';
import Modal from './Modal';
import { Mail } from 'lucide-react';

const ForgotPasswordModal = ({ onClose, onSubmit, showToast }) => {
    const [email, setEmail] = useState('');

    const handleSubmit = () => {
        if (email) {
            onSubmit(email);
            showToast('If an account exists, a reset link has been sent.', 'success');
            onClose();
        } else {
            showToast('Please enter an email address.', 'error');
        }
    };

    return (
        <Modal title="Reset Password" onClose={onClose}>
            <div className="space-y-4 text-gray-800 dark:text-white">
                <p className="text-sm text-gray-600 dark:text-gray-400">
                    Enter your email address below, and we'll send you a link to reset your password.
                </p>
                <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-600 dark:text-gray-300 mb-1">
                        Email Address
                    </label>
                    <div className="relative">
                         <Mail size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                        <input
                            type="email"
                            id="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="you@example.com"
                            className="w-full p-3 pl-10 bg-gray-100 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                        />
                    </div>
                </div>
                <button
                    onClick={handleSubmit}
                    className="w-full p-3 bg-green-500 hover:bg-green-600 rounded-lg font-bold text-white"
                >
                    Send Reset Link
                </button>
            </div>
        </Modal>
    );
};

export default ForgotPasswordModal;