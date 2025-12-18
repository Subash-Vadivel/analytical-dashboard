import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useAppDispatch } from '../../app/hooks';
import {
  setDataSources,
  addDataSource,
  deleteDataSource as deleteDataSourceAction,
  setSelectedDataSource,
} from './dataSourcesSlice';
import api from '../../services/api';
import type { DataSource, ParsedFileData, ColumnSchema } from '../../types';

export const useDataSources = () => {
  const dispatch = useAppDispatch();

  return useQuery({
    queryKey: ['dataSources'],
    queryFn: async (): Promise<DataSource[]> => {
      const response = await api.get<DataSource[]>('/data-sources');
      return response.data;
    },
    select: (data) => {
      dispatch(setDataSources(data));
      return data;
    },
  });
};

export const useDataSource = (id: string) => {
  const dispatch = useAppDispatch();

  return useQuery({
    queryKey: ['dataSource', id],
    queryFn: async (): Promise<DataSource> => {
      const response = await api.get<DataSource>(`/data-sources/${id}`);
      return response.data;
    },
    enabled: !!id,
    select: (data) => {
      dispatch(setSelectedDataSource(data));
      return data;
    },
  });
};

export const useCreateDataSource = () => {
  const dispatch = useAppDispatch();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: {
      name: string;
      fileName: string;
      fileType: 'csv' | 'xlsx';
      columns: ColumnSchema[];
      data: Record<string, unknown>[];
    }): Promise<DataSource> => {
      const response = await api.post<DataSource>('/data-sources', data);
      return response.data;
    },
    onSuccess: (data) => {
      dispatch(addDataSource(data));
      queryClient.invalidateQueries({ queryKey: ['dataSources'] });
    },
  });
};

export const useDeleteDataSource = () => {
  const dispatch = useAppDispatch();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: string): Promise<void> => {
      await api.delete(`/data-sources/${id}`);
    },
    onSuccess: (_, id) => {
      dispatch(deleteDataSourceAction(id));
      queryClient.invalidateQueries({ queryKey: ['dataSources'] });
    },
  });
};

// Local file parsing - no API needed
export const parseFileLocally = async (
  file: File
): Promise<ParsedFileData> => {
  const xlsx = await import('xlsx');
  
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    
    reader.onload = (e) => {
      try {
        const data = e.target?.result;
        const workbook = xlsx.read(data, { type: 'binary' });
        const sheetName = workbook.SheetNames[0];
        const worksheet = workbook.Sheets[sheetName];
        const jsonData = xlsx.utils.sheet_to_json(worksheet) as Record<string, unknown>[];
        
        if (jsonData.length === 0) {
          resolve({ columns: [], data: [], rowCount: 0 });
          return;
        }

        // Auto-detect column types from first few rows
        const columns: ColumnSchema[] = Object.keys(jsonData[0]).map((name) => {
          const sampleValues = jsonData.slice(0, 10).map((row) => row[name]);
          const type = detectColumnType(sampleValues);
          const nullable = sampleValues.some((v) => v === null || v === undefined || v === '');
          
          return { name, type, nullable };
        });

        resolve({
          columns,
          data: jsonData,
          rowCount: jsonData.length,
        });
      } catch (error) {
        reject(error);
      }
    };

    reader.onerror = () => reject(new Error('Failed to read file'));
    reader.readAsBinaryString(file);
  });
};

const detectColumnType = (values: unknown[]): 'string' | 'number' | 'date' | 'boolean' => {
  const nonNullValues = values.filter((v) => v !== null && v !== undefined && v !== '');
  
  if (nonNullValues.length === 0) return 'string';

  const allNumbers = nonNullValues.every((v) => !isNaN(Number(v)));
  if (allNumbers) return 'number';

  const allBooleans = nonNullValues.every(
    (v) => v === true || v === false || v === 'true' || v === 'false'
  );
  if (allBooleans) return 'boolean';

  const allDates = nonNullValues.every((v) => {
    const date = new Date(String(v));
    return !isNaN(date.getTime()) && String(v).match(/\d{4}[-/]\d{2}[-/]\d{2}/);
  });
  if (allDates) return 'date';

  return 'string';
};

