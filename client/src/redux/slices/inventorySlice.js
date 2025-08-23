import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import API from '../../api';

// Async Thunks
export const fetchInventoryItems = createAsyncThunk('inventory/fetchAll', async (_, { rejectWithValue }) => {
  try {
    const response = await API.get('/inventory');
    return response.data;
  } catch (error) {
    return rejectWithValue(error.response.data);
  }
});

export const fetchInventoryItemById = createAsyncThunk('inventory/fetchById', async (id, { rejectWithValue }) => {
  try {
    const response = await API.get(`/inventory/${id}`);
    return response.data;
  } catch (error) {
    return rejectWithValue(error.response.data);
  }
});

export const addInventoryItem = createAsyncThunk('inventory/add', async (itemData, { rejectWithValue }) => {
  try {
    const response = await API.post('/inventory', itemData);
    return response.data;
  } catch (error) {
    return rejectWithValue(error.response.data);
  }
});

export const updateInventoryItem = createAsyncThunk('inventory/update', async ({ id, data }, { rejectWithValue }) => {
  try {
    const response = await API.put(`/inventory/${id}`, data);
    return response.data;
  } catch (error) {
    return rejectWithValue(error.response.data);
  }
});

export const deleteInventoryItem = createAsyncThunk('inventory/delete', async (id, { rejectWithValue }) => {
  try {
    await API.delete(`/inventory/${id}`);
    return id;
  } catch (error) {_
    return rejectWithValue(error.response.data);
  }
});


const initialState = {
  items: [],
  selectedItem: null,
  isLoading: false,
  error: null,
};

const inventorySlice = createSlice({
  name: 'inventory',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    const thunks = [fetchInventoryItems, fetchInventoryItemById, addInventoryItem, updateInventoryItem, deleteInventoryItem];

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
      .addCase(fetchInventoryItems.fulfilled, (state, action) => {
        state.isLoading = false;
        state.items = action.payload;
      })
      .addCase(fetchInventoryItemById.fulfilled, (state, action) => {
        state.isLoading = false;
        state.selectedItem = action.payload;
      })
      .addCase(addInventoryItem.fulfilled, (state, action) => {
        state.isLoading = false;
        state.items.push(action.payload);
      })
      .addCase(updateInventoryItem.fulfilled, (state, action) => {
        state.isLoading = false;
        const index = state.items.findIndex(i => i._id === action.payload._id);
        if (index !== -1) {
          state.items[index] = action.payload;
        }
      })
      .addCase(deleteInventoryItem.fulfilled, (state, action) => {
        state.isLoading = false;
        state.items = state.items.filter(i => i._id !== action.payload);
      });
  },
});

export default inventorySlice.reducer;
