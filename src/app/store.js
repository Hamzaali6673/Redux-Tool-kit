import { configureStore } from '@reduxjs/toolkit'
import authReducer from '../features/auth/authSlice'
import savedReducer from '../features/saved/savedSlice'
import { apiSlice } from '../features/api/apiSlice'

export const store = configureStore({
  reducer: {
    auth: authReducer,
    saved: savedReducer,
    [apiSlice.reducerPath]: apiSlice.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(apiSlice.middleware),
})
