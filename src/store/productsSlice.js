import { createSlice } from '@reduxjs/toolkit';
import { mockProducts } from '../utils/mockData';

const initialState = {
  items: mockProducts,
  searchTerm: '',
  filterStatus: 'All', // 'All', 'Available', 'Out of Stock'
};

const productsSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    addProduct: (state, action) => {
      state.items.push(action.payload);
    },
    setSearchTerm: (state, action) => {
      state.searchTerm = action.payload;
    },
    setFilterStatus: (state, action) => {
      state.filterStatus = action.payload;
    },
    deleteProduct: (state, action) => {
      state.items = state.items.filter(item => item.id !== action.payload);
    },
    toggleProductStatus: (state, action) => {
      const product = state.items.find(item => item.id === action.payload);
      if (product) {
        product.status = product.status === 'Available' ? 'Out of Stock' : 'Available';
        product.stock = product.status === 'Available' ? 10 : 0;
      }
    }
  },
});

export const { addProduct, setSearchTerm, setFilterStatus, deleteProduct, toggleProductStatus } = productsSlice.actions;
export default productsSlice.reducer;
