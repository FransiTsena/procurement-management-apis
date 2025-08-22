import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Box, Container, Grid, Typography, CircularProgress, Alert } from '@mui/material';
import { fetchDashboardData } from '../../redux/slices/dashboardSlice';
import StatCard from '../../components/dashboard/StatCard';
import ProcurementChart from '../../components/dashboard/ProcurementChart';

// Icons
import PeopleIcon from '@mui/icons-material/People';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import ApprovalIcon from '@mui/icons-material/Approval';
import InventoryIcon from '@mui/icons-material/Inventory';

const DashboardPage = () => {
  const dispatch = useDispatch();
  const { stats, isLoading, error } = useSelector((state) => state.dashboard);

  useEffect(() => {
    dispatch(fetchDashboardData());
  }, [dispatch]);

  if (isLoading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100%' }}>
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    return (
      <Container>
        <Alert severity="error">
          Error fetching dashboard data: {error.message || 'An unexpected error occurred.'}
        </Alert>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg">
      <Typography variant="h4" component="h1" gutterBottom sx={{ mb: 4 }}>
        Dashboard
      </Typography>
      <Grid container spacing={3}>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard title="Total Vendors" value={stats.totalVendors} icon={<PeopleIcon />} />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard title="Purchase Orders" value={stats.purchaseOrders} icon={<ShoppingCartIcon />} />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard title="Pending Approvals" value={stats.pendingApprovals} icon={<ApprovalIcon />} />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard title="Inventory Levels" value={stats.stockLevels} icon={<InventoryIcon />} />
        </Grid>
        <Grid item xs={12}>
          <ProcurementChart />
        </Grid>
      </Grid>
    </Container>
  );
};

export default DashboardPage;
