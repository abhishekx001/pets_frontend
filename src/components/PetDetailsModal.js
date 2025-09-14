import React from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  Typography,
  Box,
  Button,
  Divider
} from '@mui/material';
import { Close } from '@mui/icons-material';

const PetDetailsModal = ({ open, onClose, pet }) => {
  if (!pet) return null;

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle>
        <Box display="flex" justifyContent="space-between" alignItems="center">
          <Typography variant="h6">Pet Details</Typography>
          <Button
            onClick={onClose}
            startIcon={<Close />}
            variant="outlined"
            size="small"
          >
            Close
          </Button>
        </Box>
      </DialogTitle>
      <DialogContent>
        <Box sx={{ textAlign: 'center', mb: 3 }}>
          <img
            src={pet.photo_url || '/placeholder-pet.svg'}
            alt={pet.name}
            style={{
              width: '100%',
              maxWidth: '300px',
              height: '300px',
              objectFit: 'cover',
              borderRadius: '8px'
            }}
          />
        </Box>
        
        <Divider sx={{ my: 2 }} />
        
        <Box sx={{ mb: 2 }}>
          <Typography variant="h4" gutterBottom>
            {pet.name}
          </Typography>
        </Box>
        
        <Box sx={{ mb: 2 }}>
          <Typography variant="h6" color="text.secondary" gutterBottom>
            Breed
          </Typography>
          <Typography variant="body1" sx={{ mb: 2 }}>
            {pet.breed}
          </Typography>
        </Box>
        
        <Box sx={{ mb: 2 }}>
          <Typography variant="h6" color="text.secondary" gutterBottom>
            Owner Information
          </Typography>
          <Typography variant="body1" sx={{ mb: 1 }}>
            <strong>Name:</strong> {pet.owner_name}
          </Typography>
          <Typography variant="body1" sx={{ mb: 2 }}>
            <strong>Phone:</strong> {pet.phone}
          </Typography>
        </Box>
        
        <Divider sx={{ my: 2 }} />
        
        <Box sx={{ color: 'text.secondary' }}>
          <Typography variant="body2">
            Added on: {new Date(pet.created_at).toLocaleDateString()}
          </Typography>
          {pet.updated_at && pet.updated_at !== pet.created_at && (
            <Typography variant="body2">
              Last updated: {new Date(pet.updated_at).toLocaleDateString()}
            </Typography>
          )}
        </Box>
      </DialogContent>
    </Dialog>
  );
};

export default PetDetailsModal;
