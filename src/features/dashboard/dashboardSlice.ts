import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { Dashboard, DashboardState } from '../../types';
import type { Widget, WidgetLayout } from '../../types/widget';

const initialState: DashboardState = {
  dashboards: [],
  currentDashboard: null,
  isLoading: false,
};

const dashboardSlice = createSlice({
  name: 'dashboard',
  initialState,
  reducers: {
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },
    setDashboards: (state, action: PayloadAction<Dashboard[]>) => {
      state.dashboards = action.payload;
    },
    addDashboard: (state, action: PayloadAction<Dashboard>) => {
      state.dashboards.push(action.payload);
    },
    updateDashboard: (state, action: PayloadAction<Dashboard>) => {
      const index = state.dashboards.findIndex((d) => d.id === action.payload.id);
      if (index !== -1) {
        state.dashboards[index] = action.payload;
      }
      if (state.currentDashboard?.id === action.payload.id) {
        state.currentDashboard = action.payload;
      }
    },
    deleteDashboard: (state, action: PayloadAction<string>) => {
      state.dashboards = state.dashboards.filter((d) => d.id !== action.payload);
      if (state.currentDashboard?.id === action.payload) {
        state.currentDashboard = null;
      }
    },
    setCurrentDashboard: (state, action: PayloadAction<Dashboard | null>) => {
      state.currentDashboard = action.payload;
    },
    addWidget: (state, action: PayloadAction<Widget>) => {
      if (state.currentDashboard) {
        state.currentDashboard.widgets.push(action.payload);
        state.currentDashboard.layouts.push(action.payload.layout);
      }
    },
    updateWidget: (state, action: PayloadAction<Widget>) => {
      if (state.currentDashboard) {
        const index = state.currentDashboard.widgets.findIndex(
          (w) => w.id === action.payload.id
        );
        if (index !== -1) {
          state.currentDashboard.widgets[index] = action.payload;
        }
      }
    },
    removeWidget: (state, action: PayloadAction<string>) => {
      if (state.currentDashboard) {
        state.currentDashboard.widgets = state.currentDashboard.widgets.filter(
          (w) => w.id !== action.payload
        );
        state.currentDashboard.layouts = state.currentDashboard.layouts.filter(
          (l) => l.i !== action.payload
        );
      }
    },
    updateLayouts: (state, action: PayloadAction<WidgetLayout[]>) => {
      if (state.currentDashboard) {
        state.currentDashboard.layouts = action.payload;
        // Also update widget layouts
        action.payload.forEach((layout) => {
          const widget = state.currentDashboard!.widgets.find((w) => w.id === layout.i);
          if (widget) {
            widget.layout = layout;
          }
        });
      }
    },
  },
});

export const {
  setLoading,
  setDashboards,
  addDashboard,
  updateDashboard,
  deleteDashboard,
  setCurrentDashboard,
  addWidget,
  updateWidget,
  removeWidget,
  updateLayouts,
} = dashboardSlice.actions;

export default dashboardSlice.reducer;

