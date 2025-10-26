import React, { useState } from 'react';
import { LogIn } from 'lucide-react';
import { useData } from '../contexts/DataContext';
import ForgotPasswordModal from '../components/ForgotPasswordModal';
import Toast from '../components/Toast';

const LoginScreen = ({ onLogin, setView }) => {
  const [isForgotPassword, setIsForgotPassword] = useState(false);
  const [toast, setToast] = useState(null);
  const { users, requestPasswordReset } = useData();
  const [username, setUsername] = useState('Alex');
  const [password, setPassword] = useState('');

  const showToast = (message, type) => {
    setToast({ message, type });
  };

  const handleForgotPasswordSubmit = (email) => {
    requestPasswordReset(email);
  };

  const handleLoginAttempt = () => {
    const user = users.find(u => u.name.toLowerCase() === username.toLowerCase());
    if (user) {
        onLogin(user);
    } else {
        showToast('Invalid username or password.', 'error');
    }
  };

  return (
    <div 
      className="flex items-center justify-center h-screen bg-cover bg-center"
      style={{
        backgroundImage: `url('/images/login-background.png')`
      }}
    >
      <div className="absolute inset-0 bg-black opacity-50"></div> 

      <div className="relative z-10 w-full max-w-4xl flex h-[550px] rounded-2xl shadow-2xl overflow-hidden">
        
        <div className="w-1/2 h-full hidden md:block">
          <img 
            src="/images/p2.jpeg"
            alt="Gourmet dish"
            className="w-full h-full object-cover"
          />
        </div>

        <div className="w-full md:w-1/2 h-full bg-white dark:bg-gray-800 p-8 flex flex-col justify-center">
          <div className="w-full max-w-sm mx-auto">
            <h1 className="text-4xl font-bold mb-2 text-gray-900 dark:text-white">
              RESTAURANT<span className="text-green-500">POS</span>
            </h1>
            <p className="text-gray-500 dark:text-gray-400 mb-8">Welcome back! Please sign in.</p>
            
            <div className="space-y-4">
              <div>
                <label 
                  htmlFor="username" 
                  className="block text-sm font-bold text-gray-600 dark:text-gray-300 mb-1" // Changed: font-medium to font-bold
                >
                  Username
                </label>
                <input 
                  id="username"
                  type="text" 
                  placeholder="e.g., Alex" 
                  className="w-full p-3 bg-gray-100 dark:bg-gray-700 rounded-lg text-gray-900 dark:text-white" 
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                />
              </div>
              <div>
                <label 
                  htmlFor="password"
                  className="block text-sm font-bold text-gray-600 dark:text-gray-300 mb-1" // Changed: font-medium to font-bold
                >
                  Password
                </label>
                <input 
                  id="password"
                  type="password" 
                  placeholder="••••••••" 
                  className="w-full p-3 bg-gray-100 dark:bg-gray-700 rounded-lg text-gray-900 dark:text-white" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
            </div>

            <div className="flex items-center justify-between mt-6 mb-8">
              <label className="flex items-center">
                <input type="checkbox" className="h-4 w-4 rounded" />
                <span className="ml-2 text-sm text-gray-600 dark:text-gray-300">Remember me</span>
              </label>
              <button onClick={() => setIsForgotPassword(true)} className="text-sm font-medium text-green-600 hover:text-green-500">
                Forgot password?
              </button>
            </div>

            <button 
              onClick={handleLoginAttempt} 
              className="w-full p-4 bg-green-500 hover:bg-green-600 rounded-lg text-lg font-bold text-white flex items-center justify-center"
            >
              <LogIn size={20} className="mr-2"/>
              Sign In
            </button>
            
            <p className="text-center mt-4 text-sm text-gray-500 dark:text-gray-400">
                No account?{' '}
                <button onClick={() => setView('signup')} className="font-medium text-green-600 hover:text-green-500">
                    Create one
                </button>
            </p>
          </div>
        </div>
      </div>

      {isForgotPassword && (
        <ForgotPasswordModal 
          onClose={() => setIsForgotPassword(false)}
          onSubmit={handleForgotPasswordSubmit}
          showToast={showToast}
        />
      )}
      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
    </div>
  );
};

export default LoginScreen;