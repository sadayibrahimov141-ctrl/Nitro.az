import { configureStore } from '@reduxjs/toolkit'
import appReducer from './slices/appSlice'
import CarReducer from './slices/CarSlice'

export const store = configureStore({
  
  reducer: {
    app : appReducer,
    car: CarReducer
  },
  
})
