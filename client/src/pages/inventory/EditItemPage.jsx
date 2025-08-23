import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import { Container, Typography, CircularProgress, Alert } from '@mui/material';
import InventoryForm from '../../components/inventory/InventoryForm';
import { fetchInventoryItemById, updateInventoryItem } from '../../redux/slices/inventorySlice'; // to be created

const EditItemPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { itemId } = useParams();
  const {
    selectedItem,
    isLoading,
    error,
  } = useSelector((state) => state.inventory); // to be created

  useEffect(() => {
    dispatch(fetchInventoryItemById(itemId));
  }, [dispatch, itemId]);

  const handleSubmit = (itemData) => {
    dispatch(updateInventoryItem({ id: itemId, data: itemData })).then(() => {
      navigate('/inventory');
    });
  };

  if (isLoading) {
    return <CircularProgress />;
  }

  if (error) {
    return <Alert severity="error">{error.message || 'Could not fetch item data'}</Alert>;
  }

  return (
    <Container maxWidth="md">
      <Typography variant="h4" component="h1" gutterBottom>
        Edit Inventory Item
      </Typography>
      {selectedItem ? (
        <InventoryForm
          item={selectedItem}
          onSubmit={handleSubmit}
          isSubmitting={isLoading}
        />
      ) : (
        <Typography>Item not found.</Typography>
      )}
    </Container>
  );
};

export default EditItemPage;
