import { Card, CardContent, Grid, Typography, Chip } from '@mui/material';
import { useNavigate } from 'react-router';

const mockActivities = [
    {
        id: '1',
        type: 'RUNNING',
        duration: 45,
        caloriesBurned: 420,
        createdAt: '2026-07-14T08:00:00'
    },
    {
        id: '2',
        type: 'CYCLING',
        duration: 60,
        caloriesBurned: 550,
        createdAt: '2026-07-13T07:30:00'
    },
    {
        id: '3',
        type: 'WALKING',
        duration: 30,
        caloriesBurned: 180,
        createdAt: '2026-07-12T18:00:00'
    },
    {
        id: '4',
        type: 'RUNNING',
        duration: 50,
        caloriesBurned: 480,
        createdAt: '2026-07-11T07:00:00'
    },
    {
        id: '5',
        type: 'CYCLING',
        duration: 90,
        caloriesBurned: 750,
        createdAt: '2026-07-10T06:30:00'
    },
    {
        id: '6',
        type: 'WALKING',
        duration: 45,
        caloriesBurned: 220,
        createdAt: '2026-07-09T19:00:00'
    }
];

const typeColors = {
    RUNNING: '#FF6584',
    WALKING: '#6C63FF',
    CYCLING: '#00C896',
};

const ActivityList = () => {
    const navigate = useNavigate();

    return (
        <Grid container spacing={2} sx={{ mt: 1 }}>
            {mockActivities.map((activity) => {
                const color = typeColors[activity.type] || '#6C63FF';
                return (
                    <Grid item xs={12} sm={6} md={4} key={activity.id}>
                        <Card
                            onClick={() => navigate(`/activities/${activity.id}`)}
                            sx={{
                                cursor: 'pointer',
                                background: 'rgba(255,255,255,0.03)',
                                border: `1px solid ${color}30`,
                                borderRadius: '16px',
                                transition: 'all 0.3s ease',
                                '&:hover': {
                                    transform: 'translateY(-4px)',
                                    boxShadow: `0 12px 30px ${color}25`,
                                    border: `1px solid ${color}60`,
                                }
                            }}>
                            <CardContent sx={{ p: 2.5 }}>
                                <Chip
                                    label={activity.type}
                                    size='small'
                                    sx={{
                                        background: `${color}20`,
                                        color: color,
                                        fontWeight: 700,
                                        border: `1px solid ${color}40`,
                                        mb: 2,
                                        fontSize: '0.75rem'
                                    }}
                                />
                                <Typography variant='body2' color='text.secondary' sx={{ mb: 0.5 }}>
                                    ⏱ {activity.duration} mins
                                </Typography>
                                <Typography variant='body2' color='text.secondary' sx={{ mb: 1 }}>
                                    🔥 {activity.caloriesBurned} cal
                                </Typography>
                                <Typography variant='caption' color='text.disabled'>
                                    {new Date(activity.createdAt).toLocaleDateString('en-US', {
                                        month: 'short',
                                        day: 'numeric',
                                        year: 'numeric'
                                    })}
                                </Typography>
                            </CardContent>
                        </Card>
                    </Grid>
                );
            })}
        </Grid>
    );
};

export default ActivityList;