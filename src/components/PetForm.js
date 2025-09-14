import React, { useState, useEffect } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  Box,
  Typography,
  Alert,
  CircularProgress,
  Tabs,
  Tab,
  RadioGroup,
  FormControlLabel,
  Radio,
  FormControl,
  FormLabel
} from '@mui/material';
import { Upload, Link } from '@mui/icons-material';
import petService from '../services/petService';

const PetForm = ({ open, onClose, pet = null, onSuccess }) => {
  const [formData, setFormData] = useState({
    name: pet?.name || '',
    breed: pet?.breed || '',
    owner_name: pet?.owner_name || '',
    phone: pet?.phone || '',
    photo: null,
    photo_url: pet?.photo_url || ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [preview, setPreview] = useState(pet?.photo_url || null);
  const [photoType, setPhotoType] = useState(pet?.photo_url ? 'url' : 'upload'); // 'upload' or 'url'

  // Update form data when pet prop changes
  useEffect(() => {
    console.log('🔍 PetForm - Pet prop changed:', pet);
    if (pet) {
      console.log('🔍 PetForm - Setting form data for editing:', {
        name: pet.name,
        breed: pet.breed,
        owner_name: pet.owner_name,
        phone: pet.phone,
        photo_url: pet.photo_url
      });
      setFormData({
        name: pet.name || '',
        breed: pet.breed || '',
        owner_name: pet.owner_name || '',
        phone: pet.phone || '',
        photo: null,
        photo_url: pet.photo_url || ''
      });
      setPreview(pet.photo_url || null);
      setPhotoType(pet.photo_url ? 'url' : 'upload');
    } else {
      console.log('🔍 PetForm - Resetting form for new pet');
      // Reset form for new pet
      setFormData({
        name: '',
        breed: '',
        owner_name: '',
        phone: '',
        photo: null,
        photo_url: ''
      });
      setPreview(null);
      setPhotoType('upload');
    }
    setError('');
  }, [pet]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    setError('');
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFormData(prev => ({
        ...prev,
        photo: file,
        photo_url: '' // Clear URL when uploading file
      }));
      
      // Create preview
      const reader = new FileReader();
      reader.onload = (e) => {
        setPreview(e.target.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleUrlChange = (e) => {
    const url = e.target.value;
    setFormData(prev => ({
      ...prev,
      photo_url: url,
      photo: null // Clear file when using URL
    }));
    
    // Set preview to URL if it's a valid image URL
    if (url && isValidImageUrl(url)) {
      setPreview(url);
    } else if (!url) {
      setPreview(null);
    }
  };

  const isValidImageUrl = (url) => {
    try {
      const urlObj = new URL(url);
      const pathname = urlObj.pathname.toLowerCase();
      return pathname.match(/\.(jpg|jpeg|png|gif|webp)$/);
    } catch {
      return false;
    }
  };

  const handlePhotoTypeChange = (e) => {
    const newType = e.target.value;
    setPhotoType(newType);
    
    // Clear the other type's data
    if (newType === 'upload') {
      setFormData(prev => ({ ...prev, photo_url: '' }));
    } else {
      setFormData(prev => ({ ...prev, photo: null }));
    }
    
    setPreview(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      let result;
      if (pet) {
        result = await petService.updatePet(pet.id, formData);
      } else {
        result = await petService.createPet(formData);
      }

      if (result.success) {
        onSuccess(result.data);
        handleClose();
      } else {
        setError(result.message);
      }
    } catch (err) {
      setError('An unexpected error occurred');
    }
    
    setLoading(false);
  };

  const handleClose = () => {
    setFormData({
      name: '',
      breed: '',
      owner_name: '',
      phone: '',
      photo: null,
      photo_url: ''
    });
    setPreview(null);
    setError('');
    setPhotoType('upload');
    onClose();
  };

  return (
    <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
      <DialogTitle>
        {pet ? 'Edit Pet' : 'Add New Pet'}
      </DialogTitle>
      <DialogContent>
        {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
        
        <Box component="form" onSubmit={handleSubmit}>
          <TextField
            autoFocus
            margin="dense"
            name="name"
            label="Pet Name"
            type="text"
            fullWidth
            variant="outlined"
            value={formData.name}
            onChange={handleChange}
            required
          />
          
          <TextField
            margin="dense"
            name="breed"
            label="Breed"
            type="text"
            fullWidth
            variant="outlined"
            value={formData.breed}
            onChange={handleChange}
            required
          />
          
          <TextField
            margin="dense"
            name="owner_name"
            label="Owner Name"
            type="text"
            fullWidth
            variant="outlined"
            value={formData.owner_name}
            onChange={handleChange}
            required
          />
          
          <TextField
            margin="dense"
            name="phone"
            label="Phone Number"
            type="tel"
            fullWidth
            variant="outlined"
            value={formData.phone}
            onChange={handleChange}
            required
          />
          
          <Box sx={{ mt: 2 }}>
            <Typography variant="subtitle2" gutterBottom>
              Pet Photo
            </Typography>
            
            <FormControl component="fieldset" sx={{ mb: 2 }}>
              <FormLabel component="legend">Photo Source</FormLabel>
              <RadioGroup
                row
                value={photoType}
                onChange={handlePhotoTypeChange}
              >
                <FormControlLabel
                  value="upload"
                  control={<Radio />}
                  label={
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <Upload fontSize="small" />
                      Upload File
                    </Box>
                  }
                />
                <FormControlLabel
                  value="url"
                  control={<Radio />}
                  label={
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <Link fontSize="small" />
                      Image URL
                    </Box>
                  }
                />
              </RadioGroup>
            </FormControl>

            {photoType === 'upload' ? (
              <Box>
                <input
                  accept="image/*"
                  style={{ display: 'none' }}
                  id="photo-upload"
                  type="file"
                  onChange={handleFileChange}
                />
                <label htmlFor="photo-upload">
                  <Button variant="outlined" component="span" startIcon={<Upload />}>
                    Choose Photo
                  </Button>
                </label>
              </Box>
            ) : (
              <TextField
                fullWidth
                label="Image URL"
                placeholder="https://example.com/pet-photo.jpg"
                value={formData.photo_url}
                onChange={handleUrlChange}
                helperText="Enter a direct link to an image (jpg, png, gif, webp)"
                sx={{ mt: 1 }}
              />
            )}

            {preview && (
              <Box sx={{ mt: 2 }}>
                <Typography variant="caption" color="text.secondary">
                  Preview:
                </Typography>
                <img
                  src={preview}
                  alt="Preview"
                  style={{
                    width: '100%',
                    maxWidth: '200px',
                    height: 'auto',
                    borderRadius: '8px',
                    marginTop: '8px'
                  }}
                  onError={() => setPreview(null)}
                />
              </Box>
            )}
          </Box>
        </Box>
      </DialogContent>
      <DialogActions>
        <Button onClick={handleClose}>Cancel</Button>
        <Button 
          onClick={handleSubmit} 
          variant="contained"
          disabled={loading}
        >
          {loading ? <CircularProgress size={24} /> : (pet ? 'Update' : 'Add')}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default PetForm;
