import React, { useState } from 'react';
import { useData } from '../contexts/DataContext';

const PaymentScreen = ({ order, table, setView, onPaymentSuccess }) => {
    const { taxRate } = useData();
    const [paymentMethod, setPaymentMethod] = useState('Cash');

    const subtotal = order.reduce((sum, item) => sum + item.price * item.qty, 0);
    const tax = subtotal * (taxRate / 100);
    const total = subtotal + tax;

    const handleProcessPayment = () => {
        onPaymentSuccess(table.id, paymentMethod);
    };

    const getButtonClass = (method) => {
        const baseClasses = "p-4 rounded-lg transition-colors font-semibold";
        if (method === paymentMethod) {
            switch (method) {
                case 'Cash': return `${baseClasses} bg-blue-500 text-white`;
                case 'Card': return `${baseClasses} bg-purple-500 text-white`;
                case 'UPI': return `${baseClasses} bg-yellow-500 text-gray-900`;
                default: return baseClasses;
            }
        } else {
             switch (method) {
                case 'Cash': return `${baseClasses} bg-gray-200 dark:bg-blue-500/20 text-gray-700 dark:text-blue-300 border border-gray-300 dark:border-blue-500 hover:bg-gray-300 dark:hover:bg-blue-500/30`;
                case 'Card': return `${baseClasses} bg-gray-200 dark:bg-purple-500/20 text-gray-700 dark:text-purple-300 border border-gray-300 dark:border-purple-500 hover:bg-gray-300 dark:hover:bg-purple-500/30`;
                case 'UPI': return `${baseClasses} bg-gray-200 dark:bg-yellow-500/20 text-yellow-800 dark:text-yellow-300 border border-gray-300 dark:border-yellow-500 hover:bg-gray-300 dark:hover:bg-yellow-500/30`;
                default: return baseClasses;
            }
        }
    };

    return (
        <div className="flex items-center justify-center h-screen bg-gray-100/50 dark:bg-gray-900/80 backdrop-blur-sm">
            <div className="w-full max-w-md bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700">
                <div className="text-center mb-6">
                    <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Payment for {table.name}</h1>
                    <p className="text-gray-500 dark:text-gray-400">Finalize the transaction.</p>
                </div>

                <div className="bg-gray-100 dark:bg-gray-900 p-4 rounded-lg mb-6">
                    <div className="flex justify-between text-gray-600 dark:text-gray-400"><span>Subtotal</span><span>₹{subtotal.toFixed(2)}</span></div>
                    <div className="flex justify-between text-gray-600 dark:text-gray-400"><span>Tax ({taxRate}%)</span><span>₹{tax.toFixed(2)}</span></div>
                    <hr className="border-gray-300 dark:border-gray-700 my-2"/>
                    <div className="flex justify-between font-bold text-xl text-gray-900 dark:text-white"><span>Total</span><span>₹{total.toFixed(2)}</span></div>
                </div>

                <div className="mb-6">
                    <h3 className="font-semibold mb-2 text-gray-900 dark:text-white">Payment Method</h3>
                    <div className="grid grid-cols-3 gap-2">
                        <button onClick={() => setPaymentMethod('Cash')} className={getButtonClass('Cash')}>Cash</button>
                        <button onClick={() => setPaymentMethod('Card')} className={getButtonClass('Card')}>Card</button>
                        <button onClick={() => setPaymentMethod('UPI')} className={getButtonClass('UPI')}>UPI</button>
                    </div>
                </div>
                
                <button onClick={handleProcessPayment} className="w-full p-4 bg-green-500 hover:bg-green-600 rounded-lg font-bold text-lg text-white">
                    Process Payment
                </button>
                <button onClick={() => setView('order')} className="w-full mt-2 text-center text-gray-500 dark:text-gray-400 text-sm hover:text-black dark:hover:text-white">Back to Order</button>
            </div>
        </div>
    );
};

export default PaymentScreen;