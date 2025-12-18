export type ColumnType = 'string' | 'number' | 'date' | 'boolean';

export interface ColumnSchema {
  name: string;
  type: ColumnType;
  nullable: boolean;
}

export interface DataSource {
  id: string;
  name: string;
  fileName: string;
  fileType: 'csv' | 'xlsx';
  columns: ColumnSchema[];
  rowCount: number;
  data: Record<string, unknown>[];
  createdAt: string;
  updatedAt: string;
}

export interface ParsedFileData {
  columns: ColumnSchema[];
  data: Record<string, unknown>[];
  rowCount: number;
}

export interface DataSourcesState {
  dataSources: DataSource[];
  selectedDataSource: DataSource | null;
  isLoading: boolean;
}

