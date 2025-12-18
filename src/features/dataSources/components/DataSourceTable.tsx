import { useMemo, useState } from 'react';
import {
  useReactTable,
  getCoreRowModel,
  getSortedRowModel,
  getPaginationRowModel,
  getFilteredRowModel,
  flexRender,
} from '@tanstack/react-table';
import type { SortingState, ColumnFiltersState } from '@tanstack/react-table';
import { Box, Flex, Text, Button, FormInput } from '@sparrowengg/twigs-react';
import type { DataSource } from '../../../types';

interface DataSourceTableProps {
  dataSource: DataSource;
}

export const DataSourceTable = ({ dataSource }: DataSourceTableProps) => {
  const [sorting, setSorting] = useState<SortingState>([]);
  const [globalFilter, setGlobalFilter] = useState('');
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);

  const columns = useMemo(
    () =>
      dataSource.columns.map((col) => ({
        accessorKey: col.name,
        header: col.name,
        cell: (info: { getValue: () => unknown }) => {
          const value = info.getValue();
          if (value === null || value === undefined) return '-';
          if (col.type === 'number') return Number(value).toLocaleString();
          if (col.type === 'date') return new Date(String(value)).toLocaleDateString();
          if (col.type === 'boolean') return value ? 'Yes' : 'No';
          return String(value);
        },
      })),
    [dataSource.columns]
  );

  const table = useReactTable({
    data: dataSource.data,
    columns,
    state: {
      sorting,
      globalFilter,
      columnFilters,
    },
    onSortingChange: setSorting,
    onGlobalFilterChange: setGlobalFilter,
    onColumnFiltersChange: setColumnFilters,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    initialState: {
      pagination: {
        pageSize: 20,
      },
    },
  });

  return (
    <Box>
      {/* Search */}
      <Box css={{ padding: '$4', borderBottom: '1px solid $neutral200' }}>
        <FormInput
          placeholder="Search all columns..."
          value={globalFilter ?? ''}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => setGlobalFilter(e.target.value)}
          css={{ maxWidth: '300px' }}
        />
      </Box>

      {/* Table */}
      <Box css={{ overflow: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            {table.getHeaderGroups().map((headerGroup) => (
              <tr key={headerGroup.id}>
                {headerGroup.headers.map((header) => (
                  <th
                    key={header.id}
                    onClick={header.column.getToggleSortingHandler()}
                    style={{
                      padding: '12px 16px',
                      textAlign: 'left',
                      backgroundColor: '#f8f9fa',
                      borderBottom: '1px solid #e9ecef',
                      cursor: header.column.getCanSort() ? 'pointer' : 'default',
                      fontWeight: 600,
                      fontSize: '13px',
                      color: '#495057',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    <Flex alignItems="center" gap="$2">
                      {flexRender(header.column.columnDef.header, header.getContext())}
                      {{
                        asc: ' ↑',
                        desc: ' ↓',
                      }[header.column.getIsSorted() as string] ?? null}
                    </Flex>
                  </th>
                ))}
              </tr>
            ))}
          </thead>
          <tbody>
            {table.getRowModel().rows.map((row) => (
              <tr
                key={row.id}
                style={{
                  borderBottom: '1px solid #e9ecef',
                }}
              >
                {row.getVisibleCells().map((cell) => (
                  <td
                    key={cell.id}
                    style={{
                      padding: '10px 16px',
                      fontSize: '13px',
                      color: '#495057',
                      maxWidth: '300px',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </Box>

      {/* Pagination */}
      <Flex
        alignItems="center"
        justifyContent="space-between"
        css={{ padding: '$4', borderTop: '1px solid $neutral200' }}
      >
        <Text css={{ fontSize: '$sm', color: '$neutral600' }}>
          Showing {table.getState().pagination.pageIndex * table.getState().pagination.pageSize + 1} to{' '}
          {Math.min(
            (table.getState().pagination.pageIndex + 1) * table.getState().pagination.pageSize,
            table.getFilteredRowModel().rows.length
          )}{' '}
          of {table.getFilteredRowModel().rows.length} rows
        </Text>
        <Flex gap="$2">
          <Button
            size="sm"
            variant="secondary"
            onClick={() => table.previousPage()}
            disabled={!table.getCanPreviousPage()}
          >
            Previous
          </Button>
          <Button
            size="sm"
            variant="secondary"
            onClick={() => table.nextPage()}
            disabled={!table.getCanNextPage()}
          >
            Next
          </Button>
        </Flex>
      </Flex>
    </Box>
  );
};

export default DataSourceTable;
