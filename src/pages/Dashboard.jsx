import React, { useState } from 'react';
import { Box, Typography, Button, Stack, useTheme, Paper } from '@mui/material';
import { useAuth0 } from '@auth0/auth0-react';
import { Plus, Save, RotateCcw, Layout, PieChart as PieIcon, TrendingUp, Grid, Eye, LogOut } from 'lucide-react';
import { useOutletContext } from 'react-router-dom';
import DashboardCanvas from '../components/DashboardCanvas';

const Dashboard = () => {
    const theme = useTheme();
    const { isPublished } = useOutletContext();
    const { logout } = useAuth0();

    const primaryColor = '#16DB65';

    const widgetLibrary = [
        { id: 'stats', name: 'Metric Box', icon: <TrendingUp size={20} />, type: 'stats' },
        { id: 'chart-line', name: 'Line Chart', icon: <Layout size={20} />, type: 'chart-line' },
        { id: 'chart-pie', name: 'Pie Chart', icon: <PieIcon size={20} />, type: 'chart-pie' },
    ];

    const handleSave = () => {
        console.log('Saving layout...');
        // Dispatch save event
        const event = new CustomEvent('save-layout');
        window.dispatchEvent(event);

        // Enter published mode
        window.dispatchEvent(new CustomEvent('dashboard-mode', { detail: { isPublished: true } }));
    };

    const handleLogout = () => {
        logout({ logoutParams: { returnTo: window.location.origin } });
    };

    return (
        <Box sx={{ p: isPublished ? 0 : 0 }}>
            {!isPublished && (
                <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 4, px: 2 }}>
                    <Box>
                        <Typography variant="h4" sx={{ fontWeight: 900, mb: 0.5, color: 'primary.main', textTransform: 'uppercase', letterSpacing: 1 }}>
                            Command Center
                        </Typography>
                        <Typography variant="body1" color="text.secondary">
                            Drag components onto the grid to architect your view.
                        </Typography>
                    </Box>
                    <Stack direction="row" spacing={2}>
                        <Button
                            variant="outlined"
                            startIcon={<LogOut size={18} />}
                            onClick={handleLogout}
                            sx={{ borderColor: 'rgba(22, 219, 101, 0.3)', color: 'text.secondary' }}
                        >
                            Logout
                        </Button>
                        <Button
                            variant="contained"
                            startIcon={<Save size={18} />}
                            onClick={handleSave}
                            sx={{
                                boxShadow: `0 0 15px rgba(22, 219, 101, 0.3)`,
                                '&:hover': { boxShadow: `0 0 25px rgba(22, 219, 101, 0.5)` }
                            }}
                        >
                            Save Dashboard
                        </Button>
                    </Stack>
                </Stack>
            )}

            <Box sx={{ display: 'flex', width: '100%' }}>
                {/* Main Canvas Area */}
                <Box sx={{
                    flexGrow: 1,
                    bgcolor: isPublished ? 'transparent' : 'rgba(10, 10, 10, 0.5)',
                    borderRadius: isPublished ? 0 : 5,
                    p: isPublished ? 0 : 2,
                    minHeight: isPublished ? '100vh' : '82vh',
                    border: isPublished ? 'none' : '1px solid',
                    borderColor: 'divider',
                    position: 'relative',
                    transition: 'all 0.3s ease'
                }}>
                    <DashboardCanvas isPublished={isPublished} />
                </Box>
            </Box>
        </Box>
    );
};

export default Dashboard;
