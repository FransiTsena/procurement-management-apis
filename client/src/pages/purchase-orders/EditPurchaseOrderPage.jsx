import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import { Container, Typography, CircularProgress, Alert } from '@mui/material';
import PurchaseOrderForm from '../../components/purchase-orders/PurchaseOrderForm';
import { fetchPurchaseOrderById, updatePurchaseOrder } from '../../redux/slices/purchaseOrderSlice'; // to be created

const EditPurchaseOrderPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { poId } = useParams();
  const {
    selectedPO,
    isLoading,
    error,
  } = useSelector((state) => state.purchaseOrders); // to be created

  useEffect(() => {
    // dispatch(fetchPurchaseOrderById(poId));
    console.log('Fetching PO by ID:', poId);
  }, [dispatch, poId]);

  const handleSubmit = (poData) => {
    // dispatch(updatePurchaseOrder({ id: poId, data: poData })).then(() => {
    //   navigate('/purchase-orders');
    // });
    console.log('Updating PO:', poId, poData);
    navigate('/purchase-orders');
  };

  if (isLoading) {
    return <CircularProgress />;
  }

  if (error) {
    return <Alert severity="error">{error.message || 'Could not fetch PO data'}</Alert>;
  }

  return (
    <Container maxWidth="md">
      <Typography variant="h4" component="h1" gutterBottom>
        Edit Purchase Order
      </Typography>
      {selectedPO ? (
        <PurchaseOrderForm
          po={selectedPO}
          onSubmit={handleSubmit}
          isSubmitting={isLoading}
        />
      ) : (
        <Typography>Purchase Order not found.</Typography>
      )}
    </Container>
  );
};

export default EditPurchaseOrderPage;
