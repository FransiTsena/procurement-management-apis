import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { Container, Typography } from '@mui/material';
import VendorForm from '../../components/vendors/VendorForm';
import { addVendor } from '../../redux/slices/vendorSlice'; // to be created

const AddVendorPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { isLoading } = useSelector((state) => state.vendors); // to be created

  const handleSubmit = (vendorData) => {
    // dispatch(addVendor(vendorData)).then(() => {
    //   navigate('/vendors');
    // });
    console.log('Adding vendor:', vendorData);
    navigate('/vendors');
  };

  return (
    <Container maxWidth="md">
      <Typography variant="h4" component="h1" gutterBottom>
        Add Vendor
      </Typography>
      <VendorForm onSubmit={handleSubmit} isSubmitting={isLoading} />
    </Container>
  );
};

export default AddVendorPage;
