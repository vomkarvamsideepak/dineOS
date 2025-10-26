import React, { useState, useEffect } from 'react';
import { useData } from './contexts/DataContext';

// Import All Page Components
import LoginScreen from './pages/LoginScreen';
import SignUpScreen from './pages/SignUpScreen';
import TableView from './pages/TableView';
import OrderScreen from './pages/OrderScreen';
import PaymentScreen from './pages/PaymentScreen';
import KitchenDisplayScreen from './pages/KitchenDisplayScreen';
import AdminPanel from './pages/AdminPanel';
import SettingsScreen from './pages/SettingsScreen';
import ResetPasswordScreen from './pages/ResetPasswordScreen';

// Import All UI Components
import ForgotPasswordModal from './components/ForgotPasswordModal';
import Toast from './components/Toast';
import NotificationPanel from './components/NotificationPanel';

const App = () => {
  const [view, setView] = useState('login');
  const [activeTable, setActiveTable] = useState(null);
  const [currentOrder, setCurrentOrder] = useState([]);
  const [user, setUser] = useState(null);
  const [toast, setToast] = useState(null);
  const [showNotifications, setShowNotifications] = useState(false);
  const [isForgotPassword, setIsForgotPassword] = useState(false);
  const [resetToken, setResetToken] = useState(null);

  const { findTableByName, clearTable, notifications, markNotificationAsRead, clearNotifications, requestPasswordReset } = useData();

  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const token = urlParams.get('token');
    if (token) {
      setResetToken(token);
      setView('reset-password');
    }
  }, []);

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
  };

  const handleLoginSuccess = (loggedInUser) => {
    setUser(loggedInUser);
    setView('tables');
  };

  const handleLogout = () => {
    setUser(null);
    setView('login');
  };

  const handleTableSelect = (table) => {
    setActiveTable(table);
    setCurrentOrder(table.currentOrder || []);
    setView('order');
  };

  const handleNavigationFromKitchen = (kitchenOrder, destination) => {
    const tableForOrder = findTableByName(kitchenOrder.table);
    if (tableForOrder) {
      setActiveTable(tableForOrder);
      setCurrentOrder(tableForOrder.currentOrder || []);
      setView(destination);
    }
  };

  const handlePaymentSuccess = (tableId, paymentMethod) => {
    clearTable(tableId, paymentMethod, currentOrder);
    setView('tables');
    showToast('Payment successful!', 'success');
  };

  const handleForgotPasswordSubmit = (email) => {
    requestPasswordReset(email);
    showToast('If an account exists with that email, a reset simulation will log in the console.', 'success');
    setIsForgotPassword(false);
  };

  const renderView = () => {
    if (view === 'reset-password' && resetToken) {
      return <ResetPasswordScreen token={resetToken} setView={setView} showToast={showToast} />;
    }
    
    if (!user) {
      if (view === 'signup') {
        return <SignUpScreen onSignUpSuccess={handleLoginSuccess} setView={setView} showToast={showToast} />;
      }
      return <LoginScreen onLogin={handleLoginSuccess} setView={setView} showToast={showToast} openForgotPassword={() => setIsForgotPassword(true)} />;
    }

    const commonSidebarProps = {
      user,
      onLogout: handleLogout,
      setView,
      toggleNotifications: () => setShowNotifications(prev => !prev),
      unreadCount: notifications.filter(n => !n.read).length
    };

    switch (view) {
      case 'tables':
        return <TableView onTableSelect={handleTableSelect} {...commonSidebarProps} />;
      case 'order':
        return <OrderScreen table={activeTable} order={currentOrder} setOrder={setCurrentOrder} setView={setView} />;
      case 'payment':
        return <PaymentScreen order={currentOrder} table={activeTable} onPaymentSuccess={handlePaymentSuccess} setView={setView} />;
      case 'kitchen':
        return <KitchenDisplayScreen setView={setView} onNavigate={handleNavigationFromKitchen} />;
      case 'admin':
        return <AdminPanel showToast={showToast} {...commonSidebarProps} />;
      case 'settings':
        return <SettingsScreen setView={setView} />;
      default:
        return <TableView onTableSelect={handleTableSelect} {...commonSidebarProps} />;
    }
  };

  return (
    <div className="bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white font-sans antialiased min-h-screen">
      {renderView()}
      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
      {showNotifications && (
        <NotificationPanel
          notifications={notifications}
          onClose={() => setShowNotifications(false)}
          onMarkAsRead={markNotificationAsRead}
          onClearAll={clearNotifications}
        />
      )}
      {isForgotPassword && (
        <ForgotPasswordModal
          onClose={() => setIsForgotPassword(false)}
          onSubmit={handleForgotPasswordSubmit}
          showToast={showToast}
        />
      )}
    </div>
  );
};

export default App;