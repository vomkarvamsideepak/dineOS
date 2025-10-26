import React, { useState, useMemo, useRef, useEffect } from 'react';
import { User, Utensils, BarChart2, ChevronLeft, HardHat, Plus, Search, ChevronDown, Upload, Calendar } from 'lucide-react';
import { useData } from '../contexts/DataContext.js';
import Modal from '../components/Modal.jsx';
import ReservationDetailsModal from '../components/ReservationDetailsModal.jsx';

// --- Reusable Components ---
const AdminSidebarButton = ({ icon, text, onClick, active = false }) => (
    <button onClick={onClick} className={`flex flex-col items-center justify-center w-20 h-20 rounded-lg transition-colors duration-200 ${active ? 'bg-green-500 text-white' : 'text-gray-500 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-800 hover:text-black dark:hover:text-white'}`}>
        {icon}<span className="text-xs mt-1">{text}</span>
    </button>
);

// --- ReportsView Component ---
const ReportsView = () => {
    const { salesHistory } = useData();
    const [expandedOrderId, setExpandedOrderId] = useState(null);
    const [filter, setFilter] = useState('today');
    const [selectedDate, setSelectedDate] = useState('');

    const filteredSales = useMemo(() => {
        if (!salesHistory) return [];
        if (selectedDate) {
            return salesHistory.filter(order => order.date.startsWith(selectedDate));
        }
        const now = new Date();
        const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
        const weekStart = new Date(today);
        weekStart.setDate(today.getDate() - today.getDay());
        const monthStart = new Date(today.getFullYear(), today.getMonth(), 1);

        if (filter === 'today') return salesHistory.filter(order => new Date(order.date) >= today);
        if (filter === 'week') return salesHistory.filter(order => new Date(order.date) >= weekStart);
        if (filter === 'month') return salesHistory.filter(order => new Date(order.date) >= monthStart);
        
        return salesHistory;
    }, [salesHistory, filter, selectedDate]);

    const calculateStats = (salesData) => {
        const totalRevenue = salesData.reduce((sum, order) => sum + order.total, 0);
        const totalOrders = salesData.length;
        const getBestSeller = () => { if (salesData.length === 0) return 'N/A'; const itemCounts = salesData.flatMap(order => order.items).reduce((acc, item) => { acc[item.name] = (acc[item.name] || 0) + item.qty; return acc; }, {}); if (Object.keys(itemCounts).length === 0) return 'N/A'; return Object.keys(itemCounts).reduce((a, b) => itemCounts[a] > itemCounts[b] ? a : b); };
        const bestSeller = getBestSeller();
        return { totalRevenue, totalOrders, bestSeller };
    };
    
    const stats = calculateStats(filteredSales);
    const handleToggleRow = (orderId) => { setExpandedOrderId(currentId => (currentId === orderId ? null : orderId)); };
    const formatTime = (timestamp) => { if (!timestamp) return 'N/A'; return new Date(timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }); };
    
    const handleDateChange = (e) => {
        setSelectedDate(e.target.value);
        if (e.target.value) { setFilter(''); } else { setFilter('today'); }
    };
    
    const StatCard = ({ title, value, isCurrency = false }) => (
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
            <h3 className="text-gray-500 dark:text-gray-400">{title}</h3>
            <p className="text-3xl font-bold">{isCurrency ? `₹${value.toFixed(2)}` : value}</p>
        </div>
    );
    
    return (
        <div className="space-y-8">
            <div className="flex flex-wrap justify-between items-center gap-4">
                <h2 className="text-2xl font-bold">Reports</h2>
                <div className="flex items-center space-x-2">
                    <button onClick={() => { setFilter('today'); setSelectedDate(''); }} className={`px-4 py-2 rounded-lg text-sm font-semibold ${filter === 'today' ? 'bg-green-500 text-white' : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600'}`}>Today</button>
                    <button onClick={() => { setFilter('week'); setSelectedDate(''); }} className={`px-4 py-2 rounded-lg text-sm font-semibold ${filter === 'week' ? 'bg-green-500 text-white' : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600'}`}>This Week</button>
                    <button onClick={() => { setFilter('month'); setSelectedDate(''); }} className={`px-4 py-2 rounded-lg text-sm font-semibold ${filter === 'month' ? 'bg-green-500 text-white' : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600'}`}>This Month</button>
                    <div className="relative">
                        <input type="date" value={selectedDate} onChange={handleDateChange} className={`bg-gray-200 dark:bg-gray-700 border-2 ${selectedDate ? 'border-green-500' : 'border-gray-300 dark:border-gray-600'} rounded-lg pl-3 pr-8 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-green-500`} />
                        <Calendar size={16} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <StatCard title="Total Revenue" value={stats.totalRevenue} isCurrency />
                <StatCard title="Total Orders" value={stats.totalOrders} />
                <StatCard title="Best Seller" value={stats.bestSeller} />
            </div>
            
            <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
                <h2 className="text-xl font-bold mb-4">Filtered Order History</h2>
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead><tr className="border-b border-gray-200 dark:border-gray-700 text-gray-500 dark:text-gray-400 text-sm"><th className="py-2 px-3">Date</th><th className="py-2 px-3">Table</th><th className="py-2 px-3">Time In</th><th className="py-2 px-3">Time Out</th><th className="py-2 px-3">Payment</th><th className="py-2 px-3">Items</th><th className="py-2 px-3 text-right">Total</th><th className="py-2 px-3 w-12"></th></tr></thead>
                        <tbody>
                            {filteredSales.length > 0 ? filteredSales.map(order => (
                                <React.Fragment key={order.id}>
                                    <tr className="border-b border-gray-200 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-700/50 cursor-pointer" onClick={() => handleToggleRow(order.id)}>
                                        <td className="py-3 px-3">{new Date(order.date).toLocaleDateString()}</td><td className="py-3 px-3">{order.table}</td><td className="py-3 px-3">{formatTime(order.timeIn)}</td><td className="py-3 px-3">{formatTime(order.timeOut)}</td><td className="py-3 px-3"><span className={`px-2 py-1 text-xs font-semibold rounded-full ${order.paymentMethod === 'Cash' ? 'bg-green-100 text-green-800' : order.paymentMethod === 'Card' ? 'bg-blue-100 text-blue-800' : 'bg-yellow-100 text-yellow-800'}`}>{order.paymentMethod}</span></td><td className="py-3 px-3">{order.items.length}</td><td className="py-3 px-3 text-right font-semibold">₹{order.total.toFixed(2)}</td><td className="py-3 px-3 text-center"><ChevronDown size={20} className={`transition-transform ${expandedOrderId === order.id ? 'rotate-180' : ''}`} /></td>
                                    </tr>
                                    {expandedOrderId === order.id && ( <tr className="bg-gray-100/50 dark:bg-gray-900/50"><td colSpan="8" className="p-4"><h4 className="font-bold mb-2 text-gray-700 dark:text-gray-300">Order Details:</h4><ul className="list-disc list-inside text-gray-600 dark:text-gray-400 space-y-1">{order.items.map((item, index) => ( <li key={index}><span className="font-semibold text-gray-800 dark:text-gray-200">{item.qty}x {item.name}</span><span className="float-right">₹{(item.qty * item.price).toFixed(2)}</span></li>))}</ul></td></tr>)}
                                </React.Fragment>
                            )) : (<tr><td colSpan="8" className="text-center py-8 text-gray-500">No completed orders for this period.</td></tr>)}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

// --- MenuView Component ---
const MenuView = ({ showToast }) => { 
    const { menu, addMenuItem, updateMenuItem, deleteMenuItem } = useData(); 
    const [isModalOpen, setModalOpen] = useState(false); 
    const [editingItem, setEditingItem] = useState(null); 
    const [searchTerm, setSearchTerm] = useState(''); 
    const [itemFormData, setItemFormData] = useState({ name: '', price: '', category: 'Appetizers', imageUrl: '' }); 
    const filteredMenu = Object.entries(menu).reduce((acc, [category, items]) => { const filtered = items.filter(item => item.name.toLowerCase().includes(searchTerm.toLowerCase())); if (filtered.length > 0) acc.push([category, filtered]); return acc; }, []); 
    const handleFormChange = (e) => setItemFormData(prev => ({ ...prev, [e.target.name]: e.target.value })); 
    const handleImageChange = (e) => { const file = e.target.files[0]; if (file) { const reader = new FileReader(); reader.onloadend = () => { setItemFormData(prev => ({ ...prev, imageUrl: reader.result })); }; reader.readAsDataURL(file); }}; 
    const handleSave = () => { const price = parseFloat(itemFormData.price); if (itemFormData.name && !isNaN(price) && itemFormData.category) { const payload = { name: itemFormData.name, price, imageUrl: itemFormData.imageUrl }; if (editingItem) { updateMenuItem(editingItem.id, payload, itemFormData.category); showToast('Menu item updated!', 'success'); } else { addMenuItem(payload, itemFormData.category); showToast('Menu item added!', 'success'); } closeModal(); } else { showToast('Please fill all fields correctly.', 'error'); }}; 
    const handleDelete = (itemToDelete) => { 
        if (window.confirm(`Are you sure you want to delete "${itemToDelete.name}"? This cannot be undone.`)) {
            deleteMenuItem(itemToDelete.id, itemToDelete.category);
            showToast('Menu item deleted!', 'success');
        }
    }; 
    const openAddModal = () => { setItemFormData({ name: '', price: '', category: 'Appetizers', imageUrl: '' }); setEditingItem(null); setModalOpen(true); }; 
    const openEditModal = (item, category) => { setEditingItem({ ...item, category }); setItemFormData({ name: item.name, price: item.price, category, imageUrl: item.imageUrl || '' }); setModalOpen(true); }; 
    const closeModal = () => { setModalOpen(false); setEditingItem(null); }; 
    return ( <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">{isModalOpen && ( <Modal title={editingItem ? "Edit Menu Item" : "Add New Menu Item"} onClose={closeModal}><div className="space-y-4"><input type="text" placeholder="Item Name" name="name" value={itemFormData.name} onChange={handleFormChange} className="w-full p-3 bg-gray-100 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400" /><input type="number" placeholder="Price" name="price" value={itemFormData.price} onChange={handleFormChange} className="w-full p-3 bg-gray-100 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400" /><div className="flex items-center space-x-4">{itemFormData.imageUrl && <img src={itemFormData.imageUrl} alt="Preview" className="w-20 h-20 rounded-md object-cover" />}<label className="flex-1 cursor-pointer bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 font-bold py-2 px-4 rounded-lg flex items-center justify-center"><Upload size={18} className="mr-2" />{itemFormData.imageUrl ? 'Change Image' : 'Upload Image'}<input type="file" accept="image/*" onChange={handleImageChange} className="hidden" /></label></div><select name="category" value={itemFormData.category} onChange={handleFormChange} className="w-full p-3 bg-gray-100 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400">{Object.keys(menu).map(cat => <option key={cat} value={cat}>{cat}</option>)}</select><button onClick={handleSave} className="w-full p-3 bg-green-500 hover:bg-green-600 rounded-lg font-bold text-white">Save Changes</button></div></Modal>)}<div className="flex justify-between items-center mb-4"><div className="relative"><Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={20} /><input type="text" placeholder="Search menu..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="bg-gray-100 dark:bg-gray-700 border-gray-300 dark:border-gray-600 rounded-lg pl-10 pr-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"/></div><button onClick={openAddModal} className="px-4 py-2 bg-green-500 rounded-lg text-sm font-bold hover:bg-green-600 text-white flex items-center"><Plus size={16} className="mr-1"/> Add Item</button></div><div className="overflow-x-auto"><table className="w-full text-left"><thead><tr className="border-b border-gray-200 dark:border-gray-700 text-gray-500 dark:text-gray-400 text-sm"><th className="py-2 px-2">Name</th><th className="py-2 px-2">Category</th><th className="py-2 px-2">Price</th><th className="py-2 px-2">Actions</th></tr></thead><tbody>{filteredMenu.length > 0 ? filteredMenu.flatMap(([category, items]) => items.map(item => (<tr key={item.id} className="border-b border-gray-200 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-700/50"><td className="py-3 px-2 flex items-center"><img src={item.imageUrl} alt={item.name} className="w-10 h-10 rounded-md object-cover mr-4"/>{item.name}</td><td className="py-3 px-2">{category}</td><td className="py-3 px-2">₹{item.price.toFixed(2)}</td><td className="py-3 px-2"><button onClick={() => openEditModal(item, category)} className="text-blue-500 dark:text-blue-400 hover:underline text-sm mr-4">Edit</button><button onClick={() => handleDelete({ ...item, category })} className="text-red-500 dark:text-red-400 hover:underline text-sm">Delete</button></td></tr>))) : (<tr><td colSpan="4" className="text-center py-8 text-gray-500">No menu items found.</td></tr>)}</tbody></table></div></div> );
};

// --- TablesAdminView Component ---
const TablesAdminView = ({ showToast }) => { 
    const { tables, addTable, updateTable, deleteTable } = useData(); 
    const [isModalOpen, setModalOpen] = useState(false); 
    const [editingTable, setEditingTable] = useState(null); 
    const [searchTerm, setSearchTerm] = useState(''); 
    const [tableFormData, setTableFormData] = useState({ name: '', capacity: '' }); 
    const filteredTables = (tables || []).filter(table => table.name.toLowerCase().includes(searchTerm.toLowerCase())); 
    const [openDropdownId, setOpenDropdownId] = useState(null);
    const dropdownRefs = useRef({});
    const [reservationModalTable, setReservationModalTable] = useState(null);

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (openDropdownId && dropdownRefs.current[openDropdownId] && !dropdownRefs.current[openDropdownId].contains(event.target)) {
                setOpenDropdownId(null);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, [openDropdownId]);

    const handleFormChange = (e) => setTableFormData(prev => ({ ...prev, [e.target.name]: e.target.value })); 
    const handleSave = () => { 
        const capacity = parseInt(tableFormData.capacity); 
        if (tableFormData.name && !isNaN(capacity)) { 
            if (editingTable) { 
                updateTable(editingTable.id, { name: tableFormData.name, capacity: capacity }); 
                showToast('Table updated!', 'success'); 
            } else { 
                addTable({ name: tableFormData.name, capacity: capacity }); 
                showToast('Table added!', 'success'); 
            } 
            closeModal(); 
        } else { 
            showToast('Please fill all fields correctly.', 'error'); 
        }
    }; 
    const handleDelete = (tableToDelete) => { 
        if (window.confirm(`Are you sure you want to delete "${tableToDelete.name}"?`)) {
            deleteTable(tableToDelete.id);
            showToast('Table deleted!', 'success');
        }
    }; 
    const handleStatusChange = (table, newStatus) => {
        if (newStatus === 'reserved') {
            setReservationModalTable(table);
        } else {
            const updatedData = { status: newStatus, reservationDetails: null };
            if (newStatus === 'available') {
                updatedData.currentOrder = [];
                updatedData.orderStartTime = null;
                updatedData.time = null;
            }
            updateTable(table.id, updatedData);
            showToast(`Table ${table.name} status updated to ${newStatus}.`, 'success');
        }
        setOpenDropdownId(null);
    };
    const handleConfirmReservation = (details) => {
        if (reservationModalTable) {
            updateTable(reservationModalTable.id, {
                status: 'reserved',
                reservationDetails: details,
                time: details.time
            });
            showToast(`Table ${reservationModalTable.name} has been reserved for ${details.customerName}.`, 'success');
            setReservationModalTable(null);
        }
    };
    const openAddModal = () => { setModalOpen(true); setEditingTable(null); setTableFormData({ name: '', capacity: '' }); }; 
    const openEditModal = (table) => { setModalOpen(true); setEditingTable(table); setTableFormData({ name: table.name, capacity: table.capacity }); }; 
    const closeModal = () => { setModalOpen(false); setEditingTable(null); }; 
    const getStatusStyles = (status) => {
        switch (status) {
            case 'available': return 'bg-green-100 text-green-800 dark:bg-green-500/20 dark:text-green-300';
            case 'occupied': return 'bg-red-100 text-red-800 dark:bg-red-500/20 dark:text-red-300';
            case 'reserved': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-500/20 dark:text-yellow-300';
            default: return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300';
        }
    };

    return ( 
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
            {isModalOpen && ( <Modal title={editingTable ? "Edit Table" : "Add New Table"} onClose={closeModal}><div className="space-y-4"><input type="text" placeholder="Table Name" name="name" value={tableFormData.name} onChange={handleFormChange} className="w-full p-3 bg-gray-100 dark:bg-gray-700 rounded-lg" /><input type="number" placeholder="Capacity" name="capacity" value={tableFormData.capacity} onChange={handleFormChange} className="w-full p-3 bg-gray-100 dark:bg-gray-700 rounded-lg" /><button onClick={handleSave} className="w-full p-3 bg-green-500 hover:bg-green-600 rounded-lg font-bold text-white">Save</button></div></Modal>)}
            {reservationModalTable && (<ReservationDetailsModal onClose={() => setReservationModalTable(null)} onConfirm={handleConfirmReservation} />)}
            <div className="flex justify-between items-center mb-4">
                <div className="relative"><Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} /><input type="text" placeholder="Search tables..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="bg-gray-100 dark:bg-gray-700 rounded-lg pl-10 pr-4 py-2"/></div>
                <button onClick={openAddModal} className="px-4 py-2 bg-green-500 rounded-lg text-sm font-bold text-white hover:bg-green-600 flex items-center"><Plus size={16} className="mr-1"/> Add Table</button>
            </div>
            <div className="overflow-x-auto">
                <table className="w-full text-left">
                    <thead><tr className="border-b border-gray-200 dark:border-gray-700 text-gray-500 dark:text-gray-400 text-sm"><th className="py-2 px-2">Table</th><th className="py-2 px-2">Capacity</th><th className="py-2 px-2">Change Status</th><th className="py-2 px-2">Customer</th><th className="py-2 px-2">Phone No.</th><th className="py-2 px-2">Arrival Time</th><th className="py-2 px-2">Actions</th></tr></thead>
                    <tbody>
                        {filteredTables.map(table => (
                            <tr key={table.id} className="border-b border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700/50">
                                <td className="py-3 px-2 font-semibold">{table.name}</td>
                                <td className="py-3 px-2">{table.capacity} seats</td>
                                <td className="py-3 px-2 relative" ref={(el) => (dropdownRefs.current[table.id] = el)}>
                                    <button onClick={() => setOpenDropdownId(openDropdownId === table.id ? null : table.id)} className={`flex items-center justify-between px-3 py-1.5 rounded-lg text-sm font-semibold capitalize w-32 ${getStatusStyles(table.status)} focus:outline-none focus:ring-2 focus:ring-green-500`}>
                                        {table.status}
                                        <ChevronDown size={16} className={`ml-2 transition-transform ${openDropdownId === table.id ? 'rotate-180' : ''}`} />
                                    </button>
                                    {openDropdownId === table.id && (
                                        <div className="absolute z-10 mt-1 w-32 bg-white dark:bg-gray-700 rounded-lg shadow-lg border border-gray-200 dark:border-gray-600 overflow-hidden">
                                            {['available', 'occupied', 'reserved'].map(statusOption => (
                                                <button key={statusOption} onClick={() => handleStatusChange(table, statusOption)} className={`block w-full text-left px-3 py-2 text-sm capitalize hover:bg-gray-100 dark:hover:bg-gray-600 ${table.status === statusOption ? 'font-bold text-green-600 dark:text-green-400' : 'text-gray-800 dark:text-gray-200'}`}>
                                                    {statusOption}
                                                </button>
                                            ))}
                                        </div>
                                    )}
                                </td>
                                <td className="py-3 px-2 text-sm">{table.reservationDetails?.customerName || 'N/A'}</td>
                                <td className="py-3 px-2 text-sm">{table.reservationDetails?.phone || 'N/A'}</td>
                                <td className="py-3 px-2 text-sm">{table.reservationDetails?.time || 'N/A'}</td>
                                <td className="py-3 px-2">
                                    <button onClick={() => openEditModal(table)} className="text-blue-500 hover:underline text-sm mr-4">Edit</button>
                                    <button onClick={() => handleDelete(table)} className="text-red-500 hover:underline text-sm">Delete</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div> 
    );
};

// --- UsersView Component ---
const UsersView = ({ showToast }) => { 
    const { users, addUser, updateUser, deleteUser } = useData(); 
    const [isModalOpen, setModalOpen] = useState(false); 
    const [editingUser, setEditingUser] = useState(null); 
    const [searchTerm, setSearchTerm] = useState(''); 
    const [userFormData, setUserFormData] = useState({ name: '', email: '', role: 'waitstaff' }); 
    const filteredUsers = (users || []).filter(user => user.name.toLowerCase().includes(searchTerm.toLowerCase()) || user.email.toLowerCase().includes(searchTerm.toLowerCase())); 
    const handleFormChange = (e) => setUserFormData(prev => ({ ...prev, [e.target.name]: e.target.value })); 
    const handleSave = () => { if (userFormData.name && userFormData.email && userFormData.role) { if (editingUser) { updateUser(editingUser.id, userFormData); showToast('User updated!', 'success'); } else { addUser(userFormData); showToast('User added!', 'success'); } closeModal(); } else { showToast('Please fill all fields.', 'error'); }}; 
    const handleDelete = (userToDelete) => { 
        if (window.confirm(`Are you sure you want to delete the user "${userToDelete.name}"?`)) {
            deleteUser(userToDelete.id);
            showToast('User deleted!', 'success');
        }
    }; 
    const openAddModal = () => { setUserFormData({ name: '', email: '', role: 'waitstaff' }); setEditingUser(null); setModalOpen(true); }; 
    const openEditModal = (user) => { setEditingUser(user); setUserFormData({ name: user.name, email: user.email, role: user.role }); setModalOpen(true); }; 
    const closeModal = () => { setModalOpen(false); setEditingUser(null); }; 
    return ( <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">{isModalOpen && (<Modal title={editingUser ? "Edit User" : "Add New User"} onClose={closeModal}><div className="space-y-4"><input type="text" placeholder="Full Name" name="name" value={userFormData.name} onChange={handleFormChange} className="w-full p-3 bg-gray-100 dark:bg-gray-700 rounded-lg" /><input type="email" placeholder="Email Address" name="email" value={userFormData.email} onChange={handleFormChange} className="w-full p-3 bg-gray-100 dark:bg-gray-700 rounded-lg" /><select name="role" value={userFormData.role} onChange={handleFormChange} className="w-full p-3 bg-gray-100 dark:bg-gray-700 rounded-lg"><option value="waitstaff">Waitstaff</option><option value="manager">Manager</option></select><button onClick={handleSave} className="w-full p-3 bg-green-500 hover:bg-green-600 rounded-lg font-bold text-white">Save User</button></div></Modal>)}<div className="flex justify-between items-center mb-4"><div className="relative"><Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} /><input type="text" placeholder="Search users..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="bg-gray-100 dark:bg-gray-700 rounded-lg pl-10 pr-4 py-2"/></div><button onClick={openAddModal} className="px-4 py-2 bg-green-500 rounded-lg text-sm font-bold text-white hover:bg-green-600 flex items-center"><Plus size={16} className="mr-1"/> Add User</button></div><div className="overflow-x-auto"><table className="w-full text-left"><thead><tr className="border-b border-gray-200 dark:border-gray-700 text-gray-500 dark:text-gray-400 text-sm"><th className="py-2 px-2">Name</th><th className="py-2 px-2">Email</th><th className="py-2 px-2">Role</th><th className="py-2 px-2">Actions</th></tr></thead><tbody>{filteredUsers.map(user => (<tr key={user.id} className="border-b border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700/50"><td className="py-3 px-2 font-semibold">{user.name}</td><td className="py-3 px-2">{user.email}</td><td className="py-3 px-2 capitalize">{user.role}</td><td className="py-3 px-2"><button onClick={() => openEditModal(user)} className="text-blue-500 hover:underline text-sm mr-4">Edit</button><button onClick={() => handleDelete(user)} className="text-red-500 hover:underline text-sm">Delete</button></td></tr>))}</tbody></table></div></div> );
};

// --- Main Admin Panel Component ---
const AdminPanel = ({ setView, showToast }) => {
    const [activeTab, setActiveTab] = useState('tables');
    const renderContent = () => {
        switch(activeTab) {
            case 'reports': return <ReportsView />;
            case 'menu': return <MenuView showToast={showToast} />;
            case 'tables': return <TablesAdminView showToast={showToast} />;
            case 'users': return <UsersView showToast={showToast} />;
            default: return null;
        }
    };
    return (
        <div className="flex h-screen bg-gray-50 dark:bg-gray-900/50">
             <div className="w-24 bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-800 flex flex-col items-center py-6 space-y-6">
                <div className="text-2xl font-bold text-green-500 dark:text-green-400">AP</div>
                <nav className="flex flex-col items-center space-y-4 flex-grow">
                    <AdminSidebarButton icon={<BarChart2 size={24} />} text="Reports" onClick={() => setActiveTab('reports')} active={activeTab === 'reports'} />
                    <AdminSidebarButton icon={<Utensils size={24} />} text="Menu" onClick={() => setActiveTab('menu')} active={activeTab === 'menu'} />
                    <AdminSidebarButton icon={<HardHat size={24} />} text="Tables" onClick={() => setActiveTab('tables')} active={activeTab === 'tables'} />
                    <AdminSidebarButton icon={<User size={24} />} text="Users" onClick={() => setActiveTab('users')} active={activeTab === 'users'} />
                </nav>
                 <AdminSidebarButton icon={<ChevronLeft size={24} />} text="Back" onClick={() => setView('tables')} />
            </div>
            <main className="flex-1 p-8 overflow-y-auto">
                <h1 className="text-3xl font-bold mb-6 capitalize">{activeTab} Management</h1>
                {renderContent()}
            </main>
        </div>
    );
};

export default AdminPanel;