import React, { useState, useEffect } from 'react';
import { ChevronLeft, Clock } from 'lucide-react';
import { useData } from '../contexts/DataContext';

const KitchenDisplayScreen = ({ setView, onNavigate }) => {
    const { kitchenOrders, updateOrderStatus, toggleItemServed } = useData();

    const OrderTimer = ({ startTime }) => {
        const [currentTime, setCurrentTime] = useState(Date.now());
        useEffect(() => {
            const timerId = setInterval(() => setCurrentTime(Date.now()), 1000);
            return () => clearInterval(timerId);
        }, []);
        if (!startTime || typeof startTime !== 'number') return <p className="text-sm">Starting...</p>;
        const secondsElapsed = Math.floor((currentTime - startTime) / 1000);
        const minutes = Math.floor(secondsElapsed / 60);
        const seconds = secondsElapsed % 60;
        let colorClass = 'text-green-600 dark:text-green-400';
        if (minutes >= 10) colorClass = 'text-red-500 animate-pulse';
        else if (minutes >= 5) colorClass = 'text-yellow-600 dark:text-yellow-400';
        return <p className={`text-sm font-bold flex items-center ${colorClass}`}><Clock size={14} className="mr-1" />{minutes}m {seconds.toString().padStart(2, '0')}s</p>;
    };

    const getStatusColor = (status) => {
        switch(status) {
            case 'new': return 'border-red-400';
            case 'preparing': return 'border-blue-400';
            case 'ready': return 'border-green-400';
            default: return 'border-gray-700';
        }
    };

   const getStatusHeaderColor = (status) => {
    switch(status) {
        case 'new': return 'bg-red-100 text-red-800 dark:bg-red-900/50 dark:text-red-300';
        case 'preparing': return 'bg-blue-100 text-blue-800 dark:bg-blue-900/50 dark:text-blue-300';
        case 'ready': return 'bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300';
        default: return 'bg-gray-200 dark:bg-gray-700';
    }
};
    
    return (
        <div className="bg-gray-200 dark:bg-black min-h-screen p-6">
            <header className="flex justify-between items-center mb-6">
                <h1 className="text-4xl font-bold text-gray-900 dark:text-white">Kitchen Display</h1>
                <button onClick={() => setView('tables')} className="px-4 py-2 bg-white dark:bg-gray-800 text-gray-800 dark:text-white rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 shadow-md">Back to Tables</button>
            </header>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {kitchenOrders.filter(o => o.status !== 'archived').map(order => (
                    <div key={order.id} className={`bg-white dark:bg-gray-900 rounded-lg shadow-lg border-t-4 flex flex-col ${getStatusColor(order.status)}`}>
                        <div className={`p-4 flex justify-between items-center ${getStatusHeaderColor(order.status)}`}>
                            <div>
                                <h2 className="text-xl font-bold">{order.table}</h2>
                                <OrderTimer startTime={order.time} />
                            </div>
                            <span className="font-bold capitalize">{order.status}</span>
                        </div>
                        <div className="p-4 flex-grow">
                            {order.items.map((item, index) => (
                                <div 
                                    key={`${order.id}-${index}`}
                                    className={`p-2 rounded-md transition-colors ${order.status === 'ready' ? 'cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-700/50' : ''} ${item.served ? 'bg-green-100 dark:bg-green-900/40' : ''}`}
                                    onClick={() => { if (order.status === 'ready') { toggleItemServed(order.id, index); }}}
                                >
                                    <div className={`flex items-baseline ${item.served ? 'text-gray-400 dark:text-gray-500 line-through' : 'text-gray-800 dark:text-white'}`}>
                                        <span className="font-bold text-lg mr-2">{item.qty}x</span>
                                        <span>{item.name}</span>
                                    </div>
                                    {item.note && <p className={`text-sm pl-6 ${item.served ? 'text-yellow-700 dark:text-yellow-700 line-through' : 'text-yellow-600 dark:text-yellow-400'}`}>- {item.note}</p>}
                                </div>
                            ))}
                        </div>
                        <div className="p-4 bg-gray-50 dark:bg-gray-800/50 rounded-b-lg grid grid-cols-2 gap-2 mt-auto border-t border-gray-200 dark:border-gray-800">
                            {order.status !== 'ready' ? (
                                <>
                                    <button onClick={() => updateOrderStatus(order.id, 'preparing')} className="p-3 bg-blue-500 hover:bg-blue-600 rounded-lg text-sm font-bold text-white disabled:bg-gray-400 dark:disabled:bg-gray-600 disabled:cursor-not-allowed" disabled={order.status === 'preparing' || order.status === 'ready'}>Preparing</button>
                                    <button onClick={() => updateOrderStatus(order.id, 'ready')} className="p-3 bg-green-500 hover:bg-green-600 rounded-lg text-sm font-bold text-white disabled:bg-gray-400 dark:disabled:bg-gray-600 disabled:cursor-not-allowed" disabled={order.status === 'ready'}>Ready</button>
                                </>
                            ) : (
                                <>
                                    <button onClick={() => onNavigate(order, 'order')} className="p-3 bg-yellow-500 hover:bg-yellow-600 rounded-lg text-sm font-bold text-white">Order More</button>
                                    <button onClick={() => onNavigate(order, 'payment')} className="p-3 bg-green-500 hover:bg-green-600 rounded-lg text-sm font-bold text-white">Generate Bill</button>
                                </>
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default KitchenDisplayScreen;