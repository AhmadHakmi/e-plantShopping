import { createSlice } from "@reduxjs/toolkit";
const cartSlice = createSlice({
  name: "cart",
  initialState: { items: [] },
  reducers: {
    addItem(state, { payload: product }) {
      const found = state.items.find((i) => i.name === product.name);
      if (found) found.quantity++;
      else state.items.push({ ...product, quantity: 1 });
    },
    removeItem(state, { payload: name }) {
      state.items = state.items.filter((i) => i.name !== name);
    },
    updateQuantity(state, { payload: { name, quantity } }) {
      const item = state.items.find((i) => i.name === name);
      if (item && Number.isSafeInteger(quantity) && quantity > 0)
        item.quantity = quantity;
    },
  },
});
export const { addItem, removeItem, updateQuantity } = cartSlice.actions;
export const totalItems = (state) =>
  state.cart.items.reduce((sum, i) => sum + i.quantity, 0);
export default cartSlice.reducer;
