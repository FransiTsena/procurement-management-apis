import { useFormik, FieldArray } from 'formik';
import * as Yup from 'yup';
import {
  Box,
  Button,
  TextField,
  Typography,
  Grid,
  MenuItem,
  Divider,
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import PropTypes from 'prop-types';
import LineItem from './LineItem';

const PurchaseOrderForm = ({ po, onSubmit, isSubmitting }) => {
  const formik = useFormik({
    initialValues: {
      vendorId: po?.vendor?._id || '',
      status: po?.status || 'Pending',
      items: po?.items || [{ name: '', quantity: 1, price: 0 }],
      notes: po?.notes || '',
    },
    validationSchema: Yup.object({
      vendorId: Yup.string().required('Vendor is required'),
      status: Yup.string().required('Status is required'),
      items: Yup.array().of(
        Yup.object().shape({
          name: Yup.string().required('Item name is required'),
          quantity: Yup.number().min(1, 'Quantity must be at least 1').required('Required'),
          price: Yup.number().min(0, 'Price must be non-negative').required('Required'),
        })
      ).min(1, 'At least one item is required'),
      notes: Yup.string(),
    }),
    onSubmit: (values) => {
      onSubmit(values);
    },
    enableReinitialize: true,
  });

  const calculateTotal = () => {
    return formik.values.items.reduce((total, item) => total + (item.quantity * item.price), 0);
  };

  // Dummy vendors for the dropdown
  const vendors = [
    { _id: '1', name: 'ABC Supplies' },
    { _id: '2', name: 'XYZ Inc.' },
  ];

  return (
    <Box component="form" onSubmit={formik.handleSubmit}>
      <Typography variant="h5" component="h2" gutterBottom>
        {po ? 'Edit Purchase Order' : 'Create Purchase Order'}
      </Typography>
      <Grid container spacing={2}>
        <Grid item xs={12} sm={6}>
          <TextField
            fullWidth
            select
            id="vendorId"
            name="vendorId"
            label="Vendor"
            value={formik.values.vendorId}
            onChange={formik.handleChange}
            error={formik.touched.vendorId && Boolean(formik.errors.vendorId)}
            helperText={formik.touched.vendorId && formik.errors.vendorId}
          >
            {vendors.map((vendor) => (
              <MenuItem key={vendor._id} value={vendor._id}>
                {vendor.name}
              </MenuItem>
            ))}
          </TextField>
        </Grid>
        <Grid item xs={12} sm={6}>
          <TextField
            fullWidth
            select
            id="status"
            name="status"
            label="Status"
            value={formik.values.status}
            onChange={formik.handleChange}
            error={formik.touched.status && Boolean(formik.errors.status)}
            helperText={formik.touched.status && formik.errors.status}
          >
            {['Pending', 'Approved', 'Rejected'].map((status) => (
              <MenuItem key={status} value={status}>
                {status}
              </MenuItem>
            ))}
          </TextField>
        </Grid>
      </Grid>

      <Divider sx={{ my: 3 }} />

      <Typography variant="h6" gutterBottom>Items</Typography>
      <FieldArray name="items">
        {({ push, remove }) => (
          <div>
            {formik.values.items.map((item, index) => (
              <LineItem key={index} index={index} onRemove={remove} />
            ))}
            <Button
              type="button"
              startIcon={<AddIcon />}
              onClick={() => push({ name: '', quantity: 1, price: 0 })}
            >
              Add Item
            </Button>
          </div>
        )}
      </FieldArray>

      <Divider sx={{ my: 3 }} />

      <Grid container>
        <Grid item xs={12}>
          <TextField
            fullWidth
            id="notes"
            name="notes"
            label="Notes"
            multiline
            rows={4}
            value={formik.values.notes}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            error={formik.touched.notes && Boolean(formik.errors.notes)}
            helperText={formik.touched.notes && formik.errors.notes}
          />
        </Grid>
      </Grid>

      <Box sx={{ mt: 3, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Typography variant="h6">
          Total: ${calculateTotal().toFixed(2)}
        </Typography>
        <Button
          type="submit"
          variant="contained"
          color="primary"
          disabled={isSubmitting}
        >
          {isSubmitting ? 'Submitting...' : (po ? 'Update PO' : 'Create PO')}
        </Button>
      </Box>
    </Box>
  );
};

PurchaseOrderForm.propTypes = {
  po: PropTypes.object,
  onSubmit: PropTypes.func.isRequired,
  isSubmitting: PropTypes.bool,
};

PurchaseOrderForm.defaultProps = {
  isSubmitting: false,
};

export default PurchaseOrderForm;
