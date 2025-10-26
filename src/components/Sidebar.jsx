import React from 'react';
import { ChefHat, User, Utensils, BarChart2, LogOut, Settings, Bell } from 'lucide-react';

const SidebarButton = ({ icon, text, onClick, active = false, badge = 0 }) => (
    <button onClick={onClick} className={`relative flex flex-col items-center justify-center w-20 h-20 rounded-lg transition-colors duration-200 ${active ? 'bg-green-500 text-white' : 'text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-800 hover:text-black dark:hover:text-white'}`}>
        {icon}
        <span className="text-xs mt-1">{text}</span>
        {badge > 0 && (
            <span className="absolute top-2 right-2 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-xs font-bold text-white">
                {badge}
            </span>
        )}
    </button>
);

const Sidebar = ({ setView, user, onLogout, activeView, toggleNotifications, unreadCount }) => (
    <div className="w-24 bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-800 flex flex-col items-center py-6 space-y-6">
        <div className="text-2xl font-bold text-green-500 dark:text-green-400">RP</div>
        <nav className="flex flex-col items-center space-y-4 flex-grow">
            <SidebarButton icon={<Utensils size={24} />} text="Tables" onClick={() => setView('tables')} active={activeView === 'tables'} />
            <SidebarButton icon={<ChefHat size={24} />} text="Kitchen" onClick={() => setView('kitchen')} active={activeView === 'kitchen'} />
            <SidebarButton icon={<BarChart2 size={24} />} text="Admin" onClick={() => setView('admin')} active={activeView === 'admin'} />
        </nav>
        <div className="flex flex-col items-center space-y-4">
            <SidebarButton icon={<Bell size={24} />} text="Alerts" onClick={toggleNotifications} badge={unreadCount} />
            <SidebarButton icon={<Settings size={24} />} text="Settings" onClick={() => setView('settings')} active={activeView === 'settings'} />
            <SidebarButton icon={<LogOut size={24} />} text="Logout" onClick={onLogout} />
            <div className="flex items-center flex-col pt-4">
                <div className="w-10 h-10 rounded-full bg-green-500 dark:bg-green-400 flex items-center justify-center font-bold text-gray-900">
                    {user.name.charAt(0)}
                </div>
                 <span className="text-xs text-gray-500 dark:text-gray-400 mt-2">{user.name}</span>
            </div>
        </div>
    </div>
);

export default Sidebar;