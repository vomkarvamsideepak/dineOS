import React, { createContext, useState, useContext, useEffect } from 'react';
import { initialMockMenu, initialMockTables, initialMockUsers } from '../data/mockData.js';

const DataContext = createContext();

export const useData = () => useContext(DataContext);
const API_URL = 'http://localhost:3001/api';

const notificationSound = new Audio('/sounds/notification.wav');

const playNotificationSound = () => {
  notificationSound.currentTime = 0;
  notificationSound.play().catch(error => {
    console.log("Audio playback failed. User must interact with the page first.", error);
  });
};

export const DataProvider = ({ children }) => {
  const [menu, setMenu] = useState(() => JSON.parse(localStorage.getItem('pos-menu')) || initialMockMenu);
  const [tables, setTables] = useState(() => JSON.parse(localStorage.getItem('pos-tables')) || initialMockTables);
  const [kitchenOrders, setKitchenOrders] = useState(() => JSON.parse(localStorage.getItem('pos-kitchen-orders')) || []);
  const [users, setUsers] = useState(() => JSON.parse(localStorage.getItem('pos-users')) || initialMockUsers);
  const [salesHistory, setSalesHistory] = useState(() => JSON.parse(localStorage.getItem('pos-sales-history')) || []);
  const [notifications, setNotifications] = useState(() => JSON.parse(localStorage.getItem('pos-notifications')) || []);
  const [taxRate, setTaxRate] = useState(() => parseFloat(localStorage.getItem('pos-taxRate')) || 5);

  useEffect(() => { localStorage.setItem('pos-menu', JSON.stringify(menu)); }, [menu]);
  useEffect(() => { localStorage.setItem('pos-tables', JSON.stringify(tables)); }, [tables]);
  useEffect(() => { localStorage.setItem('pos-kitchen-orders', JSON.stringify(kitchenOrders)); }, [kitchenOrders]);
  useEffect(() => { localStorage.setItem('pos-users', JSON.stringify(users)); }, [users]);
  useEffect(() => { localStorage.setItem('pos-sales-history', JSON.stringify(salesHistory)); }, [salesHistory]);
  useEffect(() => { localStorage.setItem('pos-notifications', JSON.stringify(notifications)); }, [notifications]);
  useEffect(() => { localStorage.setItem('pos-taxRate', taxRate); }, [taxRate]);

  useEffect(() => {
    const interval = setInterval(() => {
      setTables(currentTables => 
        currentTables.map(table => {
          if (table.status === 'occupied' && table.orderStartTime) {
            const minutesPassed = Math.floor((Date.now() - table.orderStartTime) / 60000);
            return { ...table, time: `${minutesPassed}m` };
          }
          return table;
        })
      );
    }, 60000);
    return () => clearInterval(interval);
  }, []);
  
  const addNotification = (title, message) => {
    const newNotification = { id: Date.now(), title, message, read: false };
    setNotifications(prev => [newNotification, ...prev]);
    playNotificationSound();
  };
  const markNotificationAsRead = (id) => setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  const clearNotifications = () => setNotifications([]);

  const exportSalesData = () => {
      if (salesHistory.length === 0) { alert("No sales data to export."); return; }
      const headers = ['Order ID', 'Date', 'Table', 'Total', 'Payment Method', 'Items'];
      const rows = salesHistory.map(order => [
          order.id, new Date(order.date).toLocaleString(), order.table, order.total.toFixed(2), order.paymentMethod,
          `"${order.items.map(item => `${item.qty}x ${item.name}`).join(', ')}"`
      ].join(','));
      const csvContent = "data:text/csv;charset=utf-8," + [headers.join(','), ...rows].join('\n');
      const encodedUri = encodeURI(csvContent);
      const link = document.createElement("a");
      link.setAttribute("href", encodedUri);
      link.setAttribute("download", "sales_history.csv");
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
  };
  const resetApplication = () => {
      if (window.confirm("ARE YOU SURE? This will delete all data permanently.")) {
        localStorage.clear();
        window.location.reload();
      }
  };

  const addMenuItem = (item, category) => { setMenu(prev => ({ ...prev, [category]: [...(prev[category] || []), { ...item, id: Date.now(), imageUrl: item.imageUrl || `https://placehold.co/150x150/2D3748/E2E8F0?text=${item.name.replace(' ', '+')}` }] })); };
  const updateMenuItem = (itemId, updatedItem, category) => { setMenu(prev => ({ ...prev, [category]: prev[category].map(item => item.id === itemId ? { ...item, ...updatedItem } : item)})); };
  const deleteMenuItem = (itemId, category) => { setMenu(prev => ({ ...prev, [category]: prev[category].filter(item => item.id !== itemId) })); };
  const addTable = (table) => { setTables(prev => [...prev, { ...table, id: Date.now(), status: 'available', currentOrder: [], orderStartTime: null, reservationDetails: null }]); };
  const updateTable = (tableId, updatedTable) => { setTables(prev => prev.map(t => t.id === tableId ? { ...t, ...updatedTable } : t)); };
  const deleteTable = (tableId) => { setTables(prev => prev.filter(t => t.id !== tableId)); };
  const addUser = (user) => { setUsers(prev => [...prev, { ...user, id: Date.now() }]); };
  const updateUser = (userId, updatedUser) => { setUsers(prev => prev.map(u => u.id === userId ? { ...u, ...updatedUser } : u)); };
  const deleteUser = (userId) => { setUsers(prev => prev.filter(u => u.id !== userId)); };
  const findTableByName = (name) => tables.find(t => t.name === name);

  const requestPasswordReset = (email) => {
    const userExists = users.find(user => user.email.toLowerCase() === email.toLowerCase());
    if (userExists) console.log(`Password reset for ${userExists.name} requested. Email simulation.`);
    else console.log(`Password reset for ${email} requested, no user found (debug only).`);
  };

  // --- THIS IS THE FIXED FUNCTION ---
  const sendOrderToKitchen = (orderItems, table) => {
    if (!orderItems || orderItems.length === 0) return;
    
    addNotification('New Order Sent', `A new order for ${table.name} has been sent to the kitchen.`);
    
    setKitchenOrders(prevOrders => {
      const existingOrderIndex = prevOrders.findIndex(o => o.table === table.name && o.status !== 'archived');
      if (existingOrderIndex > -1) {
        return prevOrders.map((order, index) => index !== existingOrderIndex ? order : { ...order, items: orderItems, status: 'new', time: Date.now() });
      }
      return [{ id: Date.now(), table: table.name, items: orderItems.map(item => ({ ...item, served: false })), time: Date.now(), status: 'new' }, ...prevOrders];
    });

    // ** FIX: This is the crucial logic that updates the table's status to 'occupied' **
    setTables(prevTables =>
      prevTables.map(t => 
        t.id === table.id 
          ? { ...t, status: 'occupied', time: '0m', currentOrder: orderItems, orderStartTime: t.orderStartTime || Date.now() } 
          : t
      )
    );
  };

  const updateOrderStatus = (orderId, newStatus) => {
    setKitchenOrders(prevOrders =>
      prevOrders.map(order => {
        if (order.id === orderId) {
          if (newStatus === 'ready') addNotification('Order Ready', `Order for ${order.table} is ready for pickup.`);
          return { ...order, status: newStatus };
        }
        return order;
      })
    );
  };
  
  const clearTable = (tableId, paymentMethod = 'N/A', orderItems) => {
    const tableToClear = tables.find(t => t.id === tableId);
    if (!tableToClear) return;
    const finalOrderItems = orderItems && orderItems.length > 0 ? orderItems : tableToClear.currentOrder;
    if (finalOrderItems && finalOrderItems.length > 0) {
        const subtotal = finalOrderItems.reduce((sum, item) => sum + item.price * item.qty, 0);
        const tax = subtotal * (taxRate / 100);
        const total = subtotal + tax;
        const completedOrder = { id: Date.now(), table: tableToClear.name, items: finalOrderItems, total, date: new Date().toISOString(), timeIn: tableToClear.orderStartTime, timeOut: Date.now(), paymentMethod };
        setSalesHistory(prev => [completedOrder, ...prev]);
    }
    setKitchenOrders(prevOrders => prevOrders.filter(order => order.table !== tableToClear.name));
    setTables(prevTables =>
      prevTables.map(t => 
        t.id === tableId 
          ? { ...t, status: 'available', time: null, currentOrder: [], orderStartTime: null, reservationDetails: null } 
          : t
      )
    );
  };

  const value = {
    menu, addMenuItem, updateMenuItem, deleteMenuItem,
    tables, addTable, updateTable, deleteTable,
    users, addUser, updateUser, deleteUser, requestPasswordReset,
    kitchenOrders, sendOrderToKitchen, updateOrderStatus, clearTable,
    findTableByName,
    salesHistory, exportSalesData,
    notifications, addNotification, markNotificationAsRead, clearNotifications,
    taxRate, setTaxRate,
    resetApplication,
  };

  return <DataContext.Provider value={value}>{children}</DataContext.Provider>;
};