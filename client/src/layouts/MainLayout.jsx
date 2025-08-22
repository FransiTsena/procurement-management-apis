import { Box } from '@mui/material';
import { Outlet } from 'react-router-dom';
import PropTypes from 'prop-types';

const MainLayout = () => {
  return (
    <Box sx={{ display: 'flex' }}>
      {/* Sidebar will go here */}
      <Box component="main" sx={{ flexGrow: 1, p: 3 }}>
        {/* Header will go here */}
        <Outlet />
      </Box>
    </Box>
  );
};

MainLayout.propTypes = {
  children: PropTypes.node,
};

export default MainLayout;
