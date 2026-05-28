import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import axios from 'axios'

const initialState = {
  cars: [],
  selectedCar: {},
  favorites: [], // 1. Favori maşınların yığılacağı yer
  loading: false
}

const BASE_URL = "https://myfakeapi.com/api"

export const getAllCars = createAsyncThunk(
  "car/getAllCars",
  async () => {
    const response = await axios.get(`${BASE_URL}/cars`)
    return response.data.cars
  }
)

const carSlice = createSlice({
  name: "car",
  initialState,
  reducers: {
    setSelectedCar : (state, action)=>{
      state.selectedCar = action.payload
    },
    // 2. Klikləyəndə: Əgər favoridirsə silir, deyilsə əlavə edir
    toggleFavorite: (state, action) => {
      const carId = action.payload;
      const exists = state.favorites.some(car => car.id === carId);

      if (exists) {
        // Artıq varsa, siyahıdan təmizlə
        state.favorites = state.favorites.filter(car => car.id !== carId);
      } else {
        // Yoxdursa, ana siyahıdan o maşını tap və favorilərə at
        const carToAdd = state.cars.find(car => car.id === carId);
        if (carToAdd) {
          state.favorites.push(carToAdd);
        }
      }
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(getAllCars.pending, (state) => {
        state.loading = true
      })
      .addCase(getAllCars.fulfilled, (state, action) => {
        state.loading = false
        state.cars = action.payload
      })
      .addCase(getAllCars.rejected, (state) => {
        state.loading = false
      })
  }
})

// toggleFavorite funksiyasını çöldə istifadə etmək üçün export edirik
export const { setSelectedCar, toggleFavorite } = carSlice.actions
export default carSlice.reducer