import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import API from '../../api';

// Async Thunks
export const fetchPurchaseOrders = createAsyncThunk('purchaseOrders/fetchAll', async (_, { rejectWithValue }) => {
  try {
    const response = await API.get('/purchase-orders');
    return response.data;
  } catch (error) {
    return rejectWithValue(error.response.data);
  }
});

export const fetchPurchaseOrderById = createAsyncThunk('purchaseOrders/fetchById', async (id, { rejectWithValue }) => {
  try {
    const response = await API.get(`/purchase-orders/${id}`);
    return response.data;
  } catch (error) {
    return rejectWithValue(error.response.data);
  }
});

export const addPurchaseOrder = createAsyncThunk('purchaseOrders/add', async (poData, { rejectWithValue }) => {
  try {
    const response = await API.post('/purchase-orders', poData);
    return response.data;
  } catch (error) {
    return rejectWithValue(error.response.data);
  }
});

export const updatePurchaseOrder = createAsyncThunk('purchaseOrders/update', async ({ id, data }, { rejectWithValue }) => {
  try {
    const response = await API.put(`/purchase-orders/${id}`, data);
    return response.data;
  } catch (error) {
    return rejectWithValue(error.response.data);
  }
});

export const deletePurchaseOrder = createAsyncThunk('purchaseOrders/delete', async (id, { rejectWithValue }) => {
  try {
    await API.delete(`/purchase-orders/${id}`);
    return id;
  } catch (error) {
    return rejectWithValue(error.response.data);
  }
});


const initialState = {
  purchaseOrders: [],
  selectedPO: null,
  isLoading: false,
  error: null,
};

const purchaseOrderSlice = createSlice({
  name: 'purchaseOrders',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    const thunks = [fetchPurchaseOrders, fetchPurchaseOrderById, addPurchaseOrder, updatePurchaseOrder, deletePurchaseOrder];

    thunks.forEach(thunk => {
      builder.addCase(thunk.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      });
      builder.addCase(thunk.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      });
    });

    // Specific fulfilled cases
    builder
      .addCase(fetchPurchaseOrders.fulfilled, (state, action) => {
        state.isLoading = false;
        state.purchaseOrders = action.payload;
      })
      .addCase(fetchPurchaseOrderById.fulfilled, (state, action) => {
        state.isLoading = false;
        state.selectedPO = action.payload;
      })
      .addCase(addPurchaseOrder.fulfilled, (state, action) => {
        state.isLoading = false;
        state.purchaseOrders.push(action.payload);
      })
      .addCase(updatePurchaseOrder.fulfilled, (state, action) => {
        state.isLoading = false;
        const index = state.purchaseOrders.findIndex(po => po._id === action.payload._id);
        if (index !== -1) {
          state.purchaseOrders[index] = action.payload;
        }
      })
      .addCase(deletePurchaseOrder.fulfilled, (state, action) => {
        state.isLoading = false;
        state.purchaseOrders = state.purchaseOrders.filter(po => po._id !== action.payload);
      });
  },
});

export default purchaseOrderSlice.reducer;
