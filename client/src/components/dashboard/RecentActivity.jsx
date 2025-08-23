import {
  Card,
  CardContent,
  Typography,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Avatar,
  Divider,
} from '@mui/material';
import AddCircleIcon from '@mui/icons-material/AddCircle';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import PersonAddIcon from '@mui/icons-material/PersonAdd';

const activities = [
  {
    _id: '1',
    type: 'PO_APPROVED',
    text: 'Purchase Order #PO-001 was approved.',
    time: '2 hours ago',
    icon: <CheckCircleIcon color="success" />,
  },
  {
    _id: '2',
    type: 'NEW_VENDOR',
    text: "New vendor 'XYZ Inc.' was added.",
    time: '1 day ago',
    icon: <PersonAddIcon color="primary" />,
  },
  {
    _id: '3',
    type: 'NEW_PO',
    text: 'Purchase Order #PO-003 was created.',
    time: '3 days ago',
    icon: <AddCircleIcon color="info" />,
  },
];

const RecentActivity = () => {
  return (
    <Card>
      <CardContent>
        <Typography variant="h6" component="div" sx={{ mb: 2 }}>
          Recent Activity
        </Typography>
        <List>
          {activities.map((activity, index) => (
            <>
              <ListItem key={activity._id}>
                <ListItemIcon>
                  <Avatar sx={{ bgcolor: 'transparent' }}>
                    {activity.icon}
                  </Avatar>
                </ListItemIcon>
                <ListItemText
                  primary={activity.text}
                  secondary={activity.time}
                />
              </ListItem>
              {index < activities.length - 1 && <Divider variant="inset" component="li" />}
            </>
          ))}
        </List>
      </CardContent>
    </Card>
  );
};

export default RecentActivity;
