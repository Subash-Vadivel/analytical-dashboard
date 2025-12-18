import { useNavigate } from 'react-router-dom';
import { Box, Grid, Flex, Text, Button } from '@sparrowengg/twigs-react';
import { useAppSelector, useAppDispatch } from '../../../app/hooks';
import { deleteDashboard } from '../dashboardSlice';

export const DashboardList = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const dashboards = useAppSelector((state) => state.dashboard.dashboards);

  const handleDelete = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    if (confirm('Are you sure you want to delete this dashboard?')) {
      dispatch(deleteDashboard(id));
    }
  };

  if (dashboards.length === 0) {
    return (
      <Flex
        alignItems="center"
        justifyContent="center"
        flexDirection="column"
        css={{
          height: '300px',
          backgroundColor: '$white900',
          borderRadius: '$lg',
          border: '2px dashed $neutral300',
        }}
      >
        <Text css={{ fontSize: '$xl', marginBottom: '$2' }}>📊</Text>
        <Text css={{ color: '$neutral500' }}>
          No dashboards yet. Create your first dashboard to visualize your data.
        </Text>
      </Flex>
    );
  }

  return (
    <Grid
      css={{
        gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
        gap: '$4',
      }}
    >
      {dashboards.map((dashboard) => (
        <Box
          key={dashboard.id}
          onClick={() => navigate(`/dashboard/${dashboard.id}`)}
          css={{
            backgroundColor: '$white900',
            borderRadius: '$lg',
            border: '1px solid $neutral200',
            padding: '$5',
            cursor: 'pointer',
            transition: 'all 0.2s ease',
            '&:hover': {
              borderColor: '$primary500',
              boxShadow: '$md',
              transform: 'translateY(-2px)',
            },
          }}
        >
          <Flex justifyContent="space-between" alignItems="flex-start">
            <Box css={{ flex: 1 }}>
              <Text
                css={{
                  fontSize: '$lg',
                  fontWeight: '$semibold',
                  color: '$neutral900',
                  marginBottom: '$2',
                }}
              >
                {dashboard.name}
              </Text>
              {dashboard.description && (
                <Text css={{ fontSize: '$sm', color: '$neutral500', marginBottom: '$3' }}>
                  {dashboard.description}
                </Text>
              )}
            </Box>
            <Button
              size="sm"
              variant="ghost"
              onClick={(e: React.MouseEvent) => handleDelete(e, dashboard.id)}
              css={{ '&:hover': { backgroundColor: '$negative100' } }}
            >
              🗑️
            </Button>
          </Flex>

          <Flex gap="$3" css={{ marginTop: '$3' }}>
            <Box
              css={{
                padding: '$2 $3',
                backgroundColor: '$primary100',
                borderRadius: '$md',
              }}
            >
              <Text css={{ fontSize: '$xs', color: '$primary700' }}>
                {dashboard.widgets.length} widget{dashboard.widgets.length !== 1 ? 's' : ''}
              </Text>
            </Box>
            <Box
              css={{
                padding: '$2 $3',
                backgroundColor: '$neutral100',
                borderRadius: '$md',
              }}
            >
              <Text css={{ fontSize: '$xs', color: '$neutral600' }}>
                {new Date(dashboard.updatedAt).toLocaleDateString()}
              </Text>
            </Box>
          </Flex>
        </Box>
      ))}
    </Grid>
  );
};

export default DashboardList;
