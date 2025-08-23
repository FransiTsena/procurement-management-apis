import { Toolbar, TextField, InputAdornment } from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import PropTypes from 'prop-types';

const SearchToolbar = ({ searchQuery, onSearchChange, placeholder }) => {
  return (
    <Toolbar>
      <TextField
        variant="outlined"
        value={searchQuery}
        onChange={onSearchChange}
        placeholder={placeholder || 'Search...'}
        fullWidth
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <SearchIcon />
            </InputAdornment>
          ),
        }}
      />
    </Toolbar>
  );
};

SearchToolbar.propTypes = {
  searchQuery: PropTypes.string.isRequired,
  onSearchChange: PropTypes.func.isRequired,
  placeholder: PropTypes.string,
};

export default SearchToolbar;
