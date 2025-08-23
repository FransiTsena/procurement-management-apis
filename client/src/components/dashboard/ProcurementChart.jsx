import { Card, CardContent, Typography } from '@mui/material';
import { Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

const options = {
  responsive: true,
  plugins: {
    legend: {
      position: 'top',
    },
    title: {
      display: true,
      text: 'Monthly Procurement Trends',
    },
  },
};

const labels = ['January', 'February', 'March', 'April', 'May', 'June', 'July'];

const data = {
  labels,
  datasets: [
    {
      label: 'Approved POs',
      data: [12, 19, 3, 5, 2, 3, 9],
      backgroundColor: 'rgba(75, 192, 192, 0.5)',
    },
    {
      label: 'Pending POs',
      data: [2, 3, 20, 5, 1, 4, 11],
      backgroundColor: 'rgba(255, 159, 64, 0.5)',
    },
  ],
};

const ProcurementChart = () => {
  return (
    <Card>
      <CardContent>
        <Typography variant="h6" component="div" sx={{ mb: 2 }}>
          Procurement Trends
        </Typography>
        <Bar options={options} data={data} />
      </CardContent>
    </Card>
  );
};

export default ProcurementChart;
