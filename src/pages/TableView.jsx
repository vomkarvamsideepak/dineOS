import React, { useState } from 'react';
import { User, Clock, UserCircle } from 'lucide-react';
import { useData } from '../contexts/DataContext';
import { useTheme } from '../contexts/ThemeContext';
import Sidebar from '../components/Sidebar';

const TableView = ({ onTableSelect, setView, user, onLogout, toggleNotifications, unreadCount }) => {
  const { tables } = useData();
  const { theme } = useTheme();
  const [filter, setFilter] = useState('all');

  // Safely filter tables, defaulting to an empty array if tables haven't loaded yet
  const filteredTables = (tables || []).filter(t => filter === 'all' || t.status === filter);
  
  // Gets the class for the colored left border of the card
  const getStatusBorderColor = (status, currentTheme) => {
    switch(status) {
      case 'available': 
        return 'border-green-400';
      case 'occupied': 
        return currentTheme === 'light' ? 'border-red-500' : 'border-blue-500';
      case 'reserved': 
        return 'border-yellow-500';
      default: 
        return 'border-gray-300 dark:border-gray-700';
    }
  };

  // Gets the class for the main background of the card (light theme only)
  const getCardBackgroundClass = (status, currentTheme) => {
    if (currentTheme === 'dark') {
      return 'dark:bg-gray-800'; // Keep dark theme background consistent
    }
    switch (status) {
      case 'occupied':
        return 'bg-red-100'; // Darker red background
      case 'reserved':
        return 'bg-yellow-100'; // Darker yellow background
      case 'available':
      default:
        return 'bg-white';
    }
  };

  // Gets the class for the small status badge inside the card
  const getStatusBadgeColor = (status, currentTheme) => {
      switch(status) {
          case 'available': return 'bg-green-100 text-green-800 dark:bg-green-500/20 dark:text-green-300';
          case 'occupied': return currentTheme === 'light' ? 'bg-red-200 text-red-800' : 'bg-blue-500/20 text-blue-300';
          case 'reserved': return currentTheme === 'light' ? 'bg-yellow-200 text-yellow-800' : 'bg-yellow-500/20 dark:text-yellow-300';
          default: return '';
      }
  };

  return (
    <div className="flex h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white">
      <Sidebar setView={setView} user={user} onLogout={onLogout} activeView="tables" toggleNotifications={toggleNotifications} unreadCount={unreadCount} />
      <main className="flex-1 p-8 overflow-y-auto">
        <header className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold">Table Management</h1>
            <p className="text-gray-500 dark:text-gray-400">Select a table to start an order.</p>
          </div>
        </header>
        
        <div className="flex space-x-2 mb-6">
          {['all', 'available', 'occupied', 'reserved'].map(f => (
            <button key={f} onClick={() => setFilter(f)} className={`px-4 py-2 rounded-lg text-sm font-semibold capitalize transition-colors ${filter === f ? 'bg-green-500 text-white shadow-sm' : 'bg-white dark:bg-gray-800 text-gray-500 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'}`}>
              {f}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          {filteredTables.map(table => (
            <div 
              key={table.id} 
              onClick={() => onTableSelect(table)} 
              className={`p-6 rounded-2xl border-l-8 cursor-pointer transition-all duration-300 shadow-md hover:shadow-lg hover:-translate-y-1 ${getCardBackgroundClass(table.status, theme)} ${getStatusBorderColor(table.status, theme)}`}
            >
              <div className="flex justify-between items-start">
                <span className="text-3xl font-bold">{table.name}</span>
                <span className={`px-3 py-1 text-xs font-bold rounded-full capitalize ${getStatusBadgeColor(table.status, theme)}`}>
                  {table.status}
                </span>
              </div>
              <div className="mt-4 text-gray-500 dark:text-gray-400 flex items-center justify-between">
                <div className="flex items-center">
                    <User size={16} className="mr-2"/> 
                    <span>{table.capacity} Seats</span>
                </div>
                {table.status === 'occupied' && table.time && <div className="flex items-center"><Clock size={14} className="mr-1"/><span>{table.time}</span></div>}
              </div>

              {table.status === 'reserved' && table.reservationDetails && (
                <div className="mt-3 pt-3 border-t border-yellow-200 dark:border-yellow-900/50 text-xs space-y-1">
                    <p className="flex items-center font-semibold text-yellow-800 dark:text-yellow-300">
                        <UserCircle size={14} className="mr-2 flex-shrink-0" />
                        <span className="truncate">{table.reservationDetails.customerName}</span>
                    </p>
                    <p className="flex items-center text-gray-500 dark:text-gray-400">
                        <Clock size={14} className="mr-2 flex-shrink-0" />
                        <span>{table.reservationDetails.time}</span>
                    </p>
                </div>
              )}
            </div>
          ))}
        </div>
      </main>
    </div>
  );
};

export default TableView;