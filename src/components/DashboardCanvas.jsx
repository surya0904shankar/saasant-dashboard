import React, { useState, useEffect } from 'react';
import { Responsive, WidthProvider } from 'react-grid-layout';
import { Box, Card, Typography, IconButton, Paper, Stack } from '@mui/material';
import { X, GripVertical, Settings2 } from 'lucide-react';
import SummaryCard from './SummaryCard';
import DashboardCharts from './DashboardCharts';
import dashboardData from '../data/dashboardData.json';

import 'react-grid-layout/css/styles.css';
import 'react-resizable/css/styles.css';

const ResponsiveGridLayout = WidthProvider(Responsive);

const DashboardCanvas = ({ isPublished }) => {
    // metadata (types, datakeys)
    const [widgets, setWidgets] = useState({});
    // layouts (grid positions for all breakpoints)
    const [layouts, setLayouts] = useState({ lg: [], md: [], sm: [], xs: [], xxs: [] });

    useEffect(() => {
        const savedLayouts = localStorage.getItem('saassant-dashboard-layouts');
        const savedWidgets = localStorage.getItem('saassant-dashboard-widgets');

        if (savedLayouts && savedWidgets) {
            try {
                setLayouts(JSON.parse(savedLayouts));
                setWidgets(JSON.parse(savedWidgets));
            } catch (e) {
                console.error("Failed to parse saved dashboard", e);
                loadDefaults();
            }
        } else {
            loadDefaults();
        }
    }, []);

    const loadDefaults = () => {
        const defaultLayout = [
            { i: 'rev-box', x: 0, y: 0, w: 3, h: 2 },
            { i: 'user-box', x: 3, y: 0, w: 3, h: 2 },
            { i: 'conv-box', x: 6, y: 0, w: 3, h: 2 },
            { i: 'prof-box', x: 9, y: 0, w: 3, h: 2 },
            { i: 'rev-chart', x: 0, y: 2, w: 6, h: 4 },
            { i: 'prof-chart', x: 6, y: 2, w: 6, h: 4 },
        ];
        const defaultWidgets = {
            'rev-box': { type: 'stats', dataKey: 'revenue' },
            'user-box': { type: 'stats', dataKey: 'users' },
            'conv-box': { type: 'stats', dataKey: 'conversions' },
            'prof-box': { type: 'stats', dataKey: 'profits' },
            'rev-chart': { type: 'chart-line', dataKey: 'revenue_growth' },
            'prof-chart': { type: 'chart-line', dataKey: 'monthly_profits' },
        };
        const defaultLayouts = { lg: defaultLayout, md: defaultLayout, sm: defaultLayout, xs: defaultLayout, xxs: defaultLayout };
        setLayouts(defaultLayouts);
        setWidgets(defaultWidgets);
    };

    useEffect(() => {
        /**
         * HOW SAVING WORKS IN THE BACKEND:
         * 1. Persistence: When 'Save Dashboard' is clicked, the current 'layouts' (grid positions) 
         *    and 'widgets' (metadata like type & dataKey) are captured.
         * 2. API Call: These objects should be sent to a backend endpoint (e.g., POST /api/v1/dashboards/save).
         * 3. Database: The backend stores the JSON blobs in a database (PostgreSQL/MongoDB) 
         *    linked to the User ID.
         * 4. Recovery: On next login, the frontend fetches this data (GET /api/v1/dashboards/active) 
         *    and populates the state in this useEffect hook.
         */
        const handleSave = async () => {
            console.log('Simulating backend save...');
            localStorage.setItem('saassant-dashboard-layouts', JSON.stringify(layouts));
            localStorage.setItem('saassant-dashboard-widgets', JSON.stringify(widgets));

            await new Promise(resolve => setTimeout(resolve, 800));
            alert('Dashboard saved to backend successfully!');
        };

        const handleReset = () => {
            localStorage.removeItem('saassant-dashboard-layouts');
            localStorage.removeItem('saassant-dashboard-widgets');
            window.location.reload();
        };

        window.addEventListener('save-layout', handleSave);
        window.addEventListener('reset-layout', handleReset);

        return () => {
            window.removeEventListener('save-layout', handleSave);
            window.removeEventListener('reset-layout', handleReset);
        };
    }, [layouts, widgets]);

    const onLayoutChange = (currentLayout, allLayouts) => {
        setLayouts(allLayouts);
    };

    const removeWidget = (id) => {
        const newLayouts = {};
        Object.keys(layouts).forEach(bp => {
            newLayouts[bp] = (layouts[bp] || []).filter(l => l.i !== id);
        });
        setLayouts(newLayouts);
        setWidgets(prev => {
            const next = { ...prev };
            delete next[id];
            return next;
        });
    };

    const updateWidgetData = (id, newDataKey) => {
        setWidgets(prev => ({
            ...prev,
            [id]: { ...prev[id], dataKey: newDataKey }
        }));
    };

    const onDrop = (newLayout, layoutItem, event) => {
        try {
            const data = JSON.parse(event.dataTransfer.getData('text/plain'));
            const id = `widget-${Date.now()}`;

            // Add to widgets metadata
            setWidgets(prev => ({
                ...prev,
                [id]: {
                    type: data.type,
                    dataKey: data.type === 'stats' ? 'profits' : (data.type === 'chart-line' ? 'revenue_growth' : 'user_distribution')
                }
            }));

            // RGL handles the layout update for the current breakpoint through its internal state,
            // but we need to ensure the placeholder ID is replaced by our permanent ID.
            const updatedLayout = newLayout.map(item =>
                (item.i === '__dropping-elem__' || item.i === 'placeholder') ? { ...item, i: id } : item
            );

            // We update the 'lg' layout as a fallback, but onLayoutChange will capture the real update for the current breakpoint.
            setLayouts(prev => ({
                ...prev,
                lg: updatedLayout
            }));
        } catch (err) {
            console.error("Drop failed", err);
        }
    };

    const renderWidget = (id) => {
        const widget = widgets[id];
        if (!widget) return null;
        const { type, dataKey } = widget;

        if (type === 'stats') {
            const data = dashboardData.metrics[dataKey] || dashboardData.metrics.revenue;
            return (
                <SummaryCard
                    title={data.title}
                    value={data.value}
                    change={data.change}
                    color="#16DB65"
                    dataKey={dataKey}
                    onDataSelect={(newKey) => updateWidgetData(id, newKey)}
                    isPublished={isPublished}
                />
            );
        }

        if (type.startsWith('chart')) {
            const chartType = type.split('-')[1];
            const data = dashboardData.charts[dataKey];
            return (
                <DashboardCharts
                    type={chartType}
                    title={data?.title || 'Chart'}
                    data={data}
                    dataKey={dataKey}
                    onDataSelect={(newKey) => updateWidgetData(id, newKey)}
                    isPublished={isPublished}
                />
            );
        }

        return null;
    };

    // Use lg layout for keys or an empty array as fallback
    const currentItems = layouts.lg || [];

    return (
        <ResponsiveGridLayout
            className="layout"
            layouts={layouts}
            breakpoints={{ lg: 1200, md: 996, sm: 768, xs: 480, xxs: 0 }}
            cols={{ lg: 12, md: 10, sm: 6, xs: 4, xxs: 2 }}
            rowHeight={60}
            onLayoutChange={onLayoutChange}
            draggableHandle=".drag-handle"
            isDraggable={!isPublished}
            isResizable={!isPublished}
            isDroppable={!isPublished}
            onDrop={onDrop}
            droppingItem={{ i: 'placeholder', w: 3, h: 2 }}
        >
            {currentItems.map((item) => (
                <Paper
                    key={item.i}
                    sx={{
                        display: 'flex',
                        flexDirection: 'column',
                        overflow: 'hidden',
                        borderRadius: 3,
                        boxShadow: '0 4px 20px rgba(0,0,0,0.05)',
                        border: '1px solid',
                        borderColor: 'divider',
                        bgcolor: 'background.paper',
                        '&:hover .drag-handle': { opacity: isPublished ? 0 : 1 },
                    }}
                >
                    {!isPublished && (
                        <Box
                            sx={{
                                p: 1,
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'space-between',
                                bgcolor: 'rgba(255,255,255,0.02)',
                                borderBottom: '1px solid rgba(255,255,255,0.05)',
                                zIndex: 10
                            }}
                        >
                            <Box className="drag-handle" sx={{ flexGrow: 1, display: 'flex', alignItems: 'center', cursor: 'grab', '&:active': { cursor: 'grabbing' } }}>
                                <GripVertical size={16} color="#16DB65" />
                                <Typography variant="caption" sx={{ fontWeight: 800, color: 'primary.main', textTransform: 'uppercase', letterSpacing: 1, ml: 1 }}>
                                    SYSTEM.v{typeof item.i === 'string' ? item.i.substring(0, 4) : 'WIDG'}
                                </Typography>
                            </Box>
                            <IconButton
                                size="small"
                                onClick={(e) => {
                                    e.stopPropagation();
                                    removeWidget(item.i);
                                }}
                                sx={{ color: 'text.secondary', '&:hover': { color: 'error.main' } }}
                            >
                                <X size={14} />
                            </IconButton>
                        </Box>
                    )}
                    <Box sx={{ flexGrow: 1, display: 'flex', position: 'relative' }}>
                        {renderWidget(item.i)}
                    </Box>
                </Paper>
            ))}
        </ResponsiveGridLayout>
    );
};

export default DashboardCanvas;
