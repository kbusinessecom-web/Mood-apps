// store.ts: Redux Toolkit store
import { configureStore, createSlice, PayloadAction } from '@reduxjs/toolkit';

interface AuthState { token: string | null; userId: string | null; role: string | null }
const authSlice = createSlice({
  name: 'auth',
  initialState: { token: null, userId: null, role: null } as AuthState,
  reducers: {
    setAuth: (s, a: PayloadAction<AuthState>) => ({ ...s, ...a.payload }),
    clearAuth: () => ({ token: null, userId: null, role: null }),
  },
});

export const { setAuth, clearAuth } = authSlice.actions;

export const store = configureStore({ reducer: { auth: authSlice.reducer } });
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
