import {
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  Button,
} from '@mui/material';
import PropTypes from 'prop-types';

const DeleteVendorDialog = ({ open, onClose, onConfirm, vendorName }) => {
  return (
    <Dialog open={open} onClose={onClose}>
      <DialogTitle>Delete Vendor</DialogTitle>
      <DialogContent>
        <DialogContentText>
          Are you sure you want to delete the vendor "{vendorName}"? This action
          cannot be undone.
        </DialogContentText>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose} color="primary">
          Cancel
        </Button>
        <Button onClick={onConfirm} color="error" autoFocus>
          Delete
        </Button>
      </DialogActions>
    </Dialog>
  );
};

DeleteVendorDialog.propTypes = {
  open: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  onConfirm: PropTypes.func.isRequired,
  vendorName: PropTypes.string,
};

DeleteVendorDialog.defaultProps = {
  vendorName: '',
};

export default DeleteVendorDialog;
