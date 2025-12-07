import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const API_URL = "http://localhost:5000/api/cases";

const initialState = {
  cases: [],
  currentCase: null,
  isLoading: false,
  isSuccess: false,
  isError: false,
  message: "",
};

// Get all cases
export const getCases = createAsyncThunk(
  "cases/getAll",
  async (_, thunkAPI) => {
    try {
      const token = thunkAPI.getState().auth.token;
      const response = await axios.get(API_URL, {
        headers: { Authorization: `Bearer ${token}` },
      });
      return response.data;
    } catch (error) {
      const message = error.response?.data?.message || error.message;
      return thunkAPI.rejectWithValue(message);
    }
  }
);

// Get case by ID
export const getCaseById = createAsyncThunk(
  "cases/getById",
  async (id, thunkAPI) => {
    try {
      const token = thunkAPI.getState().auth.token;
      const response = await axios.get(`${API_URL}/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      return response.data;
    } catch (error) {
      const message = error.response?.data?.message || error.message;
      return thunkAPI.rejectWithValue(message);
    }
  }
);

// Create case
export const createCase = createAsyncThunk(
  "cases/create",
  async (caseData, thunkAPI) => {
    try {
      const token = thunkAPI.getState().auth.token;
      const response = await axios.post(API_URL, caseData, {
        headers: { Authorization: `Bearer ${token}` },
      });
      return response.data;
    } catch (error) {
      const message = error.response?.data?.message || error.message;
      return thunkAPI.rejectWithValue(message);
    }
  }
);

// Update case
export const updateCase = createAsyncThunk(
  "cases/update",
  async ({ id, data }, thunkAPI) => {
    try {
      const token = thunkAPI.getState().auth.token;
      const response = await axios.put(`${API_URL}/${id}`, data, {
        headers: { Authorization: `Bearer ${token}` },
      });
      return response.data;
    } catch (error) {
      const message = error.response?.data?.message || error.message;
      return thunkAPI.rejectWithValue(message);
    }
  }
);

// Delete case
export const deleteCase = createAsyncThunk(
  "cases/delete",
  async (id, thunkAPI) => {
    try {
      const token = thunkAPI.getState().auth.token;
      await axios.delete(`${API_URL}/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      return id;
    } catch (error) {
      const message = error.response?.data?.message || error.message;
      return thunkAPI.rejectWithValue(message);
    }
  }
);

// Add milestone
export const addMilestone = createAsyncThunk(
  "cases/addMilestone",
  async ({ id, milestone }, thunkAPI) => {
    try {
      const token = thunkAPI.getState().auth.token;
      const response = await axios.post(
        `${API_URL}/${id}/milestones`,
        milestone,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      return response.data;
    } catch (error) {
      const message = error.response?.data?.message || error.message;
      return thunkAPI.rejectWithValue(message);
    }
  }
);

// Assign lawyer
export const assignLawyer = createAsyncThunk(
  "cases/assignLawyer",
  async ({ id, lawyerId }, thunkAPI) => {
    try {
      const token = thunkAPI.getState().auth.token;
      const response = await axios.put(
        `${API_URL}/${id}/assign-lawyer`,
        { lawyerId },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      return response.data;
    } catch (error) {
      const message = error.response?.data?.message || error.message;
      return thunkAPI.rejectWithValue(message);
    }
  }
);

export const caseSlice = createSlice({
  name: "cases",
  initialState,
  reducers: {
    reset: (state) => {
      state.isLoading = false;
      state.isSuccess = false;
      state.isError = false;
      state.message = "";
    },
    clearCurrentCase: (state) => {
      state.currentCase = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(getCases.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(getCases.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isSuccess = true;
        state.cases = action.payload;
      })
      .addCase(getCases.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload;
      })
      .addCase(getCaseById.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(getCaseById.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isSuccess = true;
        state.currentCase = action.payload;
      })
      .addCase(getCaseById.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload;
      })
      .addCase(createCase.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(createCase.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isSuccess = true;
        state.cases.push(action.payload);
      })
      .addCase(createCase.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload;
      })
      .addCase(updateCase.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(updateCase.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isSuccess = true;
        state.cases = state.cases.map((c) =>
          c._id === action.payload._id ? action.payload : c
        );
        state.currentCase = action.payload;
      })
      .addCase(updateCase.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload;
      })
      .addCase(deleteCase.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(deleteCase.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isSuccess = true;
        state.cases = state.cases.filter((c) => c._id !== action.payload);
      })
      .addCase(deleteCase.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload;
      })
      .addCase(addMilestone.fulfilled, (state, action) => {
        state.currentCase = action.payload;
      })
      .addCase(assignLawyer.fulfilled, (state, action) => {
        state.currentCase = action.payload;
      });
  },
});

export const { reset, clearCurrentCase } = caseSlice.actions;
export default caseSlice.reducer;
