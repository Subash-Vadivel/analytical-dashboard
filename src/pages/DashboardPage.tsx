import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Box, Flex, Heading, Text, Button } from '@sparrowengg/twigs-react';
import { useAppSelector, useAppDispatch } from '../app/hooks';
import { DashboardGrid } from '../features/dashboard/components/DashboardGrid';
import { WidgetBuilderModal } from '../features/dashboard/components/widgetBuilder/WidgetBuilderModal';
import { updateLayouts } from '../features/dashboard/dashboardSlice';
import type { WidgetLayout } from '../types/widget';

export const DashboardPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const dashboards = useAppSelector((state) => state.dashboard.dashboards);
  const dashboard = dashboards.find((d) => d.id === id);
  const [isWidgetBuilderOpen, setIsWidgetBuilderOpen] = useState(false);

  if (!dashboard) {
    return (
      <Flex
        alignItems="center"
        justifyContent="center"
        flexDirection="column"
        css={{ height: '400px' }}
      >
        <Text css={{ marginBottom: '$4' }}>Dashboard not found</Text>
        <Button variant="secondary" onClick={() => navigate('/dashboards')}>
          Back to Dashboards
        </Button>
      </Flex>
    );
  }

  const handleLayoutChange = (layouts: WidgetLayout[]) => {
    dispatch(updateLayouts(layouts));
  };

  return (
    <Box>
      <Flex justifyContent="space-between" alignItems="center" css={{ marginBottom: '$6' }}>
        <Box>
          <Flex alignItems="center" gap="$2">
            <Button variant="ghost" size="sm" onClick={() => navigate('/dashboards')}>
              ← Back
            </Button>
            <Heading size="h3">{dashboard.name}</Heading>
          </Flex>
          {dashboard.description && (
            <Text css={{ color: '$neutral600', marginTop: '$1', marginLeft: '$10' }}>
              {dashboard.description}
            </Text>
          )}
        </Box>
        <Button onClick={() => setIsWidgetBuilderOpen(true)}>
          + Add Widget
        </Button>
      </Flex>

      {dashboard.widgets.length === 0 ? (
        <Flex
          alignItems="center"
          justifyContent="center"
          flexDirection="column"
          css={{
            height: '400px',
            backgroundColor: '$white900',
            borderRadius: '$lg',
            border: '2px dashed $neutral300',
          }}
        >
          <Text css={{ fontSize: '$lg', color: '$neutral500', marginBottom: '$4' }}>
            No widgets yet
          </Text>
          <Button onClick={() => setIsWidgetBuilderOpen(true)}>
            Add Your First Widget
          </Button>
        </Flex>
      ) : (
        <DashboardGrid
          widgets={dashboard.widgets}
          layouts={dashboard.layouts}
          onLayoutChange={handleLayoutChange}
        />
      )}

      <WidgetBuilderModal
        isOpen={isWidgetBuilderOpen}
        onClose={() => setIsWidgetBuilderOpen(false)}
        dashboardId={dashboard.id}
      />
    </Box>
  );
};

export default DashboardPage;

