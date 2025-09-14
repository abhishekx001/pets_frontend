import React, { useState, useEffect } from 'react';
import axios from 'axios';
import {
  Box,
  Container,
  Typography,
  Grid,
  AppBar,
  Toolbar,
  IconButton,
  CircularProgress,
  Alert,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button
} from '@mui/material';
import { Menu as MenuIcon, Add as AddIcon } from '@mui/icons-material';
import { useAuth } from '../contexts/AuthContext';
import Sidebar from './Sidebar';
import PetCard from './PetCard';
import PetForm from './PetForm';
import PetDetailsModal from './PetDetailsModal';
import petService from '../services/petService';

const HomePage = () => {
  const { user } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [pets, setPets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [petFormOpen, setPetFormOpen] = useState(false);
  const [detailsModalOpen, setDetailsModalOpen] = useState(false);
  const [selectedPet, setSelectedPet] = useState(null);
  const [editingPet, setEditingPet] = useState(null);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [petToDelete, setPetToDelete] = useState(null);

  useEffect(() => {
    fetchPets();
  }, []);

  const fetchPets = async () => {
    setLoading(true);
    console.log('🔍 Debug - User state:', user);
    console.log('🔍 Debug - Token in localStorage:', localStorage.getItem('token'));
    console.log('🔍 Debug - Axios auth header:', axios.defaults.headers.common['Authorization']);
    
    const result = await petService.getPets();
    console.log('🔍 Debug - Pet service result:', result);
    
    if (result.success) {
      setPets(result.data);
    } else {
      setError(result.message);
    }
    setLoading(false);
  };

  const handleMenuClick = (menuId) => {
    setSidebarOpen(false);
    if (menuId === 'add') {
      setPetFormOpen(true);
    }
  };

  const handleAddPet = () => {
    setEditingPet(null);
    setPetFormOpen(true);
  };

  const handleEditPet = (pet) => {
    console.log('🔍 HomePage - Edit pet clicked:', pet);
    setEditingPet(pet);
    setPetFormOpen(true);
  };

  const handleViewPet = (pet) => {
    setSelectedPet(pet);
    setDetailsModalOpen(true);
  };

  const handleDeletePet = (pet) => {
    setPetToDelete(pet);
    setDeleteDialogOpen(true);
  };

  const confirmDelete = async () => {
    if (petToDelete) {
      const result = await petService.deletePet(petToDelete.id);
      if (result.success) {
        setPets(pets.filter(pet => pet.id !== petToDelete.id));
        setDeleteDialogOpen(false);
        setPetToDelete(null);
      } else {
        setError(result.message);
      }
    }
  };

  const handlePetFormSuccess = (petData) => {
    if (editingPet) {
      setPets(pets.map(pet => pet.id === petData.id ? petData : pet));
    } else {
      setPets([petData, ...pets]);
    }
    setPetFormOpen(false);
    setEditingPet(null);
  };

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="100vh">
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box sx={{ flexGrow: 1 }}>
      <AppBar position="static">
        <Toolbar>
          <IconButton
            size="large"
            edge="start"
            color="inherit"
            aria-label="menu"
            onClick={() => setSidebarOpen(true)}
            sx={{ mr: 2 }}
          >
            <MenuIcon />
          </IconButton>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            Pet Manager
          </Typography>
          <IconButton
            color="inherit"
            onClick={handleAddPet}
            aria-label="add pet"
          >
            <AddIcon />
          </IconButton>
        </Toolbar>
      </AppBar>

      <Sidebar
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        onMenuClick={handleMenuClick}
      />

      <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
        <Typography variant="h4" gutterBottom>
          My Pets
        </Typography>
        
        {error && (
          <Alert severity="error" sx={{ mb: 2 }} onClose={() => setError('')}>
            {error}
          </Alert>
        )}

        {pets.length === 0 ? (
          <Box textAlign="center" py={8}>
            <Typography variant="h6" color="text.secondary" gutterBottom>
              No pets found
            </Typography>
            <Typography variant="body2" color="text.secondary" gutterBottom>
              Start by adding your first pet!
            </Typography>
            <Button
              variant="contained"
              startIcon={<AddIcon />}
              onClick={handleAddPet}
              sx={{ mt: 2 }}
            >
              Add Pet
            </Button>
          </Box>
        ) : (
          <Grid container spacing={3}>
            {pets.map((pet) => (
              <Grid item xs={12} sm={6} md={4} lg={3} key={pet.id}>
                <PetCard
                  pet={pet}
                  onView={handleViewPet}
                  onEdit={handleEditPet}
                  onDelete={handleDeletePet}
                />
              </Grid>
            ))}
          </Grid>
        )}
      </Container>

      <PetForm
        open={petFormOpen}
        onClose={() => {
          setPetFormOpen(false);
          setEditingPet(null);
        }}
        pet={editingPet}
        onSuccess={handlePetFormSuccess}
      />

      <PetDetailsModal
        open={detailsModalOpen}
        onClose={() => setDetailsModalOpen(false)}
        pet={selectedPet}
      />

      <Dialog open={deleteDialogOpen} onClose={() => setDeleteDialogOpen(false)}>
        <DialogTitle>Delete Pet</DialogTitle>
        <DialogContent>
          <Typography>
            Are you sure you want to delete {petToDelete?.name}? This action cannot be undone.
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDeleteDialogOpen(false)}>Cancel</Button>
          <Button onClick={confirmDelete} color="error" variant="contained">
            Delete
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default HomePage;
