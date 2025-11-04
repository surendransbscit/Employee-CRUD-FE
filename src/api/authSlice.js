import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import Auth from "../api/Auth";

// Async login action
export const login = createAsyncThunk(
  "auth/login",
  async ({ username, password }) => {
    const response = await axios.post(
      "https://surendrans.pythonanywhere.com/api/login/",
      { username, password }
    );
    const token = response.data.token;
    localStorage.setItem("token", token);
    localStorage.setItem("username", username);
    return {username,token};
  }
);

// logout action
export const logout = createAsyncThunk("logout", async () => {
  await Auth.post("https://surendrans.pythonanywhere.com/api/logout/"); 
  localStorage.removeItem("token"); 
  return null; 
});

const authSlice = createSlice({
  name: "auth",
  initialState: {
    token: localStorage.getItem("token") || null,
    username: localStorage.getItem("username") || null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(login.fulfilled, (state, action) => {
        state.token = action.payload;
        state.username = action.payload.username;
      })
      .addCase(logout.fulfilled, (state) => {
        state.token = null;
        state.username = null;
        localStorage.removeItem("username");
      });
  },
});

export default authSlice.reducer;
