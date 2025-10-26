import React from 'react';
import { XCircle } from 'lucide-react';

const Modal = ({ children, title, onClose }) => (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50">
        <div className="bg-white dark:bg-gray-800 w-full max-w-md rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700 text-gray-900 dark:text-white">
            <header className="p-4 border-b border-gray-200 dark:border-gray-700 flex justify-between items-center">
                <h2 className="text-lg font-bold">{title}</h2>
                <button onClick={onClose} className="text-gray-500 dark:text-gray-400 hover:text-black dark:hover:text-white"><XCircle size={24} /></button>
            </header>
            <div className="p-6">
                {children}
            </div>
        </div>
    </div>
);

export default Modal;