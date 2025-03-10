import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

// Simulate an API call for login
export const loginUser = createAsyncThunk(
  'auth/loginUser',
   async (credentials, { rejectWithValue }) => {
    try {
      const response = await fetch('api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(credentials),
      });
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);
const chatSlice = createSlice({
  name: 'chat',
  initialState: {
    loading: false,
    error: null,
    message: '',
  },
  reducers: {
    logout: (state) => {
      state.user = null;
      state.error = null;
      state.forgotPasswordSuccess = null;
      state.message = '';
    },
  },
  extraReducers: (builder) => {
    builder
      // Login actions
      .addCase(loginUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload;
        state.message = action.payload.message;
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || 'Login failed';
      })
  },
});

export const { logout } = chatSlice.actions;
export default chatSlice.reducer;