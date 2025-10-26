import React from 'react';
import { X, Bell, CheckCircle } from 'lucide-react';

const NotificationPanel = ({ notifications, onClose, onMarkAsRead, onClearAll }) => {
    return (
        <div className="fixed inset-0 bg-black/30 z-40" onClick={onClose}>
            <div
                className="fixed top-0 right-0 h-full w-80 bg-white dark:bg-gray-800 shadow-lg z-50 transform transition-transform text-gray-800 dark:text-white"
                onClick={(e) => e.stopPropagation()}
            >
                <header className="p-4 border-b border-gray-200 dark:border-gray-700 flex justify-between items-center">
                    <h2 className="text-lg font-bold flex items-center">
                        <Bell size={20} className="mr-2" /> Notifications
                    </h2>
                    <button onClick={onClose} className="text-gray-500 dark:text-gray-400 hover:text-black dark:hover:text-white">
                        <X size={24} />
                    </button>
                </header>

                <div className="overflow-y-auto h-[calc(100%-120px)]">
                    {notifications.length === 0 ? (
                        <p className="text-gray-500 text-center p-8">No new notifications.</p>
                    ) : (
                        notifications.map((notif) => (
                            <div key={notif.id} className={`p-4 border-b border-gray-200 dark:border-gray-700 ${!notif.read ? 'bg-green-500/10' : ''}`}>
                                <p className="font-semibold">{notif.title}</p>
                                <p className="text-sm text-gray-600 dark:text-gray-400">{notif.message}</p>
                                {!notif.read && (
                                     <button onClick={() => onMarkAsRead(notif.id)} className="text-xs text-blue-500 dark:text-blue-400 hover:underline mt-2 flex items-center">
                                         <CheckCircle size={12} className="mr-1"/> Mark as Read
                                     </button>
                                )}
                            </div>
                        ))
                    )}
                </div>

                <footer className="absolute bottom-0 w-full p-4 border-t border-gray-200 dark:border-gray-700">
                    <button
                        onClick={onClearAll}
                        disabled={notifications.length === 0}
                        className="w-full p-2 bg-red-600 hover:bg-red-700 rounded-lg text-sm font-semibold text-white disabled:bg-gray-400 dark:disabled:bg-gray-600 disabled:cursor-not-allowed"
                    >
                        Clear All
                    </button>
                </footer>
            </div>
        </div>
    );
};

export default NotificationPanel;