import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface Booking {
  id: string;
  customerName: string;
  phone: string;
  service: string;
  date: string;
  time: string;
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
}

interface BookingsState {
  items: Booking[];
}

const initialState: BookingsState = {
  items: [
    { id: '1', customerName: 'Sarah Johnson', phone: '555-0101', service: 'Classic Facial', date: '2026-02-15', time: '10:00 AM', status: 'confirmed' },
    { id: '2', customerName: 'Emily Davis', phone: '555-0102', service: 'Hair Color & Highlights', date: '2026-02-15', time: '2:00 PM', status: 'pending' },
    { id: '3', customerName: 'Jessica Wilson', phone: '555-0103', service: 'Bridal Makeup', date: '2026-02-16', time: '9:00 AM', status: 'confirmed' },
    { id: '4', customerName: 'Amanda Brown', phone: '555-0104', service: 'Swedish Massage', date: '2026-02-14', time: '11:00 AM', status: 'completed' },
  ],
};

const bookingsSlice = createSlice({
  name: 'bookings',
  initialState,
  reducers: {
    addBooking(state, action: PayloadAction<Booking>) {
      state.items.push(action.payload);
    },
    updateBookingStatus(state, action: PayloadAction<{ id: string; status: Booking['status'] }>) {
      const booking = state.items.find(b => b.id === action.payload.id);
      if (booking) booking.status = action.payload.status;
    },
    removeBooking(state, action: PayloadAction<string>) {
      state.items = state.items.filter(b => b.id !== action.payload);
    },
  },
});

export const { addBooking, updateBookingStatus, removeBooking } = bookingsSlice.actions;
export default bookingsSlice.reducer;
