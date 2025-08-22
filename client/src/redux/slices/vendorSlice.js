import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import API from '../../api';

// Async Thunks
export const fetchVendors = createAsyncThunk('vendors/fetchAll', async (_, { rejectWithValue }) => {
  try {
    const response = await API.get('/vendors');
    return response.data;
  } catch (error) {
    return rejectWithValue(error.response.data);
  }
});

export const fetchVendorById = createAsyncThunk('vendors/fetchById', async (id, { rejectWithValue }) => {
  try {
    const response = await API.get(`/vendors/${id}`);
    return response.data;
  } catch (error) {
    return rejectWithValue(error.response.data);
  }
});

export const addVendor = createAsyncThunk('vendors/add', async (vendorData, { rejectWithValue }) => {
  try {
    const response = await API.post('/vendors', vendorData);
    return response.data;
  } catch (error) {
    return rejectWithValue(error.response.data);
  }
});

export const updateVendor = createAsyncThunk('vendors/update', async ({ id, data }, { rejectWithValue }) => {
  try {
    const response = await API.put(`/vendors/${id}`, data);
    return response.data;
  } catch (error) {
    return rejectWithValue(error.response.data);
  }
});

export const deleteVendor = createAsyncThunk('vendors/delete', async (id, { rejectWithValue }) => {
  try {
    await API.delete(`/vendors/${id}`);
    return id;
  } catch (error) {
    return rejectWithValue(error.response.data);
  }
});


const initialState = {
  vendors: [],
  selectedVendor: null,
  isLoading: false,
  error: null,
};

const vendorSlice = createSlice({
  name: 'vendors',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    // Boilerplate for all thunks
    const thunks = [fetchVendors, fetchVendorById, addVendor, updateVendor, deleteVendor];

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
      .addCase(fetchVendors.fulfilled, (state, action) => {
        state.isLoading = false;
        state.vendors = action.payload;
      })
      .addCase(fetchVendorById.fulfilled, (state, action) => {
        state.isLoading = false;
        state.selectedVendor = action.payload;
      })
      .addCase(addVendor.fulfilled, (state, action) => {
        state.isLoading = false;
        state.vendors.push(action.payload);
      })
      .addCase(updateVendor.fulfilled, (state, action) => {
        state.isLoading = false;
        const index = state.vendors.findIndex(v => v._id === action.payload._id);
        if (index !== -1) {
          state.vendors[index] = action.payload;
        }
      })
      .addCase(deleteVendor.fulfilled, (state, action) => {
        state.isLoading = false;
        state.vendors = state.vendors.filter(v => v._id !== action.payload);
      });
  },
});

export default vendorSlice.reducer;
