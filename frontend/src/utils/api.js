// API configuration for FarmTrace frontend (Vite: use import.meta.env)
const VITE_API_URL = typeof import.meta !== 'undefined' ? import.meta.env?.VITE_API_URL : undefined;
const API_BASE_URL = VITE_API_URL || 'http://localhost:3001';

export const apiConfig = {
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  }
};

// Health check function
export const checkBackendHealth = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/health`);
    const data = await response.json();
    console.log('✅ Backend health check passed:', data);
    return { success: true, data };
  } catch (error) {
    console.error('❌ Backend health check failed:', error.message);
    return { success: false, error: error.message };
  }
};

// Generic API call function
export const apiCall = async (endpoint, options = {}) => {
  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      method: 'GET',
      ...options,
      headers: {
        ...apiConfig.headers,
        ...options.headers,
      },
    });
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const data = await response.json();
    return { success: true, data };
  } catch (error) {
    console.error(`API call failed for ${endpoint}:`, error);
    return { success: false, error: error.message };
  }
};

// Product API functions
export const createProduct = async (productData) => {
  return await apiCall('/api/farmer/product/create', {
    method: 'POST',
    body: JSON.stringify(productData),
  });
};

// QR Code functions
export const generateQRCode = async (productId) => {
  return await apiCall(`/api/qr/${productId}`);
};

// Export the base URL for direct use
export { API_BASE_URL };
