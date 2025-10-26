import React, { useState } from 'react';
import { Lock, CheckCircle } from 'lucide-react';
import Toast from '../components/Toast';

const ResetPasswordScreen = ({ setView, showToast }) => {
    const [newPassword, setNewPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [isSuccess, setIsSuccess] = useState(false);

    const handleSubmit = () => {
        if (newPassword !== confirmPassword) {
            showToast('Passwords do not match.', 'error');
            return;
        }
        if (newPassword.length < 6) {
            showToast('Password must be at least 6 characters long.', 'error');
            return;
        }
        setIsSuccess(true);
        showToast('Password reset successfully!', 'success');
        setTimeout(() => setView('login'), 3000);
    };

    return (
        <div className="flex items-center justify-center h-screen bg-gray-100 dark:bg-gray-900">
            <div className="w-full max-w-md bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-lg">
                <div className="text-center">
                    <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">Set New Password</h1>
                    {isSuccess ? (
                        <div className="text-center text-green-500">
                            <CheckCircle size={48} className="mx-auto mb-4" />
                            <p>Your password has been updated. Redirecting to login...</p>
                        </div>
                    ) : (
                        <>
                            <p className="text-gray-500 dark:text-gray-400 mb-6">Create a new, strong password.</p>
                            <div className="space-y-4 text-left">
                                <div>
                                    <label className="block text-sm font-medium text-gray-600 dark:text-gray-300 mb-1">New Password</label>
                                    <input type="password" value={newPassword} onChange={e => setNewPassword(e.target.value)} placeholder="••••••••" className="w-full p-3 pl-4 bg-gray-100 dark:bg-gray-700 rounded-lg" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-600 dark:text-gray-300 mb-1">Confirm New Password</label>
                                    <input type="password" value={confirmPassword} onChange={e => setConfirmPassword(e.target.value)} placeholder="••••••••" className="w-full p-3 pl-4 bg-gray-100 dark:bg-gray-700 rounded-lg" />
                                </div>
                            </div>
                            <button onClick={handleSubmit} className="w-full mt-8 p-4 bg-green-500 hover:bg-green-600 rounded-lg font-bold text-white">
                                Reset Password
                            </button>
                        </>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ResetPasswordScreen;