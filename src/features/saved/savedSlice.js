import { createSlice } from '@reduxjs/toolkit'

const initialState = []

const savedSlice = createSlice({
  name: 'saved',
  initialState,
  reducers: {
    addSaved: (state, action) => {
      const exists = state.some((item) => item.id === action.payload.id)
      if (!exists) {
        state.push(action.payload)
      }
    },
    removeSaved: (state, action) => {
      return state.filter((item) => item.id !== action.payload)
    },
  },
})

export const { addSaved, removeSaved } = savedSlice.actions
export default savedSlice.reducer

export const selectSavedItems = (state) => state.saved
export const selectIsSaved = (id) => (state) =>
  state.saved.some((item) => item.id === id)
