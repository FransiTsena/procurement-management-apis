import { Grid, TextField, IconButton } from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import { Field } from 'formik';
import PropTypes from 'prop-types';

const LineItem = ({ index, onRemove }) => {
  return (
    <Grid container spacing={2} alignItems="center" sx={{ mb: 2 }}>
      <Grid item xs={6}>
        <Field
          as={TextField}
          fullWidth
          name={`items[${index}].name`}
          label="Item Name"
        />
      </Grid>
      <Grid item xs={2}>
        <Field
          as={TextField}
          fullWidth
          name={`items[${index}].quantity`}
          label="Quantity"
          type="number"
        />
      </Grid>
      <Grid item xs={2}>
        <Field
          as={TextField}
          fullWidth
          name={`items[${index}].price`}
          label="Price"
          type="number"
        />
      </Grid>
      <Grid item xs={2}>
        <IconButton onClick={() => onRemove(index)}>
          <DeleteIcon />
        </IconButton>
      </Grid>
    </Grid>
  );
};

LineItem.propTypes = {
  index: PropTypes.number.isRequired,
  onRemove: PropTypes.func.isRequired,
};

export default LineItem;
