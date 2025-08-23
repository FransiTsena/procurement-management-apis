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
  TablePagination,
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import { fetchVendors, deleteVendor } from '../../redux/slices/vendorSlice';
import VendorList from '../../components/vendors/VendorList';
import DeleteVendorDialog from '../../components/vendors/DeleteVendorDialog';
import SearchToolbar from '../../components/shared/SearchToolbar';

const VendorsPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { vendors, isLoading, error } = useSelector((state) => state.vendors);

  const [openDeleteDialog, setOpenDeleteDialog] = useState(false);
  const [selectedVendor, setSelectedVendor] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  useEffect(() => {
    dispatch(fetchVendors());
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
      dispatch(deleteVendor(selectedVendor._id));
      setOpenDeleteDialog(false);
      setSelectedVendor(null);
    }
  };

  const handleSearchChange = (event) => {
    setSearchQuery(event.target.value);
    setPage(0);
  };

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const filteredVendors = (vendors || []).filter((vendor) =>
    vendor.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const paginatedVendors = filteredVendors.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage);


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
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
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
      <SearchToolbar searchQuery={searchQuery} onSearchChange={handleSearchChange} placeholder="Search by vendor name..." />
      <VendorList vendors={paginatedVendors} onEdit={handleEdit} onDelete={handleDeleteClick} />
      <TablePagination
        component="div"
        count={filteredVendors.length}
        page={page}
        onPageChange={handleChangePage}
        rowsPerPage={rowsPerPage}
        onRowsPerPageChange={handleChangeRowsPerPage}
      />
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
