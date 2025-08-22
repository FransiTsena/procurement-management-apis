import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { Container, Typography } from '@mui/material';
import PurchaseOrderForm from '../../components/purchase-orders/PurchaseOrderForm';
import { addPurchaseOrder } from '../../redux/slices/purchaseOrderSlice'; // to be created

const AddPurchaseOrderPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { isLoading } = useSelector((state) => state.purchaseOrders); // to be created

  const handleSubmit = (poData) => {
    // dispatch(addPurchaseOrder(poData)).then(() => {
    //   navigate('/purchase-orders');
    // });
    console.log('Adding purchase order:', poData);
    navigate('/purchase-orders');
  };

  return (
    <Container maxWidth="md">
      <Typography variant="h4" component="h1" gutterBottom>
        Add Purchase Order
      </Typography>
      <PurchaseOrderForm onSubmit={handleSubmit} isSubmitting={isLoading} />
    </Container>
  );
};

export default AddPurchaseOrderPage;
