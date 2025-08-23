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
import DeleteIcon from '@mui/icons-material/Delete';
import PropTypes from 'prop-types';

const InventoryList = ({ items, onEdit, onDelete }) => {
  const isLowStock = (item) => item.quantity <= item.reorderLevel;

  return (
    <TableContainer component={Paper}>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>Item Name</TableCell>
            <TableCell>Category</TableCell>
            <TableCell>Quantity</TableCell>
            <TableCell>Reorder Level</TableCell>
            <TableCell>Status</TableCell>
            <TableCell align="right">Actions</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {items.map((item) => (
            <TableRow key={item._id}>
              <TableCell>{item.name}</TableCell>
              <TableCell>{item.category}</TableCell>
              <TableCell>{item.quantity}</TableCell>
              <TableCell>{item.reorderLevel}</TableCell>
              <TableCell>
                {isLowStock(item) ? (
                  <Chip label="Low Stock" color="warning" size="small" />
                ) : (
                  <Chip label="In Stock" color="success" size="small" />
                )}
              </TableCell>
              <TableCell align="right">
                <Tooltip title="Edit">
                  <IconButton onClick={() => onEdit(item)}>
                    <EditIcon />
                  </IconButton>
                </Tooltip>
                <Tooltip title="Delete">
                  <IconButton onClick={() => onDelete(item)}>
                    <DeleteIcon />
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

InventoryList.propTypes = {
  items: PropTypes.arrayOf(
    PropTypes.shape({
      _id: PropTypes.string.isRequired,
      name: PropTypes.string.isRequired,
      category: PropTypes.string,
      quantity: PropTypes.number.isRequired,
      reorderLevel: PropTypes.number.isRequired,
    })
  ).isRequired,
  onEdit: PropTypes.func.isRequired,
  onDelete: PropTypes.func.isRequired,
};

// Dummy data for development
InventoryList.defaultProps = {
  items: [
    {
      _id: '1',
      name: 'Laptop HP EliteBook',
      category: 'Electronics',
      quantity: 15,
      reorderLevel: 10,
    },
    {
      _id: '2',
      name: 'Office Chair',
      category: 'Furniture',
      quantity: 5,
      reorderLevel: 8,
    },
    {
      _id: '3',
      name: 'A4 Paper Ream',
      category: 'Office Supplies',
      quantity: 50,
      reorderLevel: 20,
    },
  ],
  onEdit: (item) => console.log('Edit item:', item),
  onDelete: (item) => console.log('Delete item:', item),
};

export default InventoryList;
