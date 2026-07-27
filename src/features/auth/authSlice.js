import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  username: null,
  token: null,
}

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    signIn: (state, action) => {
      const { username } = action.payload
      state.username = username
      // Mock bearer token. Swap this for a real auth token from your
      // login endpoint (e.g. https://dummyjson.com/auth/login) if needed.
      state.token = `mock-token-${username}-${Date.now()}`
    },
    signOut: (state) => {
      state.username = null
      state.token = null
    },
  },
})

export const { signIn, signOut } = authSlice.actions
export default authSlice.reducer

export const selectIsSignedIn = (state) => Boolean(state.auth.token)
export const selectUsername = (state) => state.auth.username
