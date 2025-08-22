import { Card, CardContent, Typography } from '@mui/material';

const ProcurementChart = () => {
  return (
    <Card>
      <CardContent>
        <Typography variant="h6" component="div">
          Procurement Trends
        </Typography>
        {/* Chart will go here */}
        <div style={{ height: 300, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Typography variant="body1" color="text.secondary">
            Chart placeholder
          </Typography>
        </div>
      </CardContent>
    </Card>
  );
};

export default ProcurementChart;
