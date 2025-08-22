import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import { Container, Typography, CircularProgress, Alert } from '@mui/material';
import VendorForm from '../../components/vendors/VendorForm';
import { fetchVendorById, updateVendor } from '../../redux/slices/vendorSlice'; // to be created

const EditVendorPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { vendorId } = useParams();
  const {
    selectedVendor,
    isLoading,
    error,
  } = useSelector((state) => state.vendors); // to be created

  useEffect(() => {
    // dispatch(fetchVendorById(vendorId));
    console.log('Fetching vendor by ID:', vendorId);
  }, [dispatch, vendorId]);

  const handleSubmit = (vendorData) => {
    // dispatch(updateVendor({ id: vendorId, data: vendorData })).then(() => {
    //   navigate('/vendors');
    // });
    console.log('Updating vendor:', vendorId, vendorData);
    navigate('/vendors');
  };

  if (isLoading) {
    return <CircularProgress />;
  }

  if (error) {
    return <Alert severity="error">{error.message || 'Could not fetch vendor data'}</Alert>;
  }

  return (
    <Container maxWidth="md">
      <Typography variant="h4" component="h1" gutterBottom>
        Edit Vendor
      </Typography>
      {selectedVendor ? (
        <VendorForm
          vendor={selectedVendor}
          onSubmit={handleSubmit}
          isSubmitting={isLoading}
        />
      ) : (
        <Typography>Vendor not found.</Typography>
      )}
    </Container>
  );
};

export default EditVendorPage;
