import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import api from '../api/axios'

export const fetchLocations = createAsyncThunk('locations/fetchAll', async (_, { rejectWithValue }) => {
  try {
    const res = await api.get('/locations')
    return res.data
  } catch (err) {
    return rejectWithValue(err.response?.data || { message: err.message })
  }
})

export const createLocation = createAsyncThunk('locations/create', async (data, { rejectWithValue }) => {
  try {
    const res = await api.post('/locations', data)
    return res.data
  } catch (err) {
    return rejectWithValue(err.response?.data || { message: err.message })
  }
})

const locationSlice = createSlice({
  name: 'locations',
  initialState: { list: [], loading: false, error: null },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchLocations.pending, (s) => { s.loading = true })
      .addCase(fetchLocations.fulfilled, (s, a) => { s.loading = false; s.list = a.payload.data || [] })
      .addCase(fetchLocations.rejected, (s, a) => { s.loading = false; s.error = a.payload })
      .addCase(createLocation.fulfilled, (s, a) => { s.list.push(a.payload.data) })
  },
})

export default locationSlice.reducer