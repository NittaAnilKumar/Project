import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import api from '../api/axios'

export const fetchHotelRooms = createAsyncThunk('rooms/fetchByHotel', async (hotelId, { rejectWithValue }) => {
  try {
    const res = await api.get(`/rooms/hotel/${hotelId}`)
    return res.data
  } catch (err) {
    return rejectWithValue(err.response?.data || { message: err.message })
  }
})

export const createRoom = createAsyncThunk('rooms/create', async (data, { rejectWithValue }) => {
  try {
    const res = await api.post('/rooms', data)
    return res.data
  } catch (err) {
    return rejectWithValue(err.response?.data || { message: err.message })
  }
})

const roomSlice = createSlice({
  name: 'rooms',
  initialState: { list: [], loading: false, error: null },
  reducers: { clearRooms: (s) => { s.list = [] } },
  extraReducers: (builder) => {
    builder
      .addCase(fetchHotelRooms.pending, (s) => { s.loading = true })
      .addCase(fetchHotelRooms.fulfilled, (s, a) => { s.loading = false; s.list = a.payload.data || [] })
      .addCase(fetchHotelRooms.rejected, (s, a) => { s.loading = false; s.error = a.payload })
      .addCase(createRoom.pending, (s) => { s.loading = true; s.error = null })
      .addCase(createRoom.fulfilled, (s, a) => { s.loading = false; s.list.push(a.payload.data) })
      .addCase(createRoom.rejected, (s, a) => { s.loading = false; s.error = a.payload })
  },
})

export const { clearRooms } = roomSlice.actions
export default roomSlice.reducer