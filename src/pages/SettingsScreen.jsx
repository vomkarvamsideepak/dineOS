import React from 'react';
import { ChevronLeft, Sun, Moon, Percent, Download, Trash2 } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';
import { useData } from '../contexts/DataContext';

const SettingsScreen = ({ setView }) => {
    const { theme, toggleTheme } = useTheme();
    const { taxRate, setTaxRate, exportSalesData, resetApplication } = useData();

    const handleTaxChange = (e) => {
        const newRate = parseFloat(e.target.value);
        if (!isNaN(newRate)) {
            setTaxRate(newRate);
        }
    };

    const handleReset = () => {
        if (window.confirm("ARE YOU SURE? This will delete all sales, menu, and table data permanently.")) {
            resetApplication();
        }
    };

    return (
        <div className="flex h-screen bg-gray-100 dark:bg-gray-900 text-gray-800 dark:text-white">
             <div className="w-24 bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-800 flex flex-col items-center py-6">
                <button onClick={() => setView('tables')} className="flex flex-col items-center justify-center w-20 h-20 rounded-lg text-gray-500 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-800">
                    <ChevronLeft size={24} />
                    <span className="text-xs mt-1">Back</span>
                </button>
            </div>
            <main className="flex-1 p-8 overflow-y-auto">
                <h1 className="text-3xl font-bold mb-8">Settings</h1>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl">
                    <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
                        <h2 className="text-xl font-bold mb-4">Appearance</h2>
                        <div className="flex items-center justify-between">
                            <span className="font-semibold">Theme</span>
                            <button onClick={toggleTheme} className="flex items-center space-x-2 p-2 rounded-lg bg-gray-200 dark:bg-gray-700">
                                <Sun size={20} className={`${theme === 'light' ? 'text-yellow-500' : 'text-gray-400'}`} />
                                <div className="w-10 h-6 bg-gray-300 dark:bg-gray-600 rounded-full p-1 flex items-center" >
                                    <div className={`w-4 h-4 bg-white rounded-full shadow-md transform transition-transform ${theme === 'dark' ? 'translate-x-4' : ''}`}></div>
                                </div>
                                <Moon size={20} className={`${theme === 'dark' ? 'text-blue-400' : 'text-gray-400'}`} />
                            </button>
                        </div>
                    </div>
                    <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
                        <h2 className="text-xl font-bold mb-4">Financial</h2>
                        <div className="flex items-center justify-between">
                            <label htmlFor="taxRate" className="font-semibold">Tax Rate</label>
                            <div className="relative">
                                <input 
                                    type="number" 
                                    id="taxRate"
                                    value={taxRate}
                                    onChange={handleTaxChange}
                                    className="w-24 p-2 pl-3 pr-7 bg-gray-200 dark:bg-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400 text-right"
                                />
                                <Percent size={16} className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-500 dark:text-gray-400" />
                            </div>
                        </div>
                    </div>
                    <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md md:col-span-2">
                        <h2 className="text-xl font-bold mb-4">Data Management</h2>
                        <div className="space-y-4">
                            <button onClick={exportSalesData} className="w-full p-3 bg-blue-600 hover:bg-blue-700 rounded-lg font-bold flex items-center justify-center text-white">
                                <Download size={18} className="mr-2" /> Export Sales Data (CSV)
                            </button>
                             <button onClick={handleReset} className="w-full p-3 bg-red-600 hover:bg-red-700 rounded-lg font-bold flex items-center justify-center text-white">
                                <Trash2 size={18} className="mr-2" /> Reset Application Data
                            </button>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default SettingsScreen;