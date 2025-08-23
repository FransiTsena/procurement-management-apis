import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { Container, Typography } from '@mui/material';
import InventoryForm from '../../components/inventory/InventoryForm';
import { addInventoryItem } from '../../redux/slices/inventorySlice'; // to be created

const AddItemPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { isLoading } = useSelector((state) => state.inventory); // to be created

  const handleSubmit = (itemData) => {
    dispatch(addInventoryItem(itemData)).then(() => {
      navigate('/inventory');
    });
  };

  return (
    <Container maxWidth="md">
      <Typography variant="h4" component="h1" gutterBottom>
        Add Inventory Item
      </Typography>
      <InventoryForm onSubmit={handleSubmit} isSubmitting={isLoading} />
    </Container>
  );
};

export default AddItemPage;
