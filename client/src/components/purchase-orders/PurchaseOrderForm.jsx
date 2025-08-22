import { useFormik } from 'formik';
import * as Yup from 'yup';
import {
  Box,
  Button,
  TextField,
  Typography,
  Grid,
  MenuItem,
} from '@mui/material';
import PropTypes from 'prop-types';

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
      notes: Yup.string(),
    }),
    onSubmit: (values) => {
      onSubmit(values);
    },
    enableReinitialize: true,
  });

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
        <Grid item xs={12}>
          <Typography variant="h6" gutterBottom>
            Items
          </Typography>
          {/* A proper item management UI would go here. This is a simplified version. */}
          <TextField
            fullWidth
            label="Item Name"
            defaultValue={formik.values.items[0].name}
            // In a real app, you'd handle this with FieldArray from Formik
          />
        </Grid>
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
      <Box sx={{ mt: 3, display: 'flex', justifyContent: 'flex-end' }}>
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
