import {
    Grid,
    Card,
    CardContent,
    Typography,
    Box,
} from "@mui/material";

const dashboardStats = [
    { title: "Total Users", value: 120 },
    { title: "Total Forms", value: 35 },
    { title: "Total Submissions", value: 450 },
    { title: "Active Roles", value: 5 },
];

function DashboardPage() {
    return (
        <Box>
            <Typography
                variant="h4"
                sx={{ fontWeight: 700, mb: 3 }}
            >
                Dashboard
            </Typography>

            <Grid container spacing={3}>
                {dashboardStats.map((stat) => (
                    <Grid key={stat.title} size={{ xs: 12, sm: 6, md: 3 }}>
                        <Card elevation={2}>
                            <CardContent>
                                <Typography color="text.secondary">
                                    {stat.title}
                                </Typography>

                                <Typography
                                    variant="h4"
                                    sx={{ fontWeight: 700, mt: 1 }}
                                >
                                    {stat.value}
                                </Typography>
                                {stat.value}
                        </CardContent>
                    </Card>
      </Grid>
    ))}
        </Grid>
</Box >

);
}

export default DashboardPage;