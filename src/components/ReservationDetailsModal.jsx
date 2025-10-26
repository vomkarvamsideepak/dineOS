import React, { useState } from 'react';
import Modal from './Modal';
import { User, Phone, Clock } from 'lucide-react';

const ReservationDetailsModal = ({ onClose, onConfirm }) => {
    const [customerName, setCustomerName] = useState('');
    const [phone, setPhone] = useState('');
    const [time, setTime] = useState('');

    const isFormValid = customerName && phone && time;

    const handleConfirm = () => {
        if (isFormValid) {
            onConfirm({ customerName, phone, time });
        }
    };

    return (
        <Modal title="Reservation Details" onClose={onClose}>
            <div className="space-y-4 text-gray-800 dark:text-white">
                <p className="text-sm text-gray-600 dark:text-gray-400">
                    Please enter the customer's information for this reservation.
                </p>
                
                {/* Customer Name Input */}
                <div>
                    <label className="block text-sm font-medium text-gray-600 dark:text-gray-300 mb-1">Customer Name</label>
                    <div className="relative">
                        <User size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                        <input
                            type="text"
                            value={customerName}
                            onChange={(e) => setCustomerName(e.target.value)}
                            placeholder="e.g., John Doe"
                            className="w-full p-3 pl-10 bg-gray-100 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                        />
                    </div>
                </div>

                {/* Phone Number Input */}
                <div>
                    <label className="block text-sm font-medium text-gray-600 dark:text-gray-300 mb-1">Phone Number</label>
                    <div className="relative">
                        <Phone size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                        <input
                            type="tel"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            placeholder="e.g., 9876543210"
                            className="w-full p-3 pl-10 bg-gray-100 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                        />
                    </div>
                </div>

                {/* Arrival Time Input */}
                <div>
                    <label className="block text-sm font-medium text-gray-600 dark:text-gray-300 mb-1">Arrival Time</label>
                    <div className="relative">
                        <Clock size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                        <input
                            type="text"
                            value={time}
                            onChange={(e) => setTime(e.target.value)}
                            placeholder="e.g., 7:30 PM"
                            className="w-full p-3 pl-10 bg-gray-100 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                        />
                    </div>
                </div>

                <button
                    onClick={handleConfirm}
                    disabled={!isFormValid}
                    className="w-full p-3 bg-green-500 hover:bg-green-600 rounded-lg font-bold text-white disabled:bg-gray-400 dark:disabled:bg-gray-600 disabled:cursor-not-allowed"
                >
                    Confirm Reservation
                </button>
            </div>
        </Modal>
    );
};

export default ReservationDetailsModal;