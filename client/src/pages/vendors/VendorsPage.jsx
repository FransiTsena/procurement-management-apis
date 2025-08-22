import { useEffect, useState } from 'react';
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
import { fetchVendors, deleteVendor } from '../../redux/slices/vendorSlice'; // to be created
import VendorList from '../../components/vendors/VendorList';
import DeleteVendorDialog from '../../components/vendors/DeleteVendorDialog';

const VendorsPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { vendors, isLoading, error } = useSelector((state) => state.vendors); // to be created

  const [openDeleteDialog, setOpenDeleteDialog] = useState(false);
  const [selectedVendor, setSelectedVendor] = useState(null);

  useEffect(() => {
    // dispatch(fetchVendors());
    console.log('Fetching vendors...');
  }, [dispatch]);

  const handleEdit = (vendor) => {
    navigate(`/vendors/edit/${vendor._id}`);
  };

  const handleDeleteClick = (vendor) => {
    setSelectedVendor(vendor);
    setOpenDeleteDialog(true);
  };

  const handleDeleteConfirm = () => {
    if (selectedVendor) {
      // dispatch(deleteVendor(selectedVendor._id));
      console.log('Deleting vendor:', selectedVendor._id);
      setOpenDeleteDialog(false);
      setSelectedVendor(null);
    }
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
          Error fetching vendors: {error.message || 'An unexpected error occurred.'}
        </Alert>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg">
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
        <Typography variant="h4" component="h1">
          Vendors
        </Typography>
        <Button
          variant="contained"
          color="primary"
          startIcon={<AddIcon />}
          component={RouterLink}
          to="/vendors/add"
        >
          Add Vendor
        </Button>
      </Box>
      <VendorList vendors={vendors || []} onEdit={handleEdit} onDelete={handleDeleteClick} />
      <DeleteVendorDialog
        open={openDeleteDialog}
        onClose={() => setOpenDeleteDialog(false)}
        onConfirm={handleDeleteConfirm}
        vendorName={selectedVendor?.name}
      />
    </Container>
  );
};

export default VendorsPage;
