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
import { fetchPurchaseOrders } from '../../redux/slices/purchaseOrderSlice';
import PurchaseOrderList from '../../components/purchase-orders/PurchaseOrderList';
import SearchToolbar from '../../components/shared/SearchToolbar';

const PurchaseOrdersPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { purchaseOrders, isLoading, error } = useSelector((state) => state.purchaseOrders);

  const [searchQuery, setSearchQuery] = useState('');
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  useEffect(() => {
    dispatch(fetchPurchaseOrders());
  }, [dispatch]);

  const handleView = (po) => {
    navigate(`/purchase-orders/view/${po._id}`);
  };

  const handleEdit = (po) => {
    navigate(`/purchase-orders/edit/${po._id}`);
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

  const filteredPOs = (purchaseOrders || []).filter((po) =>
    po.poNumber.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const paginatedPOs = filteredPOs.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage);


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
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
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
      <SearchToolbar searchQuery={searchQuery} onSearchChange={handleSearchChange} placeholder="Search by PO number..." />
      <PurchaseOrderList
        purchaseOrders={paginatedPOs}
        onView={handleView}
        onEdit={handleEdit}
      />
      <TablePagination
        component="div"
        count={filteredPOs.length}
        page={page}
        onPageChange={handleChangePage}
        rowsPerPage={rowsPerPage}
        onRowsPerPageChange={handleChangeRowsPerPage}
      />
    </Container>
  );
};

export default PurchaseOrdersPage;
