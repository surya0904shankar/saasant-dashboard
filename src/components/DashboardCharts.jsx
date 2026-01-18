import React from 'react';
import { Box, Typography, Stack, IconButton, Menu, MenuItem, Divider } from '@mui/material';
import { LineChart, BarChart, PieChart } from '@mui/x-charts';
import { MoreVertical } from 'lucide-react';

const DashboardCharts = ({ type, title, data, dataKey, onDataSelect, isPublished }) => {
    const [anchorEl, setAnchorEl] = React.useState(null);
    const handleOpen = (event) => setAnchorEl(event.currentTarget);
    const handleClose = () => setAnchorEl(null);

    const handleSelect = (key) => {
        onDataSelect(key);
        handleClose();
    };

    // Colors for the charts
    const primaryGreen = '#16DB65';
    const secondaryWhite = '#ffffff';

    const renderChart = () => {
        if (!data) return <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', color: 'text.secondary' }}>No data loaded</Box>;

        // Normalize data: some are arrays, some are objects with a .data property
        const chartData = Array.isArray(data) ? data : (data.data || []);

        // Safety check to prevent blank screens/crashes
        if (!chartData || chartData.length === 0) {
            return <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', color: 'text.secondary' }}>No data available</Box>;
        }

        switch (type) {
            case 'line':
                return (
                    <LineChart
                        xAxis={[{ dataKey: 'label', scaleType: 'band' }]}
                        series={[{ dataKey: 'value', color: primaryGreen, area: true, showMark: false }]}
                        dataset={chartData}
                        height={250}
                        margin={{ left: 50, right: 20, top: 20, bottom: 30 }}
                        slotProps={{
                            legend: { hidden: true }
                        }}
                    />
                );
            case 'pie':
                return (
                    <PieChart
                        series={[
                            {
                                data: chartData.map((item, index) => ({
                                    ...item,
                                    // Ensure we have correct id types for recharts/mui-charts
                                    id: item.id !== undefined ? item.id : index,
                                    // Ensure value is a number
                                    value: Number(item.value) || 0,
                                    // Ensure label is a string
                                    label: String(item.label || '')
                                })),
                                innerRadius: 50,
                                outerRadius: 80,
                                paddingAngle: 5,
                                cornerRadius: 5,
                                cx: '50%',
                                cy: '50%',
                            },
                        ]}
                        height={250}
                        colors={[primaryGreen, '#00c800', '#61ff43']}
                    />
                );
            case 'bar':
                // Determine x-axis data dynamically if possible, or use generic labels
                const xAxisData = chartData.map((_, i) => `Item ${i + 1}`);
                // If the data structure is grouped (like quarterly_sales with nested data arrays), handle it
                // But most simple bar charts expect a simple series. 
                // If chartData contains objects with 'data' array (grouped), pass it directly.
                const isGrouped = chartData.some(item => Array.isArray(item.data));

                return (
                    <BarChart
                        series={chartData}
                        height={250}
                        xAxis={[{ scaleType: 'band', data: isGrouped ? ['Q1', 'Q2', 'Q3', 'Q4'] : (chartData.map(d => d.label) || xAxisData) }]}
                        margin={{ left: 50, right: 20, top: 40, bottom: 30 }}
                        colors={[primaryGreen, '#00c800', '#61ff43', '#ffffff']}
                        slotProps={{ legend: { direction: 'row', position: { vertical: 'top', horizontal: 'middle' }, padding: 0 } }}
                    />
                );
            default:
                return null;
        }
    };

    return (
        <Box sx={{ p: 2, width: '100%', height: '100%', display: 'flex', flexDirection: 'column' }}>
            <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 2 }}>
                <Typography variant="subtitle1" sx={{ fontWeight: 800, textTransform: 'uppercase', letterSpacing: 1 }}>
                    {title}
                </Typography>
                {!isPublished && (
                    <IconButton size="small" onClick={handleOpen} sx={{ color: 'text.secondary' }}>
                        <MoreVertical size={16} />
                    </IconButton>
                )}
            </Stack>

            <Menu
                anchorEl={anchorEl}
                open={Boolean(anchorEl)}
                onClose={handleClose}
                PaperProps={{ sx: { bgcolor: '#0a0a0a', border: '1px solid', borderColor: 'divider', minWidth: 150 } }}
            >
                <Typography variant="overline" sx={{ px: 2, py: 1, display: 'block', color: 'primary.main', fontWeight: 800 }}>Select Data</Typography>
                <MenuItem onClick={() => handleSelect('revenue_growth')} sx={{ fontSize: '0.8rem', color: dataKey === 'revenue_growth' ? 'primary.main' : 'inherit' }}>Revenue Growth</MenuItem>
                <MenuItem onClick={() => handleSelect('monthly_profits')} sx={{ fontSize: '0.8rem', color: dataKey === 'monthly_profits' ? 'primary.main' : 'inherit' }}>Net Profits (Monthly)</MenuItem>
                <MenuItem onClick={() => handleSelect('user_distribution')} sx={{ fontSize: '0.8rem', color: dataKey === 'user_distribution' ? 'primary.main' : 'inherit' }}>User Channels</MenuItem>
                <MenuItem onClick={() => handleSelect('regional_users')} sx={{ fontSize: '0.8rem', color: dataKey === 'regional_users' ? 'primary.main' : 'inherit' }}>Regional Distribution</MenuItem>
                <MenuItem onClick={() => handleSelect('quarterly_sales')} sx={{ fontSize: '0.8rem', color: dataKey === 'quarterly_sales' ? 'primary.main' : 'inherit' }}>Quarterly Performance</MenuItem>
                <Divider sx={{ my: 1 }} />
                <MenuItem onClick={handleClose} sx={{ fontSize: '0.8rem', color: 'error.main' }}>Close</MenuItem>
            </Menu>

            <Box sx={{ flexGrow: 1, minHeight: 0 }}>
                {renderChart()}
            </Box>
        </Box>
    );
};

export default DashboardCharts;
