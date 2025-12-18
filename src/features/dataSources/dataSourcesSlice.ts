import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { DataSource, DataSourcesState } from '../../types';

const initialState: DataSourcesState = {
  dataSources: [],
  selectedDataSource: null,
  isLoading: false,
};

const dataSourcesSlice = createSlice({
  name: 'dataSources',
  initialState,
  reducers: {
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },
    setDataSources: (state, action: PayloadAction<DataSource[]>) => {
      state.dataSources = action.payload;
    },
    addDataSource: (state, action: PayloadAction<DataSource>) => {
      state.dataSources.push(action.payload);
    },
    updateDataSource: (state, action: PayloadAction<DataSource>) => {
      const index = state.dataSources.findIndex((ds) => ds.id === action.payload.id);
      if (index !== -1) {
        state.dataSources[index] = action.payload;
      }
    },
    deleteDataSource: (state, action: PayloadAction<string>) => {
      state.dataSources = state.dataSources.filter((ds) => ds.id !== action.payload);
      if (state.selectedDataSource?.id === action.payload) {
        state.selectedDataSource = null;
      }
    },
    setSelectedDataSource: (state, action: PayloadAction<DataSource | null>) => {
      state.selectedDataSource = action.payload;
    },
  },
});

export const {
  setLoading,
  setDataSources,
  addDataSource,
  updateDataSource,
  deleteDataSource,
  setSelectedDataSource,
} = dataSourcesSlice.actions;

export default dataSourcesSlice.reducer;

