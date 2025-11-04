import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import API from "./employeeAPI";

// Async Thunks
export const fetchEmployees = createAsyncThunk(
  "employees/fetchAll",
  async (page = 1) => {
    const res = await API.get(`/api/employees/?page=${page}`);
    return res.data;
  }
);

export const createEmployee = createAsyncThunk(
  "employees/create",
  async (employeeData) => {
    const res = await API.post("/api/employees/", employeeData);
    return res.data;
  }
);

export const updateEmployee = createAsyncThunk(
  "employees/update",
  async ({ id, data }) => {
    const res = await API.put(`/api/employees/${id}/`, data);
    return res.data;
  }
);

export const deleteEmployee = createAsyncThunk(
  "employees/delete",
  async (id) => {
    await API.delete(`/api/employees/${id}/`);
    return id;
  }
);

export const searchEmployees = createAsyncThunk(
  "employees/search",
  async (query) => {
    const res = await API.get(`/api/employees/search/?q=${query}`);
    console.log("thunk data", res.data);
    
    return res.data;
  }
);


// Slice
const employeeSlice = createSlice({
  name: "employees",
  initialState: {
    list: [],
    pagination: { total_records: 0, total_pages: 0, current_page: 1 },
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      // FETCH
      .addCase(fetchEmployees.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchEmployees.fulfilled, (state, action) => {
        state.loading = false;
        state.list = action.payload.results || action.payload;
        state.pagination = {
          total_records: action.payload.total_records || 0,
          total_pages: action.payload.total_pages || 0,
          current_page: action.payload.current_page || 1,
        };
      })
      .addCase(fetchEmployees.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })

      // CREATE
      .addCase(createEmployee.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createEmployee.fulfilled, (state, action) => {
        state.list.push(action.payload);
        state.loading = false;
      })
      .addCase(createEmployee.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })

      //UPDATE
      .addCase(updateEmployee.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateEmployee.fulfilled, (state, action) => {
        const index = state.list.findIndex((e) => e.id === action.payload.id);
        if (index !== -1) state.list[index] = action.payload;
        state.loading = false;
      })
      .addCase(updateEmployee.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })

      // DELETE 
      .addCase(deleteEmployee.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deleteEmployee.fulfilled, (state, action) => {
        state.list = state.list.filter((e) => e.id !== action.payload);
        state.loading = false;
      })
      .addCase(deleteEmployee.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })

      // SEARCH
      .addCase(searchEmployees.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      
      .addCase(searchEmployees.fulfilled, (state, action) => { 
        state.list = action.payload.results || action.payload; 
        state.loading = false; 
      })

      .addCase(searchEmployees.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export default employeeSlice.reducer;