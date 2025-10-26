import React, { useState } from 'react';
import { LogIn } from 'lucide-react';

const API_URL = 'http://localhost:3001/api';

const SignUpScreen = ({ onSignUpSuccess, setView, showToast }) => {
    const [restaurantName, setRestaurantName] = useState('');
    const [ownerName, setOwnerName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleSignUp = async () => {
        if (!restaurantName || !ownerName || !email || !password) {
            return showToast('Please fill out all fields.', 'error');
        }
        try {
            const response = await fetch(`${API_URL}/restaurants/signup`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ restaurantName, ownerName, email, password }),
            });
            const data = await response.json();
            if (!response.ok) throw new Error(data.message);
            onSignUpSuccess(data); // Pass both user and restaurant object to App
        } catch (error) {
            showToast(error.message || 'Sign-up failed.', 'error');
        }
    };

    return (
        <div className="flex items-center justify-center min-h-screen bg-gray-50 dark:bg-gray-900">
            <div className="w-full max-w-md bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-lg">
                <div className="text-center">
                    <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Create Your Restaurant Account</h1>
                    <p className="text-gray-500 dark:text-gray-400 mt-2 mb-8">Join the platform and manage your business.</p>
                </div>
                <div className="space-y-4">
                    <input type="text" value={restaurantName} onChange={e => setRestaurantName(e.target.value)} placeholder="Restaurant Name" className="w-full p-3 bg-gray-100 dark:bg-gray-700 rounded-lg text-gray-900 dark:text-white" />
                    <input type="text" value={ownerName} onChange={e => setOwnerName(e.target.value)} placeholder="Your Name" className="w-full p-3 bg-gray-100 dark:bg-gray-700 rounded-lg text-gray-900 dark:text-white" />
                    <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="Email Address" className="w-full p-3 bg-gray-100 dark:bg-gray-700 rounded-lg text-gray-900 dark:text-white" />
                    <input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="Password" className="w-full p-3 bg-gray-100 dark:bg-gray-700 rounded-lg text-gray-900 dark:text-white" />
                </div>
                <button onClick={handleSignUp} className="w-full mt-8 p-4 bg-green-500 hover:bg-green-600 rounded-lg font-bold text-white flex items-center justify-center">
                    <LogIn size={20} className="mr-2"/>Sign Up & Create Restaurant
                </button>
                <p className="text-center mt-4 text-sm text-gray-500 dark:text-gray-400">
                    Already have an account?{' '}
                    <button onClick={() => setView('login')} className="font-medium text-green-600 hover:text-green-500">
                        Sign In
                    </button>
                </p>
            </div>
        </div>
    );
};

export default SignUpScreen;