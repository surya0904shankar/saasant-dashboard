import React, { useState } from 'react';
import { Outlet, useNavigate } from 'react-router-dom';
import { useAuth0 } from '@auth0/auth0-react';
import {
    Box,
    Drawer,
    AppBar,
    Toolbar,
    List,
    Typography,
    Divider,
    IconButton,
    ListItem,
    ListItemButton,
    ListItemIcon,
    ListItemText,
    Avatar,
    Menu,
    MenuItem,
    Tooltip,
    Button,
    Stack,
} from '@mui/material';
import {
    Menu as MenuIcon,
    ChevronLeft as ChevronLeftIcon,
    LayoutDashboard as DashboardIcon,
    BarChart3 as BarChartIcon,
    Settings as SettingsIcon,
    LogOut as LogOutIcon,
    User as UserIcon,
    TrendingUp,
    Layout,
    BarChart2,
    PieChart as PieIcon,
} from 'lucide-react';

const drawerWidth = 260;

const DashboardLayout = () => {
    const [open, setOpen] = useState(true);
    const [isPublished, setIsPublished] = useState(false);
    const [anchorEl, setAnchorEl] = useState(null);
    const { user, logout } = useAuth0();
    const navigate = useNavigate();

    React.useEffect(() => {
        const handleModeChange = (e) => {
            setIsPublished(e.detail.isPublished);
            if (e.detail.isPublished) setOpen(false);
        };
        window.addEventListener('dashboard-mode', handleModeChange);
        return () => window.removeEventListener('dashboard-mode', handleModeChange);
    }, []);

    const handleDrawerToggle = () => {
        setOpen(!open);
    };

    const handleProfileMenuOpen = (event) => {
        setAnchorEl(event.currentTarget);
    };

    const handleProfileMenuClose = () => {
        setAnchorEl(null);
    };

    const handleLogout = () => {
        logout({ logoutParams: { returnTo: window.location.origin } });
    };

    const menuItems = [
        { text: 'My Dashboard', icon: <DashboardIcon size={20} />, path: '/' },
    ];

    return (
        <Box sx={{ display: 'flex', minHeight: '100vh', bgcolor: 'background.default' }}>
            <AppBar
                position="fixed"
                sx={{
                    zIndex: (theme) => theme.zIndex.drawer + 1,
                    transition: (theme) =>
                        theme.transitions.create(['width', 'margin'], {
                            easing: theme.transitions.easing.sharp,
                            duration: theme.transitions.duration.leavingScreen,
                        }),
                    bgcolor: 'background.paper',
                    color: 'text.primary',
                    boxShadow: 'none',
                    borderBottom: '1px solid',
                    borderColor: 'divider',
                    display: isPublished ? 'none' : 'flex',
                    ...(open && {
                        marginLeft: drawerWidth,
                        width: `calc(100% - ${drawerWidth}px)`,
                        transition: (theme) =>
                            theme.transitions.create(['width', 'margin'], {
                                easing: theme.transitions.easing.sharp,
                                duration: theme.transitions.duration.enteringScreen,
                            }),
                    }),
                }}
            >
                <Toolbar sx={{ justifyContent: 'space-between' }}>
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                        <IconButton
                            color="inherit"
                            aria-label="open drawer"
                            onClick={handleDrawerToggle}
                            edge="start"
                            sx={{ marginRight: 2 }}
                        >
                            <MenuIcon size={20} />
                        </IconButton>
                        <Typography variant="h6" noWrap component="div" sx={{ fontWeight: 900, letterSpacing: 1, textTransform: 'uppercase' }}>
                            SaasSant
                        </Typography>
                    </Box>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                        <Tooltip title="Profile settings">
                            <IconButton onClick={handleProfileMenuOpen} sx={{ p: 0, border: '2px solid', borderColor: 'primary.main' }}>
                                <Avatar alt={user?.name} src={user?.picture} sx={{ width: 32, height: 32 }} />
                            </IconButton>
                        </Tooltip>
                        <Menu
                            anchorEl={anchorEl}
                            open={Boolean(anchorEl)}
                            onClose={handleProfileMenuClose}
                            transformOrigin={{ horizontal: 'right', vertical: 'top' }}
                            anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
                            PaperProps={{
                                sx: { width: 200, mt: 1.5, borderRadius: 2, boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }
                            }}
                        >
                            <Box sx={{ px: 2, py: 1.5 }}>
                                <Typography variant="subtitle2" noWrap>{user?.name}</Typography>
                                <Typography variant="caption" color="text.secondary" noWrap>{user?.email}</Typography>
                            </Box>
                        </Menu>
                    </Box>
                </Toolbar>
            </AppBar>
            <Drawer
                variant="permanent"
                open={open}
                sx={{
                    width: isPublished ? 0 : (open ? drawerWidth : 70),
                    display: isPublished ? 'none' : 'block',
                    flexShrink: 0,
                    whiteSpace: 'nowrap',
                    boxSizing: 'border-box',
                    '& .MuiDrawer-paper': {
                        width: open ? drawerWidth : 70,
                        transition: (theme) =>
                            theme.transitions.create('width', {
                                easing: theme.transitions.easing.sharp,
                                duration: theme.transitions.duration.enteringScreen,
                            }),
                        overflowX: 'hidden',
                        borderRight: '1px solid',
                        borderColor: 'divider',
                        bgcolor: 'background.paper',
                    },
                }}
            >
                <Toolbar />
                <Box sx={{ overflow: 'auto', mt: 2, height: '100%', px: 1.5 }}>
                    <Typography variant="overline" sx={{ px: 2.5, mb: 1, display: 'block', fontWeight: 800, color: 'text.secondary', letterSpacing: 2, opacity: 0.6 }}>Navigation</Typography>
                    <List sx={{ mb: 4 }}>
                        {menuItems.map((item) => (
                            <ListItem key={item.text} disablePadding sx={{ display: 'block', mb: 0.5 }}>
                                <ListItemButton
                                    onClick={() => navigate(item.path)}
                                    sx={{
                                        minHeight: 48,
                                        justifyContent: open ? 'initial' : 'center',
                                        px: 2.5,
                                        borderRadius: 2,
                                        bgcolor: window.location.pathname === item.path ? 'rgba(22, 219, 101, 0.08)' : 'transparent',
                                        color: window.location.pathname === item.path ? 'primary.main' : 'inherit',
                                        '&:hover': { bgcolor: 'rgba(22, 219, 101, 0.12)' },
                                    }}
                                    selected={window.location.pathname === item.path}
                                >
                                    <ListItemIcon
                                        sx={{
                                            minWidth: 0,
                                            mr: open ? 2 : 'auto',
                                            justifyContent: 'center',
                                            color: 'inherit',
                                        }}
                                    >
                                        {item.icon}
                                    </ListItemIcon>
                                    <ListItemText
                                        primary={item.text}
                                        sx={{
                                            opacity: open ? 1 : 0,
                                            '& .MuiTypography-root': {
                                                fontWeight: window.location.pathname === item.path ? 700 : 500,
                                                fontSize: '0.9rem'
                                            }
                                        }}
                                    />
                                </ListItemButton>
                            </ListItem>
                        ))}
                    </List>

                    {!isPublished && (
                        <Box sx={{ mt: 2 }}>
                            <Typography variant="overline" sx={{ px: 2.5, mb: 2, display: 'block', fontWeight: 800, color: 'primary.main', letterSpacing: 2, opacity: 0.8 }}>Library</Typography>
                            <Stack spacing={1} sx={{ mb: 2 }}>
                                {[
                                    { id: 'stats', name: 'Metric Box', icon: <TrendingUp size={18} />, type: 'stats' },
                                    { id: 'chart-line', name: 'Line Chart', icon: <Layout size={18} />, type: 'chart-line' },
                                    { id: 'chart-pie', name: 'Pie Chart', icon: <PieIcon size={18} />, type: 'chart-pie' },
                                ].map((item) => (
                                    <Box
                                        key={item.id}
                                        draggable
                                        onDragStart={(e) => {
                                            e.dataTransfer.setData('text/plain', JSON.stringify({ type: item.type, name: item.name }));
                                        }}
                                        sx={{
                                            p: 1.5,
                                            borderRadius: 2,
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: open ? 2 : 0,
                                            justifyContent: open ? 'flex-start' : 'center',
                                            cursor: 'grab',
                                            transition: 'all 0.2s',
                                            bgcolor: 'rgba(255,255,255,0.02)',
                                            border: '1px solid transparent',
                                            '&:hover': {
                                                bgcolor: 'rgba(22, 219, 101, 0.05)',
                                                borderColor: 'rgba(22, 219, 101, 0.2)',
                                                transform: open ? 'translateX(4px)' : 'none'
                                            },
                                            '&:active': { cursor: 'grabbing' }
                                        }}
                                    >
                                        <Box sx={{ color: 'primary.main', display: 'flex' }}>{item.icon}</Box>
                                        {open && <Typography variant="body2" sx={{ fontWeight: 600, fontSize: '0.85rem' }}>{item.name}</Typography>}
                                    </Box>
                                ))}
                            </Stack>
                            <Box sx={{
                                mt: 2,
                                p: 2,
                                bgcolor: 'rgba(22, 219, 101, 0.03)',
                                borderRadius: 2,
                                border: '1px dashed',
                                borderColor: 'rgba(22, 219, 101, 0.2)',
                                display: open ? 'block' : 'none',
                                mx: 1 // Add margin to contain it better
                            }}>
                                <Typography variant="caption" color="text.secondary" sx={{ fontSize: '0.7rem', lineHeight: 1.3, display: 'block', wordBreak: 'break-word', whiteSpace: 'normal' }}>
                                    Tip: Drag items onto the grid to architect your view.
                                </Typography>
                            </Box>
                        </Box>
                    )}
                </Box>
            </Drawer>
            <Box component="main" sx={{
                flexGrow: 1,
                p: isPublished ? 0 : 3,
                pt: isPublished ? 0 : 10,
                width: '100%',
                bgcolor: 'background.default',
                minHeight: '100vh'
            }}>
                <Outlet context={{ isPublished }} />

                {isPublished && (
                    <Button
                        variant="contained"
                        onClick={() => window.dispatchEvent(new CustomEvent('dashboard-mode', { detail: { isPublished: false } }))}
                        sx={{
                            position: 'fixed',
                            bottom: 20,
                            right: 20,
                            zIndex: 9999,
                            bgcolor: 'rgba(22, 219, 101, 0.1)',
                            color: 'primary.main',
                            backdropFilter: 'blur(10px)',
                            border: '1px solid',
                            borderColor: 'primary.main',
                            '&:hover': { bgcolor: 'rgba(22, 219, 101, 0.2)' }
                        }}
                    >
                        Exit Preview
                    </Button>
                )}
            </Box>
        </Box>
    );
};

export default DashboardLayout;
