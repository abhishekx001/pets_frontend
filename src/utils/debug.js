// Debug helper for authentication
export const debugAuth = () => {
  const token = localStorage.getItem('token');
  console.log('🔍 Auth Debug Info:');
  console.log('Token exists:', !!token);
  console.log('Token length:', token ? token.length : 0);
  console.log('Token preview:', token ? token.substring(0, 20) + '...' : 'No token');
  
  // Check axios headers
  console.log('Axios auth header:', axios.defaults.headers.common['Authorization']);
  
  return { token, hasToken: !!token };
};

// Test API connection
export const testApiConnection = async () => {
  try {
    console.log('🧪 Testing API connection...');
    const response = await axios.get('/health');
    console.log('✅ API Health Check:', response.data);
    return { success: true, data: response.data };
  } catch (error) {
    console.error('❌ API Health Check Failed:', error.response?.data || error.message);
    return { success: false, error: error.response?.data || error.message };
  }
};

// Test protected endpoint
export const testProtectedEndpoint = async () => {
  try {
    console.log('🔒 Testing protected endpoint...');
    const response = await axios.get('/pets');
    console.log('✅ Protected endpoint success:', response.data);
    return { success: true, data: response.data };
  } catch (error) {
    console.error('❌ Protected endpoint failed:', error.response?.data || error.message);
    return { success: false, error: error.response?.data || error.message };
  }
};
