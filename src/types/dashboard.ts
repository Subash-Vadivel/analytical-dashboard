import type { Widget, WidgetLayout } from './widget';

export interface Dashboard {
  id: string;
  name: string;
  description?: string;
  widgets: Widget[];
  layouts: WidgetLayout[];
  createdAt: string;
  updatedAt: string;
}

export interface DashboardState {
  dashboards: Dashboard[];
  currentDashboard: Dashboard | null;
  isLoading: boolean;
}

export interface CreateDashboardInput {
  name: string;
  description?: string;
}
