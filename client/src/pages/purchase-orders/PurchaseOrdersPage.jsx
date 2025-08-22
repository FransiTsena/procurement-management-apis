import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link as RouterLink, useNavigate } from 'react-router-dom';
import {
  Box,
  Button,
  Container,
  Typography,
  CircularProgress,
  Alert,
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import { fetchPurchaseOrders } from '../../redux/slices/purchaseOrderSlice'; // to be created
import PurchaseOrderList from '../../components/purchase-orders/PurchaseOrderList';

const PurchaseOrdersPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { purchaseOrders, isLoading, error } = useSelector((state) => state.purchaseOrders); // to be created

  useEffect(() => {
    // dispatch(fetchPurchaseOrders());
    console.log('Fetching purchase orders...');
  }, [dispatch]);

  const handleView = (po) => {
    navigate(`/purchase-orders/view/${po._id}`);
  };

  const handleEdit = (po) => {
    navigate(`/purchase-orders/edit/${po._id}`);
  };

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
          Error fetching purchase orders: {error.message || 'An unexpected error occurred.'}
        </Alert>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg">
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
        <Typography variant="h4" component="h1">
          Purchase Orders
        </Typography>
        <Button
          variant="contained"
          color="primary"
          startIcon={<AddIcon />}
          component={RouterLink}
          to="/purchase-orders/add"
        >
          Add PO
        </Button>
      </Box>
      <PurchaseOrderList
        purchaseOrders={purchaseOrders || []}
        onView={handleView}
        onEdit={handleEdit}
      />
    </Container>
  );
};

export default PurchaseOrdersPage;
