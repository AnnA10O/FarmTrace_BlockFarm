import { useState, useEffect } from 'react';
import { checkBackendHealth, API_BASE_URL } from '../utils/api';

export default function BackendTest() {
  const [healthStatus, setHealthStatus] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const testBackend = async () => {
      console.log('Testing backend connection to:', API_BASE_URL);
      const result = await checkBackendHealth();
      setHealthStatus(result);
      setLoading(false);
    };

    testBackend();
  }, []);

  if (loading) {
    return <div>🔄 Testing backend connection...</div>;
  }

  return (
    <div style={{ padding: '20px', border: '1px solid #ddd', margin: '20px', borderRadius: '8px' }}>
      <h3>🔧 Backend Connection Test</h3>
      <p><strong>API URL:</strong> {API_BASE_URL}</p>
      
      {healthStatus?.success ? (
        <div style={{ color: 'green' }}>
          <h4>✅ Backend Connected Successfully!</h4>
          <p><strong>Status:</strong> {healthStatus.data?.status}</p>
          <p><strong>Message:</strong> {healthStatus.data?.message}</p>
          <p><strong>Server IP:</strong> {healthStatus.data?.server?.localIP}</p>
          <p><strong>Timestamp:</strong> {healthStatus.data?.timestamp}</p>
        </div>
      ) : (
        <div style={{ color: 'red' }}>
          <h4>❌ Backend Connection Failed</h4>
          <p><strong>Error:</strong> {healthStatus?.error}</p>
          <p>Make sure your backend is running on port 3001</p>
        </div>
      )}
    </div>
  );
}
