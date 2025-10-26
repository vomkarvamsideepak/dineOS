export const initialMockTables = [
  { id: 1, name: 'T1', status: 'available', capacity: 4, time: null, currentOrder: [], orderStartTime: null },
  { id: 2, name: 'T2', status: 'available', capacity: 2, time: null, currentOrder: [], orderStartTime: null },
  { id: 3, name: 'T3', status: 'available', capacity: 6, time: null, currentOrder: [], orderStartTime: null },
  { id: 4, name: 'T4', status: 'available', capacity: 4, time: null, currentOrder: [], orderStartTime: null },
  { id: 5, name: 'T5', status: 'available', capacity: 2, time: null, currentOrder: [], orderStartTime: null },
  { id: 6, name: 'T6', status: 'available', capacity: 8, time: null, currentOrder: [], orderStartTime: null },
];

export const initialMockMenu = {
  'Appetizers': [
    { id: 101, name: 'Bruschetta', price: 8.50, imageUrl: 'https://placehold.co/150x150/2D3748/E2E8F0?text=Bruschetta' },
    { id: 102, name: 'Calamari', price: 12.00, imageUrl: 'https://placehold.co/150x150/2D3748/E2E8F0?text=Calamari' },
  ],
  'Main Course': [
    { id: 201, name: 'Margherita Pizza', price: 15.00, imageUrl: 'https://placehold.co/150x150/2D3748/E2E8F0?text=Pizza' },
    { id: 202, name: 'Spaghetti Carbonara', price: 18.00, imageUrl: 'https://placehold.co/150x150/2D3748/E2E8F0?text=Spaghetti' },
    { id: 203, name: 'Grilled Salmon', price: 24.00, imageUrl: 'https://placehold.co/150x150/2D3748/E2E8F0?text=Salmon' },
  ],
  'Desserts': [
    { id: 301, name: 'Tiramisu', price: 9.00, imageUrl: 'https://placehold.co/150x150/2D3748/E2E8F0?text=Tiramisu' },
  ],
  'Drinks': [
      { id: 401, name: 'Coca-Cola', price: 3.00, imageUrl: 'https://placehold.co/150x150/2D3748/E2E8F0?text=Coke' },
  ]
};

export const initialMockUsers = [
    { id: 1, name: 'Alex', role: 'waitstaff', email: 'alex@example.com' },
    { id: 2, name: 'Maria', role: 'manager', email: 'maria@example.com' },
];