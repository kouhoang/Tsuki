import {createSlice, createAsyncThunk, PayloadAction} from '@reduxjs/toolkit';
import {AuthState, User, LoginCredentials, RegisterData} from '../../types';
import {authService} from '../../services/auth';
import {ApiError} from '../../types';

const initialState: AuthState = {
  user: null,
  token: null,
  isAuthenticated: false,
  isLoading: false,
};

// Async thunks
export const loginAsync = createAsyncThunk(
  'auth/login',
  async (credentials: LoginCredentials, {rejectWithValue}) => {
    try {
      const {user, tokens} = await authService.login(credentials);
      return {user, token: tokens.accessToken};
    } catch (error) {
      return rejectWithValue(error as ApiError);
    }
  },
);

export const registerAsync = createAsyncThunk(
  'auth/register',
  async (data: RegisterData, {rejectWithValue}) => {
    try {
      const {user, tokens} = await authService.register(data);
      return {user, token: tokens.accessToken};
    } catch (error) {
      return rejectWithValue(error as ApiError);
    }
  },
);

export const logoutAsync = createAsyncThunk(
  'auth/logout',
  async (_, {rejectWithValue}) => {
    try {
      await authService.logout();
    } catch (error) {
      return rejectWithValue(error as ApiError);
    }
  },
);

export const loadUserAsync = createAsyncThunk(
  'auth/loadUser',
  async (_, {rejectWithValue}) => {
    try {
      const user = await authService.getCurrentUser();
      const token = await authService.getToken();
      return {user, token};
    } catch (error) {
      return rejectWithValue(error as ApiError);
    }
  },
);

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setUser: (state, action: PayloadAction<User>) => {
      state.user = action.payload;
      state.isAuthenticated = true;
    },
    clearAuth: state => {
      state.user = null;
      state.token = null;
      state.isAuthenticated = false;
    },
  },
  extraReducers: builder => {
    // Login
    builder
      .addCase(loginAsync.pending, state => {
        state.isLoading = true;
      })
      .addCase(loginAsync.fulfilled, (state, action) => {
        state.isLoading = false;
        state.user = action.payload.user;
        state.token = action.payload.token;
        state.isAuthenticated = true;
      })
      .addCase(loginAsync.rejected, state => {
        state.isLoading = false;
      });

    // Register
    builder
      .addCase(registerAsync.pending, state => {
        state.isLoading = true;
      })
      .addCase(registerAsync.fulfilled, (state, action) => {
        state.isLoading = false;
        state.user = action.payload.user;
        state.token = action.payload.token;
        state.isAuthenticated = true;
      })
      .addCase(registerAsync.rejected, state => {
        state.isLoading = false;
      });

    // Logout
    builder
      .addCase(logoutAsync.fulfilled, state => {
        state.user = null;
        state.token = null;
        state.isAuthenticated = false;
        state.isLoading = false;
      });

    // Load user
    builder
      .addCase(loadUserAsync.fulfilled, (state, action) => {
        state.user = action.payload.user;
        state.token = action.payload.token;
        state.isAuthenticated = !!action.payload.token;
      });
  },
});

export const {setUser, clearAuth} = authSlice.actions;
export default authSlice.reducer;

