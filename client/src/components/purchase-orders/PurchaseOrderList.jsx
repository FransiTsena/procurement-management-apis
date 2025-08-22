import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  IconButton,
  Tooltip,
  Chip,
} from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import VisibilityIcon from '@mui/icons-material/Visibility';
import PropTypes from 'prop-types';

const getStatusChipColor = (status) => {
  switch (status) {
    case 'Pending':
      return 'warning';
    case 'Approved':
      return 'success';
    case 'Rejected':
      return 'error';
    default:
      return 'default';
  }
};

const PurchaseOrderList = ({ purchaseOrders, onView, onEdit }) => {
  return (
    <TableContainer component={Paper}>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>PO Number</TableCell>
            <TableCell>Vendor</TableCell>
            <TableCell>Status</TableCell>
            <TableCell>Total Amount</TableCell>
            <TableCell align="right">Actions</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {purchaseOrders.map((po) => (
            <TableRow key={po._id}>
              <TableCell>{po.poNumber}</TableCell>
              <TableCell>{po.vendor.name}</TableCell>
              <TableCell>
                <Chip label={po.status} color={getStatusChipColor(po.status)} size="small" />
              </TableCell>
              <TableCell>${po.totalAmount.toFixed(2)}</TableCell>
              <TableCell align="right">
                <Tooltip title="View Details">
                  <IconButton onClick={() => onView(po)}>
                    <VisibilityIcon />
                  </IconButton>
                </Tooltip>
                <Tooltip title="Edit">
                  <IconButton onClick={() => onEdit(po)}>
                    <EditIcon />
                  </IconButton>
                </Tooltip>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
};

PurchaseOrderList.propTypes = {
  purchaseOrders: PropTypes.arrayOf(
    PropTypes.shape({
      _id: PropTypes.string.isRequired,
      poNumber: PropTypes.string.isRequired,
      vendor: PropTypes.shape({
        name: PropTypes.string.isRequired,
      }).isRequired,
      status: PropTypes.string.isRequired,
      totalAmount: PropTypes.number.isRequired,
    })
  ).isRequired,
  onView: PropTypes.func.isRequired,
  onEdit: PropTypes.func.isRequired,
};

// Dummy data for development
PurchaseOrderList.defaultProps = {
  purchaseOrders: [
    {
      _id: '1',
      poNumber: 'PO-001',
      vendor: { name: 'ABC Supplies' },
      status: 'Approved',
      totalAmount: 1500.00,
    },
    {
      _id: '2',
      poNumber: 'PO-002',
      vendor: { name: 'XYZ Inc.' },
      status: 'Pending',
      totalAmount: 3200.50,
    },
    {
      _id: '3',
      poNumber: 'PO-003',
      vendor: { name: 'ABC Supplies' },
      status: 'Rejected',
      totalAmount: 500.00,
    },
  ],
  onView: (po) => console.log('View PO:', po),
  onEdit: (po) => console.log('Edit PO:', po),
};

export default PurchaseOrderList;
