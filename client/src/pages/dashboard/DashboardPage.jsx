import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Box, Container, Grid, Typography, CircularProgress, Alert } from '@mui/material';
import { fetchDashboardData } from '../../redux/slices/dashboardSlice';
import StatCard from '../../components/dashboard/StatCard';
import ProcurementChart from '../../components/dashboard/ProcurementChart';
import RecentActivity from '../../components/dashboard/RecentActivity';

// Icons
import PeopleIcon from '@mui/icons-material/People';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import ApprovalIcon from '@mui/icons-material/Approval';
import InventoryIcon from '@mui/icons-material/Inventory';

const DashboardPage = () => {
  const dispatch = useDispatch();
  const { stats, isLoading, error } = useSelector((state) => state.dashboard);

  useEffect(() => {
    // dispatch(fetchDashboardData()); // Still commented out as we don't have a backend
    console.log('Fetching dashboard data...');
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
      <Grid container spacing={3}>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard title="Total Vendors" value={stats.totalVendors || 12} icon={<PeopleIcon />} />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard title="Purchase Orders" value={stats.purchaseOrders || 42} icon={<ShoppingCartIcon />} />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard title="Pending Approvals" value={stats.pendingApprovals || 5} icon={<ApprovalIcon />} />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard title="Inventory Items" value={stats.stockLevels || 123} icon={<InventoryIcon />} />
        </Grid>
        <Grid item xs={12} lg={8}>
          <ProcurementChart />
        </Grid>
        <Grid item xs={12} lg={4}>
          <RecentActivity />
        </Grid>
      </Grid>
    </Container>
  );
};

export default DashboardPage;
