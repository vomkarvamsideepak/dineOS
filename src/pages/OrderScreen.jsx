import React, { useState, useMemo } from 'react';
import { Search, Plus, Minus, Trash2, ChevronLeft } from 'lucide-react';
import { useData } from '../contexts/DataContext.js';
import { useTheme } from '../contexts/ThemeContext';

const OrderScreen = ({ table, order, setOrder, setView }) => {
    const { menu, sendOrderToKitchen, taxRate } = useData();
    const { theme } = useTheme();
    const [activeCategory, setActiveCategory] = useState('Main Course');
    const [searchTerm, setSearchTerm] = useState('');

    const addItemToOrder = (menuItem) => {
        setOrder(currentOrder => {
            const existingItem = currentOrder.find(item => item.id === menuItem.id);
            if (existingItem) {
                return currentOrder.map(item =>
                    item.id === menuItem.id ? { ...item, qty: item.qty + 1 } : item
                );
            }
            return [...currentOrder, { ...menuItem, qty: 1, note: '' }];
        });
    };

    const updateQuantity = (itemId, delta) => {
        setOrder(currentOrder =>
            currentOrder.map(item =>
                item.id === itemId ? { ...item, qty: Math.max(0, item.qty + delta) } : item
            ).filter(item => item.qty > 0)
        );
    };
    
    const removeItem = (itemId) => {
        setOrder(currentOrder => currentOrder.filter(item => item.id !== itemId));
    };

    const subtotal = order.reduce((sum, item) => sum + item.price * item.qty, 0);
    const tax = subtotal * (taxRate / 100);
    const total = subtotal + tax;

    const handleSendToKitchen = () => {
        sendOrderToKitchen(order, table);
        setView('tables'); 
    };

    const displayedMenu = useMemo(() => {
        const lowercasedSearchTerm = searchTerm.toLowerCase();
        if (!lowercasedSearchTerm) {
            return menu[activeCategory] || [];
        }
        return Object.values(menu).flat().filter(item => item.name.toLowerCase().includes(lowercasedSearchTerm));
    }, [searchTerm, activeCategory, menu]);

    return (
        <div className="flex h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white" style={theme === 'light' ? {backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'6\' height=\'6\' viewBox=\'0 0 6 6\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'%23d1d5db\' fill-opacity=\'0.4\' fill-rule=\'evenodd\'%3E%3Cpath d=\'M5 0h1L0 6V5zM6 5v1H5z\'/%3E%3C/g%3E%3C/svg%3E")'} : {}}>
            {/* Left Panel: Menu */}
            <div className="w-2/3 p-6 flex flex-col">
                <header className="flex items-center mb-6">
                   <button onClick={() => setView('tables')} className="p-3 rounded-lg bg-white/50 dark:bg-gray-800 hover:bg-white dark:hover:bg-gray-700 mr-4 shadow">
                        <ChevronLeft size={20} />
                    </button>
                    <div>
                        <h1 className="text-3xl font-bold">Menu</h1>
                        <p className="text-gray-500 dark:text-gray-400">Select items for <span className="text-green-600 dark:text-green-400 font-semibold">{table.name}</span></p>
                    </div>
                </header>
                <div className="relative mb-4">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                    <input 
                        type="text" 
                        placeholder="Search for food, drinks, etc..." 
                        className="w-full bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-700 rounded-lg pl-12 pr-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-500 shadow-sm"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
                <div className="flex space-x-2 mb-4 border-b border-gray-200 dark:border-gray-800 overflow-x-auto pb-2">
                    {Object.keys(menu).map(category => (
                        <button 
                            key={category} 
                            onClick={() => { setActiveCategory(category); setSearchTerm(''); }} 
                            className={`px-4 py-3 text-sm font-semibold transition-colors whitespace-nowrap ${activeCategory === category && !searchTerm ? 'text-green-600 dark:text-green-400 border-b-2 border-green-500 dark:border-green-400' : 'text-gray-500 dark:text-gray-400 hover:text-black dark:hover:text-white'}`}>
                            {category}
                        </button>
                    ))}
                </div>
                <div className="flex-grow overflow-y-auto pr-2">
                    {searchTerm && (<p className="text-sm text-gray-500 dark:text-gray-400 mb-4">Showing results for "{searchTerm}"</p>)}
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
                        {displayedMenu.map(item => (
                            <div key={item.id} onClick={() => addItemToOrder(item)} className="bg-white dark:bg-gray-800 p-4 rounded-lg text-center cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-700 transition-all transform hover:-translate-y-1 shadow hover:shadow-lg">
                                <img 
                                    src={item.imageUrl} 
                                    alt={item.name}
                                    className="w-full h-36 bg-gray-200 dark:bg-gray-700 rounded-md mb-3 object-cover" 
                                    onError={(e) => { e.target.onerror = null; e.target.src='https://placehold.co/150x150/2D3748/E2E8F0?text=No+Image' }}
                                />
                                <h3 className="font-semibold text-sm truncate">{item.name}</h3>
                                <p className="text-gray-500 dark:text-gray-400 text-xs">₹{item.price.toFixed(2)}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Right Panel: Order */}
            <div className="w-1/3 p-6 bg-white dark:bg-gray-800/50 backdrop-blur-sm border-l border-gray-200 dark:border-gray-800 flex flex-col shadow-2xl">
                <h2 className="text-2xl font-bold mb-4">Order for {table.name}</h2>
                <div className="flex-grow overflow-y-auto -mr-6 pr-6">
                    {order.length === 0 ? (
                        <div className="flex items-center justify-center h-full text-gray-500">
                            <p>No items added yet.</p>
                        </div>
                    ) : (
                        order.map(item => (
                            <div key={item.id} className="flex items-center mb-4 bg-gray-100 dark:bg-gray-800 p-3 rounded-lg">
                                <div className="flex-grow">
                                    <p className="font-semibold">{item.name}</p>
                                    <p className="text-sm text-gray-600 dark:text-gray-400">₹{item.price.toFixed(2)}</p>
                                </div>
                                <div className="flex items-center space-x-3">
                                    <button onClick={() => updateQuantity(item.id, -1)} className="p-1 rounded-full bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600"><Minus size={14}/></button>
                                    <span className="font-bold w-6 text-center">{item.qty}</span>
                                    <button onClick={() => updateQuantity(item.id, 1)} className="p-1 rounded-full bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600"><Plus size={14}/></button>
                                </div>
                                <div className="w-24 text-right font-semibold ml-4">₹{(item.price * item.qty).toFixed(2)}</div>
                                <button onClick={() => removeItem(item.id)} className="ml-4 text-red-500 hover:text-red-400"><Trash2 size={18}/></button>
                            </div>
                        ))
                    )}
                </div>
                <div className="border-t border-gray-200 dark:border-gray-800 pt-4">
                    <div className="flex justify-between text-gray-600 dark:text-gray-400 mb-2"><span>Subtotal</span><span>₹{subtotal.toFixed(2)}</span></div>
                    <div className="flex justify-between text-gray-600 dark:text-gray-400 mb-4"><span>Tax ({taxRate}%)</span><span>₹{tax.toFixed(2)}</span></div>
                    <div className="flex justify-between font-bold text-2xl mb-6"><span>Total</span><span>₹{total.toFixed(2)}</span></div>
                    <div className="grid grid-cols-2 gap-4">
                        <button onClick={handleSendToKitchen} disabled={order.length === 0} className="w-full p-4 bg-gray-200 dark:bg-gray-700 rounded-lg font-bold transition-colors disabled:bg-gray-300 dark:disabled:bg-gray-800 disabled:text-gray-500 disabled:cursor-not-allowed hover:bg-gray-300 dark:hover:bg-gray-600">
                            Send to Kitchen
                        </button>
                        <button onClick={() => setView('payment')} disabled={order.length === 0} className="w-full p-4 bg-green-500 rounded-lg font-bold transition-colors disabled:bg-green-500/30 disabled:cursor-not-allowed hover:bg-green-600 text-white">
                            Generate Bill
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default OrderScreen;