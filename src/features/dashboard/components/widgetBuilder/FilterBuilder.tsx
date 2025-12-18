import { Box, Flex, Text, Button, FormInput } from '@sparrowengg/twigs-react';
import type { ColumnSchema } from '../../../../types';
import type { WidgetFilter, FilterOperator } from '../../../../types/widget';

interface FilterBuilderProps {
  columns: ColumnSchema[];
  filters: WidgetFilter[];
  onChange: (filters: WidgetFilter[]) => void;
}

const operators: { value: FilterOperator; label: string }[] = [
  { value: 'eq', label: '=' },
  { value: 'neq', label: '≠' },
  { value: 'gt', label: '>' },
  { value: 'lt', label: '<' },
  { value: 'gte', label: '≥' },
  { value: 'lte', label: '≤' },
  { value: 'contains', label: 'contains' },
];

export const FilterBuilder = ({ columns, filters, onChange }: FilterBuilderProps) => {
  const addFilter = () => {
    onChange([
      ...filters,
      {
        id: `filter-${Date.now()}`,
        column: columns[0]?.name || '',
        operator: 'eq',
        value: '',
      },
    ]);
  };

  const updateFilter = (id: string, updates: Partial<WidgetFilter>) => {
    onChange(
      filters.map((f) => (f.id === id ? { ...f, ...updates } : f))
    );
  };

  const removeFilter = (id: string) => {
    onChange(filters.filter((f) => f.id !== id));
  };

  return (
    <Box>
      <Flex alignItems="center" justifyContent="space-between" css={{ marginBottom: '$2' }}>
        <Text css={{ fontSize: '$sm', fontWeight: '$medium' }}>Filters</Text>
        <Button size="sm" variant="ghost" onClick={addFilter}>
          + Add Filter
        </Button>
      </Flex>

      {filters.length === 0 ? (
        <Text css={{ fontSize: '$xs', color: '$neutral500' }}>
          No filters applied
        </Text>
      ) : (
        <Flex flexDirection="column" gap="$2">
          {filters.map((filter) => (
            <Flex key={filter.id} gap="$2" alignItems="center">
              <Box
                as="select"
                value={filter.column}
                onChange={(e: React.ChangeEvent<HTMLSelectElement>) =>
                  updateFilter(filter.id, { column: e.target.value })
                }
                css={{
                  flex: 1,
                  padding: '$2',
                  borderRadius: '$md',
                  border: '1px solid $neutral300',
                  fontSize: '$xs',
                }}
              >
                {columns.map((col) => (
                  <option key={col.name} value={col.name}>
                    {col.name}
                  </option>
                ))}
              </Box>

              <Box
                as="select"
                value={filter.operator}
                onChange={(e: React.ChangeEvent<HTMLSelectElement>) =>
                  updateFilter(filter.id, { operator: e.target.value as FilterOperator })
                }
                css={{
                  width: '70px',
                  padding: '$2',
                  borderRadius: '$md',
                  border: '1px solid $neutral300',
                  fontSize: '$xs',
                }}
              >
                {operators.map((op) => (
                  <option key={op.value} value={op.value}>
                    {op.label}
                  </option>
                ))}
              </Box>

              <FormInput
                value={String(filter.value)}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => updateFilter(filter.id, { value: e.target.value })}
                placeholder="Value"
                css={{ flex: 1, fontSize: '$xs' }}
              />

              <Button
                size="sm"
                variant="ghost"
                onClick={() => removeFilter(filter.id)}
              >
                ×
              </Button>
            </Flex>
          ))}
        </Flex>
      )}
    </Box>
  );
};

export default FilterBuilder;
