import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface Service {
  id: string;
  name: string;
  description: string;
  price: number;
  duration: string;
  category: string;
  image: string;
}

interface ServicesState {
  items: Service[];
  selectedCategory: string;
}

const initialServices: Service[] = [
  { id: '1', name: 'Classic Facial', description: 'Deep cleansing facial with hydration therapy', price: 75, duration: '60 min', category: 'Facial', image: '🧖‍♀️' },
  { id: '2', name: 'Hair Color & Highlights', description: 'Professional coloring with premium products', price: 150, duration: '120 min', category: 'Hair', image: '💇‍♀️' },
  { id: '3', name: 'Manicure & Pedicure', description: 'Luxurious nail care with gel options', price: 60, duration: '75 min', category: 'Nails', image: '💅' },
  { id: '4', name: 'Swedish Massage', description: 'Full body relaxation massage', price: 90, duration: '60 min', category: 'Massage', image: '💆‍♀️' },
  { id: '5', name: 'Bridal Makeup', description: 'Complete bridal look with trial session', price: 250, duration: '180 min', category: 'Makeup', image: '👰' },
  { id: '6', name: 'Hair Spa Treatment', description: 'Deep conditioning and scalp treatment', price: 85, duration: '45 min', category: 'Hair', image: '✨' },
  { id: '7', name: 'Waxing Package', description: 'Full body waxing with soothing aftercare', price: 120, duration: '90 min', category: 'Waxing', image: '🌸' },
  { id: '8', name: 'Anti-Aging Facial', description: 'Advanced rejuvenation with collagen boost', price: 120, duration: '75 min', category: 'Facial', image: '🌟' },
];

const initialState: ServicesState = {
  items: initialServices,
  selectedCategory: 'All',
};

const servicesSlice = createSlice({
  name: 'services',
  initialState,
  reducers: {
    setCategory(state, action: PayloadAction<string>) {
      state.selectedCategory = action.payload;
    },
    addService(state, action: PayloadAction<Service>) {
      state.items.push(action.payload);
    },
    removeService(state, action: PayloadAction<string>) {
      state.items = state.items.filter(s => s.id !== action.payload);
    },
    updateService(state, action: PayloadAction<Service>) {
      const idx = state.items.findIndex(s => s.id === action.payload.id);
      if (idx !== -1) state.items[idx] = action.payload;
    },
  },
});

export const { setCategory, addService, removeService, updateService } = servicesSlice.actions;
export default servicesSlice.reducer;
