import { configureStore } from '@reduxjs/toolkit';
import authReducer from './slices/authSlice';
import dashboardReducer from './slices/dashboardSlice';
import vendorReducer from './slices/vendorSlice';
import purchaseOrderReducer from './slices/purchaseOrderSlice';
import inventoryReducer from './slices/inventorySlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    dashboard: dashboardReducer,
    vendors: vendorReducer,
    purchaseOrders: purchaseOrderReducer,
    inventory: inventoryReducer,
  },
});
