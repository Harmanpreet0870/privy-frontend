import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  Sidebar: {
    open: false,
    type: "CONTACT",
    contact: null,
  },
};

const appSlice = createSlice({
  name: "app",
  initialState,
  reducers: {
    toggleSidebar: (state) => {
      state.Sidebar.open = !state.Sidebar.open;
    },
    updateSidebarType: (state, action) => {
  state.Sidebar.type = action.payload.type;
  state.Sidebar.contact = action.payload.contact || null;
},
  },
});

export const { toggleSidebar, updateSidebarType } = appSlice.actions;
export default appSlice.reducer;
