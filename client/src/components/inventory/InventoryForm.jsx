import { useFormik } from 'formik';
import * as Yup from 'yup';
import {
  Box,
  Button,
  TextField,
  Typography,
  Grid,
} from '@mui/material';
import PropTypes from 'prop-types';

const InventoryForm = ({ item, onSubmit, isSubmitting }) => {
  const formik = useFormik({
    initialValues: {
      name: item?.name || '',
      category: item?.category || '',
      quantity: item?.quantity || 0,
      reorderLevel: item?.reorderLevel || 0,
      description: item?.description || '',
    },
    validationSchema: Yup.object({
      name: Yup.string().required('Required'),
      category: Yup.string().required('Required'),
      quantity: Yup.number().min(0, 'Must be non-negative').required('Required'),
      reorderLevel: Yup.number().min(0, 'Must be non-negative').required('Required'),
      description: Yup.string(),
    }),
    onSubmit: (values) => {
      onSubmit(values);
    },
    enableReinitialize: true,
  });

  return (
    <Box component="form" onSubmit={formik.handleSubmit}>
      <Typography variant="h5" component="h2" gutterBottom>
        {item ? 'Edit Item' : 'Add Item'}
      </Typography>
      <Grid container spacing={2}>
        <Grid item xs={12}>
          <TextField
            fullWidth
            id="name"
            name="name"
            label="Item Name"
            value={formik.values.name}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            error={formik.touched.name && Boolean(formik.errors.name)}
            helperText={formik.touched.name && formik.errors.name}
          />
        </Grid>
        <Grid item xs={12} sm={6}>
          <TextField
            fullWidth
            id="category"
            name="category"
            label="Category"
            value={formik.values.category}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            error={formik.touched.category && Boolean(formik.errors.category)}
            helperText={formik.touched.category && formik.errors.category}
          />
        </Grid>
        <Grid item xs={12} sm={3}>
          <TextField
            fullWidth
            id="quantity"
            name="quantity"
            label="Quantity"
            type="number"
            value={formik.values.quantity}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            error={formik.touched.quantity && Boolean(formik.errors.quantity)}
            helperText={formik.touched.quantity && formik.errors.quantity}
          />
        </Grid>
        <Grid item xs={12} sm={3}>
          <TextField
            fullWidth
            id="reorderLevel"
            name="reorderLevel"
            label="Reorder Level"
            type="number"
            value={formik.values.reorderLevel}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            error={formik.touched.reorderLevel && Boolean(formik.errors.reorderLevel)}
            helperText={formik.touched.reorderLevel && formik.errors.reorderLevel}
          />
        </Grid>
        <Grid item xs={12}>
          <TextField
            fullWidth
            id="description"
            name="description"
            label="Description"
            multiline
            rows={4}
            value={formik.values.description}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            error={formik.touched.description && Boolean(formik.errors.description)}
            helperText={formik.touched.description && formik.errors.description}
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
          {isSubmitting ? 'Submitting...' : (item ? 'Update Item' : 'Add Item')}
        </Button>
      </Box>
    </Box>
  );
};

InventoryForm.propTypes = {
  item: PropTypes.object,
  onSubmit: PropTypes.func.isRequired,
  isSubmitting: PropTypes.bool,
};

InventoryForm.defaultProps = {
  isSubmitting: false,
};

export default InventoryForm;
