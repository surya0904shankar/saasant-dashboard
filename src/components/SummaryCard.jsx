import React from 'react';
import { Box, Typography, Stack } from '@mui/material';
import { TrendingUp, TrendingDown, Settings2, MoreVertical } from 'lucide-react';
import { IconButton, Paper, Menu, MenuItem, Divider } from '@mui/material';

const SummaryCard = ({ title, value, change, color, dataKey, onDataSelect, isPublished }) => {
    const [anchorEl, setAnchorEl] = React.useState(null);
    const isPositive = change.startsWith('+');

    const handleOpen = (event) => setAnchorEl(event.currentTarget);
    const handleClose = () => setAnchorEl(null);

    const handleSelect = (key) => {
        onDataSelect(key);
        handleClose();
    };

    return (
        <Box sx={{ p: 3, width: '100%', height: '100%', display: 'flex', flexDirection: 'column', position: 'relative' }}>
            <Stack direction="row" justifyContent="space-between" alignItems="flex-start">
                <Typography variant="subtitle2" color="text.secondary" sx={{ fontWeight: 800, textTransform: 'uppercase', letterSpacing: 1 }}>
                    {title}
                </Typography>
                {!isPublished && (
                    <IconButton size="small" onClick={handleOpen} sx={{ mt: -1, color: 'text.secondary' }}>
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
                <Typography variant="overline" sx={{ px: 2, py: 1, display: 'block', color: 'primary.main', fontWeight: 800 }}>Select Metric</Typography>
                <MenuItem onClick={() => handleSelect('revenue')} sx={{ fontSize: '0.8rem', color: dataKey === 'revenue' ? 'primary.main' : 'inherit' }}>Total Revenue</MenuItem>
                <MenuItem onClick={() => handleSelect('users')} sx={{ fontSize: '0.8rem', color: dataKey === 'users' ? 'primary.main' : 'inherit' }}>Active Users</MenuItem>
                <MenuItem onClick={() => handleSelect('profits')} sx={{ fontSize: '0.8rem', color: dataKey === 'profits' ? 'primary.main' : 'inherit' }}>Net Profits</MenuItem>
                <MenuItem onClick={() => handleSelect('conversions')} sx={{ fontSize: '0.8rem', color: dataKey === 'conversions' ? 'primary.main' : 'inherit' }}>Conversion Rate</MenuItem>
                <MenuItem onClick={() => handleSelect('sessions')} sx={{ fontSize: '0.8rem', color: dataKey === 'sessions' ? 'primary.main' : 'inherit' }}>Total Sessions</MenuItem>
                <MenuItem onClick={() => handleSelect('avg_order_value')} sx={{ fontSize: '0.8rem', color: dataKey === 'avg_order_value' ? 'primary.main' : 'inherit' }}>Avg Order Value</MenuItem>
                <MenuItem onClick={() => handleSelect('revenue_per_user')} sx={{ fontSize: '0.8rem', color: dataKey === 'revenue_per_user' ? 'primary.main' : 'inherit' }}>Rev per User</MenuItem>
                <MenuItem onClick={() => handleSelect('repeat_purchase_rate')} sx={{ fontSize: '0.8rem', color: dataKey === 'repeat_purchase_rate' ? 'primary.main' : 'inherit' }}>Repeat Rate</MenuItem>
                <MenuItem onClick={() => handleSelect('customer_lifetime_value')} sx={{ fontSize: '0.8rem', color: dataKey === 'customer_lifetime_value' ? 'primary.main' : 'inherit' }}>Cust LTV</MenuItem>
                <MenuItem onClick={() => handleSelect('retention')} sx={{ fontSize: '0.8rem', color: dataKey === 'retention' ? 'primary.main' : 'inherit' }}>Retention Rate</MenuItem>
                <MenuItem onClick={() => handleSelect('churn')} sx={{ fontSize: '0.8rem', color: dataKey === 'churn' ? 'primary.main' : 'inherit' }}>Churn Rate</MenuItem>
                <MenuItem onClick={() => handleSelect('new_users')} sx={{ fontSize: '0.8rem', color: dataKey === 'new_users' ? 'primary.main' : 'inherit' }}>New Users</MenuItem>
                <MenuItem onClick={() => handleSelect('returning_users')} sx={{ fontSize: '0.8rem', color: dataKey === 'returning_users' ? 'primary.main' : 'inherit' }}>Returning Users</MenuItem>
                <MenuItem onClick={() => handleSelect('staff')} sx={{ fontSize: '0.8rem', color: dataKey === 'staff' ? 'primary.main' : 'inherit' }}>Staff Count</MenuItem>
                <Divider sx={{ my: 1 }} />
                <MenuItem onClick={handleClose} sx={{ fontSize: '0.8rem', color: 'error.main' }}>Close</MenuItem>
            </Menu>
            <Stack direction="row" alignItems="baseline" spacing={1} sx={{ mt: 1 }}>
                <Typography variant="h3" sx={{
                    fontWeight: 900,
                    color: color,
                    textShadow: `0 0 15px ${color}44`,
                    fontFamily: 'monospace'
                }}>
                    {value}
                </Typography>
                <Stack direction="row" alignItems="center" spacing={0.5} sx={{ color: isPositive ? 'success.main' : 'error.main' }}>
                    {isPositive ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
                    <Typography variant="caption" sx={{ fontWeight: 700 }}>
                        {change}
                    </Typography>
                </Stack>
            </Stack>
            <Box sx={{
                width: '100%',
                height: 2,
                bgcolor: 'rgba(255,255,255,0.05)',
                borderRadius: 2,
                mt: 'auto',
                overflow: 'hidden'
            }}>
                <Box sx={{
                    width: '70%',
                    height: '100%',
                    bgcolor: color,
                    boxShadow: `0 0 10px ${color}`
                }} />
            </Box>
        </Box>
    );
};

export default SummaryCard;
