import React from 'react';
import {
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Box,
  Typography,
  Divider,
  Button
} from '@mui/material';
import {
  Home,
  Add,
  Person,
  Logout
} from '@mui/icons-material';
import { useAuth } from '../contexts/AuthContext';

const Sidebar = ({ open, onClose, onMenuClick }) => {
  const { user, logout } = useAuth();

  const menuItems = [
    { text: 'Home', icon: <Home />, id: 'home' },
    { text: 'Add New Pet', icon: <Add />, id: 'add' },
    { text: 'Profile', icon: <Person />, id: 'profile' }
  ];

  const handleLogout = () => {
    logout();
    onMenuClick('home');
  };

  return (
    <Drawer
      anchor="left"
      open={open}
      onClose={onClose}
      sx={{
        width: 240,
        flexShrink: 0,
        '& .MuiDrawer-paper': {
          width: 240,
          boxSizing: 'border-box',
        },
      }}
    >
      <Box sx={{ p: 2 }}>
        <Typography variant="h6" noWrap component="div">
          Pet Manager
        </Typography>
        <Typography variant="body2" color="text.secondary">
          {user?.email}
        </Typography>
      </Box>
      
      <Divider />
      
      <List>
        {menuItems.map((item) => (
          <ListItem key={item.id} disablePadding>
            <ListItemButton onClick={() => onMenuClick(item.id)}>
              <ListItemIcon>
                {item.icon}
              </ListItemIcon>
              <ListItemText primary={item.text} />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
      
      <Divider />
      
      <Box sx={{ p: 2 }}>
        <Button
          fullWidth
          variant="outlined"
          startIcon={<Logout />}
          onClick={handleLogout}
          color="error"
        >
          Logout
        </Button>
      </Box>
    </Drawer>
  );
};

export default Sidebar;
