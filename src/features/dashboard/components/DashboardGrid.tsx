import { useMemo, useCallback } from 'react';
import GridLayout from 'react-grid-layout';
import { Box } from '@sparrowengg/twigs-react';
import type { Widget as WidgetType, WidgetLayout } from '../../../types/widget';
import { Widget } from './Widget';
import 'react-grid-layout/css/styles.css';
import 'react-resizable/css/styles.css';

interface DashboardGridProps {
  widgets: WidgetType[];
  layouts: WidgetLayout[];
  onLayoutChange: (layouts: WidgetLayout[]) => void;
}

// Define layout type matching react-grid-layout
interface GridLayoutItem {
  i: string;
  x: number;
  y: number;
  w: number;
  h: number;
  minW?: number;
  minH?: number;
}

export const DashboardGrid = ({ widgets, layouts, onLayoutChange }: DashboardGridProps) => {
  const gridLayouts = useMemo(
    () =>
      layouts.map((l): GridLayoutItem => ({
        i: l.i,
        x: l.x,
        y: l.y,
        w: l.w,
        h: l.h,
        minW: l.minW || 2,
        minH: l.minH || 2,
      })),
    [layouts]
  );

  const handleLayoutChange = useCallback((newLayout: GridLayoutItem[]) => {
    const updatedLayouts: WidgetLayout[] = newLayout.map((l) => ({
      i: l.i,
      x: l.x,
      y: l.y,
      w: l.w,
      h: l.h,
    }));
    onLayoutChange(updatedLayouts);
  }, [onLayoutChange]);

  return (
    <Box
      css={{
        backgroundColor: '$neutral100',
        borderRadius: '$lg',
        padding: '$2',
        minHeight: '500px',
      }}
    >
      <GridLayout
        className="layout"
        layout={gridLayouts}
        cols={12}
        rowHeight={80}
        width={1200}
        // @ts-expect-error - react-grid-layout types have incorrect signature for onLayoutChange
        onLayoutChange={handleLayoutChange}
        draggableHandle=".widget-drag-handle"
        isResizable
        isDraggable
      >
        {widgets.map((widget) => (
          <div key={widget.id}>
            <Widget widget={widget} />
          </div>
        ))}
      </GridLayout>
    </Box>
  );
};

export default DashboardGrid;
