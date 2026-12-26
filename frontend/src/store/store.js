import { configureStore, createSlice } from '@reduxjs/toolkit';
const auth = createSlice({
  name: 'auth',
  initialState: { user: null, ready: false },
  reducers: {
    setUser: (s, a) => {
      s.user = a.payload;
      s.ready = true;
    },
    clearUser: (s) => {
      s.user = null;
      s.ready = true;
    },
  },
});
export const { setUser, clearUser } = auth.actions;
export const store = configureStore({ reducer: { auth: auth.reducer } });
