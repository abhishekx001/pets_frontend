import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

class PetService {
  // Get all pets
  async getPets() {
    try {
      const response = await axios.get(`${API_BASE_URL}/pets`);
      return { success: true, data: response.data.data };
    } catch (error) {
      return { 
        success: false, 
        message: error.response?.data?.message || 'Failed to fetch pets' 
      };
    }
  }

  // Get single pet
  async getPet(id) {
    try {
      const response = await axios.get(`${API_BASE_URL}/pets/${id}`);
      return { success: true, data: response.data.data };
    } catch (error) {
      return { 
        success: false, 
        message: error.response?.data?.message || 'Failed to fetch pet' 
      };
    }
  }

  // Create new pet
  async createPet(petData) {
    try {
      const formData = new FormData();
      formData.append('name', petData.name);
      formData.append('breed', petData.breed);
      formData.append('owner_name', petData.owner_name);
      formData.append('phone', petData.phone);
      
      if (petData.photo) {
        formData.append('photo', petData.photo);
      } else if (petData.photo_url) {
        formData.append('photo_url', petData.photo_url);
      }

      const response = await axios.post(`${API_BASE_URL}/pets`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      
      return { success: true, data: response.data.data };
    } catch (error) {
      return { 
        success: false, 
        message: error.response?.data?.message || 'Failed to create pet' 
      };
    }
  }

  // Update pet
  async updatePet(id, petData) {
    try {
      const formData = new FormData();
      formData.append('name', petData.name);
      formData.append('breed', petData.breed);
      formData.append('owner_name', petData.owner_name);
      formData.append('phone', petData.phone);
      
      if (petData.photo) {
        formData.append('photo', petData.photo);
      } else if (petData.photo_url !== undefined) {
        formData.append('photo_url', petData.photo_url || '');
      }

      const response = await axios.put(`${API_BASE_URL}/pets/${id}`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      
      return { success: true, data: response.data.data };
    } catch (error) {
      return { 
        success: false, 
        message: error.response?.data?.message || 'Failed to update pet' 
      };
    }
  }

  // Delete pet
  async deletePet(id) {
    try {
      await axios.delete(`${API_BASE_URL}/pets/${id}`);
      return { success: true };
    } catch (error) {
      return { 
        success: false, 
        message: error.response?.data?.message || 'Failed to delete pet' 
      };
    }
  }
}

export default new PetService();
