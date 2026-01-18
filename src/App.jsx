import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth0 } from '@auth0/auth0-react';
import Auth0ProviderWithHistory from './auth/Auth0ProviderWithHistory';
import DashboardLayout from './layouts/DashboardLayout';
import Dashboard from './pages/Dashboard';
import { Box, CircularProgress, Typography, Button, Stack, Paper, Grid } from '@mui/material';
import { ShieldCheck, Zap, Briefcase, Users } from 'lucide-react';

const ProtectedRoute = ({ children }) => {
    const { isAuthenticated, isLoading, loginWithRedirect } = useAuth0();

    React.useEffect(() => {
        const handleMouseMove = (e) => {
            const cards = document.getElementsByClassName("glass-card");
            for (const card of cards) {
                const rect = card.getBoundingClientRect(),
                    x = e.clientX - rect.left,
                    y = e.clientY - rect.top;

                card.style.setProperty("--mouse-x", `${x}px`);
                card.style.setProperty("--mouse-y", `${y}px`);
            }
        };

        window.addEventListener("mousemove", handleMouseMove);
        return () => window.removeEventListener("mousemove", handleMouseMove);
    }, []);

    // Emergency cleanup for potential stale state causing crashes
    React.useEffect(() => {
        const hasCleaned = sessionStorage.getItem('v8_cleanup');
        if (!hasCleaned) {
            console.log('Performing emergency state cleanup...');
            localStorage.removeItem('saassant-dashboard-layouts');
            localStorage.removeItem('saassant-dashboard-widgets');
            sessionStorage.setItem('v8_cleanup', 'true');
            // Force reload not needed as we just cleared for next load, causing re-render if we were using it, 
            // but this is App.jsx. DashboardCanvas reads on mount. 
            // To be safe, we might trigger a reload if we were stuck, but let's see if next render works.
        }
    }, []);

    if (isLoading) {
        return (
            <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
                <CircularProgress />
            </Box>
        );
    }

    if (!isAuthenticated) {
        return (
            <Box sx={{
                height: '100vh',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                bgcolor: '#000000',
                position: 'relative',
                overflow: 'hidden'
            }}>
                {/* Background Aesthetics */}
                <Box sx={{
                    position: 'absolute',
                    top: '-10%',
                    left: '-10%',
                    width: '60vw',
                    height: '60vw',
                    background: 'radial-gradient(circle, rgba(22, 219, 101, 0.05) 0%, transparent 70%)',
                    filter: 'blur(100px)',
                    zIndex: 0
                }} />

                <Paper elevation={0} className="glass-card" sx={{
                    position: 'relative',
                    zIndex: 1,
                    p: { xs: 4, md: 6 },
                    maxWidth: 440,
                    width: '90%',
                    bgcolor: 'rgba(5, 5, 5, 0.6)',
                    backdropFilter: 'blur(30px) saturate(180%)',
                    borderRadius: 10,
                    border: '1px solid rgba(22, 219, 101, 0.15)',
                    boxShadow: '0 8px 32px 0 rgba(0, 0, 0, 0.8)',
                    textAlign: 'center',
                    transition: 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
                    '&:hover': {
                        transform: 'translateY(-10px)',
                        borderColor: 'primary.main',
                        boxShadow: '0 0 40px rgba(22, 219, 101, 0.25)',
                    },
                    overflow: 'hidden'
                }}>
                    {/* Animated Radiance Overlay */}
                    <Box sx={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        right: 0,
                        bottom: 0,
                        background: 'radial-gradient(800px circle at var(--mouse-x) var(--mouse-y), rgba(22, 219, 101, 0.06), transparent 40%)',
                        pointerEvents: 'none',
                        zIndex: 0
                    }} />

                    <Box sx={{ position: 'relative', zIndex: 1 }}>
                        <Typography variant="h3" sx={{
                            fontWeight: 900,
                            fontSize: { xs: '2.5rem', md: '3.5rem' },
                            color: 'primary.main',
                            textTransform: 'uppercase',
                            letterSpacing: -1,
                            lineHeight: 1,
                            mb: 1,
                            textShadow: '0 0 30px rgba(22, 219, 101, 0.4)'
                        }}>
                            DASHBOARD
                        </Typography>
                        <Typography variant="subtitle2" sx={{
                            color: 'text.secondary',
                            fontWeight: 600,
                            letterSpacing: 3,
                            mb: 5,
                            textTransform: 'uppercase',
                            opacity: 0.5
                        }}>
                            Quantum AI Engine v4.0
                        </Typography>

                        <Stack spacing={2.5} sx={{ mb: 6 }}>
                            <Button
                                variant="contained"
                                size="large"
                                onClick={() => loginWithRedirect()}
                                sx={{
                                    py: 2.2,
                                    fontSize: '1.1rem',
                                    fontWeight: 800,
                                    borderRadius: 4,
                                    textTransform: 'none',
                                    bgcolor: 'primary.main',
                                    color: '#000',
                                    boxShadow: '0 10px 20px rgba(22, 219, 101, 0.15)',
                                    '&:hover': {
                                        transform: 'scale(1.02)',
                                        bgcolor: 'primary.light',
                                        boxShadow: '0 15px 30px rgba(22, 219, 101, 0.3)',
                                    },
                                }}
                            >
                                Login with Auth0
                            </Button>
                        </Stack>

                        {/* Bottom Icons Section */}
                        <Grid container spacing={2} sx={{ mt: 2, borderTop: '1px solid rgba(255,255,255,0.05)', pt: 4 }}>
                            {[
                                { icon: <ShieldCheck size={20} />, label: 'Secure', sub: 'End-to-End Encryption' },
                                { icon: <Zap size={20} />, label: 'Fast', sub: 'Low Latency Response' },
                                { icon: <Briefcase size={20} />, label: 'Pro', sub: 'Full Suite Tools' },
                                { icon: <Users size={20} />, label: 'Collab', sub: 'Multi-User Access' }
                            ].map((item, idx) => (
                                <Grid item xs={6} key={idx}>
                                    <Stack direction="row" spacing={1.5} alignItems="center" sx={{ textAlign: 'left' }}>
                                        <Box sx={{ color: 'primary.main', opacity: 0.8 }}>{item.icon}</Box>
                                        <Box>
                                            <Typography variant="caption" sx={{ fontWeight: 800, display: 'block', color: 'text.primary', fontSize: '0.7rem' }}>
                                                {item.label}
                                            </Typography>
                                            <Typography variant="caption" sx={{ display: 'block', color: 'text.secondary', fontSize: '0.6rem', opacity: 0.6 }}>
                                                {item.sub}
                                            </Typography>
                                        </Box>
                                    </Stack>
                                </Grid>
                            ))}
                        </Grid>
                    </Box>
                </Paper>
            </Box>
        );
    }

    return children;
};

function App() {
    return (
        <Auth0ProviderWithHistory>
            <Routes>
                <Route
                    path="/"
                    element={
                        <ProtectedRoute>
                            <DashboardLayout />
                        </ProtectedRoute>
                    }
                >
                    <Route index element={<Dashboard />} />
                </Route>
                <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
        </Auth0ProviderWithHistory>
    );
}

export default App;
