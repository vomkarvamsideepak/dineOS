import React from 'react';
import { AlertTriangle } from 'lucide-react';

const ConfirmationModal = ({ title, message, onConfirm, onCancel, confirmText = "Confirm" }) => (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50">
        <div className="bg-white dark:bg-gray-800 w-full max-w-sm rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700">
            <div className="p-6 text-center">
                <div className="flex justify-center mb-4">
                    <div className="w-12 h-12 bg-red-500/20 rounded-full flex items-center justify-center">
                         <AlertTriangle className="text-red-400" size={28} />
                    </div>
                </div>
                <h2 className="text-xl font-bold text-gray-900 dark:text-white">{title}</h2>
                <p className="text-gray-600 dark:text-gray-400 mb-6">{message}</p>
                <div className="grid grid-cols-2 gap-4">
                    <button onClick={onCancel} className="p-3 bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 rounded-lg font-semibold text-gray-800 dark:text-white">
                        Cancel
                    </button>
                     <button onClick={onConfirm} className="p-3 bg-red-600 hover:bg-red-700 rounded-lg font-bold text-white">
                        {confirmText}
                    </button>
                </div>
            </div>
        </div>
    </div>
);

export default ConfirmationModal;