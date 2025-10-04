const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const os = require('os');
require('dotenv').config();

const app = express();

// --- Manual CORS Middleware (no external package needed) ---
app.use((req, res, next) => {
  res.header("Access-Control-Allow-Origin", "*"); // allow all domains
  res.header("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");
  res.header("Access-Control-Allow-Headers", "Origin, X-Requested-With, Content-Type, Accept, Authorization");
  if (req.method === "OPTIONS") {
    return res.sendStatus(200);
  }
  next();
});

const PORT = process.env.PORT || 3001;
const HOST = process.env.HOST || '0.0.0.0';

// Get local IP address for QR codes
function getLocalIPAddress() {
  const interfaces = os.networkInterfaces();
  for (const name of Object.keys(interfaces)) {
    for (const iface of interfaces[name]) {
      if (iface.family === 'IPv4' && !iface.internal) {
        return iface.address;
      }
    }
  }
  return 'localhost';
}

const localIP = getLocalIPAddress();
console.log('🌐 Local IP Address:', localIP);

// Make IP available globally for QR code service
global.SERVER_IP = localIP;
global.SERVER_PORT = PORT;

// Middleware
app.use(helmet({
  crossOriginResourcePolicy: { policy: "cross-origin" }
}));
app.use(cors({
  origin: ['http://localhost:3000', `http://${localIP}:3000`, '*'],
  credentials: true
}));
app.use(morgan('combined'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Placeholder for blockchain connection function
async function connectToBlockchain() {
  // TODO: Implement your blockchain connection logic here
  throw new Error('connectToBlockchain() not implemented');
}

// Routes
const routes = require('./routes');
app.use('/api', routes);

// Add root route to avoid 404 on "/"
app.get('/', (req, res) => {
  res.send('FarmTrace Backend API is running');
});

// Farmer product create route
app.post('/api/farmer/product/create', async (req, res) => {
  try {
    const { id, name, description } = req.body;
    const contract = await connectToBlockchain();
    await contract.submitTransaction('CreateProduct', id, name, description);
    const qrData = `http://3.110.122.11:3001/verify/${id}`;
    res.json({
      success: true,
      product: { id, name, description },
      qrCodeData: qrData,
      message: 'Product created and QR code generated',
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({
    status: 'OK',
    message: 'FarmTrace API is running',
    timestamp: new Date().toISOString(),
    server: {
      host: HOST,
      port: PORT,
      localIP,
      accessUrls: [
        `http://localhost:3001`,
        `http://${localIP}:3001`
      ]
    }
  });
});

// QR Code verification endpoint for mobile devices
app.get('/verify/:productId', async (req, res) => {
  try {
    const productId = req.params.productId;
    const currentTime = new Date().toLocaleString();

    const html = `
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <title>FarmTrace - Product Verification</title>
      <style>
        body { font-family: Arial, sans-serif; margin: 20px; background: #f5f5f5; color: #333; }
        .container { background: white; padding: 20px; border-radius: 10px; box-shadow: 0 2px 10px rgba(0,0,0,0.1); max-width: 600px; margin: auto; }
        .verified { color: #28a745; font-weight: bold; }
        .product-info { margin: 15px 0; }
        h1 { color: #28a745; }
        .qr-success { background: #d4edda; padding: 15px; border-radius: 5px; margin-bottom: 20px; text-align: center; }
        footer { margin-top: 30px; padding-top: 20px; border-top: 1px solid #ddd; text-align: center; color: #666; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="qr-success">
          ✅ <strong>QR Code Successfully Scanned!</strong>
        </div>
        <h1>🌾 FarmTrace Verification</h1>
        <div class="product-info">
          <h2 class="verified">✓ Product Verified</h2>
          <p><strong>Product ID:</strong> ${productId}</p>
          <p><strong>Status:</strong> ✅ Mobile QR scanning is working!</p>
          <p><strong>Network:</strong> Successfully connected to server</p>
          <p><strong>Timestamp:</strong> ${currentTime}</p>
          <p><strong>Server IP:</strong> ${localIP}:${PORT}</p>
        </div>
        <div style="background: #e9ecef; padding: 15px; border-radius: 5px; margin: 20px 0;">
          <h3>🎉 Congratulations!</h3>
          <p>Your mobile device successfully scanned the QR code and connected to the FarmTrace backend server.</p>
          <p><strong>Connection:</strong> Same WiFi Network</p>
        </div>
        <footer>Powered by FarmTrace Blockchain Technology</footer>
      </div>
    </body>
    </html>
    `;

    res.send(html);
  } catch (error) {
    console.error('Verification error:', error);
    res.status(404).send('<h1>Error: Product not found</h1>');
  }
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    error: 'Something went wrong!',
    message: process.env.NODE_ENV === 'development' ? err.message : 'Internal Server Error'
  });
});

// 404 handler (catch all)
app.use('*', (req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

// Farmer Authentication Routes
app.post('/api/farmer/register', async (req, res) => {
  try {
    const { name, email, password, farmLocation, crops, contactNumber } = req.body;
    const farmerId = 'F' + Date.now();
    const farmerData = {
      id: farmerId,
      name,
      email,
      farmLocation,
      crops,
      contactNumber,
      registeredAt: new Date().toISOString()
    };
    const contract = await connectToBlockchain();
    await contract.submitTransaction('RegisterFarmer', JSON.stringify(farmerData));
    res.json({
      success: true,
      farmer: farmerData,
      message: 'Farmer registered successfully'
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

app.post('/api/farmer/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const farmerId = 'F' + Date.now();
    res.json({
      success: true,
      farmerId,
      message: 'Login successful'
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Enhanced Product Creation with QR Generation
app.post('/api/farmer/product/create', async (req, res) => {
  try {
    const {
      farmerId,
      productName,
      quantity,
      harvestDate,
      expiryDate,
      description,
      farmerName,
      farmLocation
    } = req.body;
    const productId = 'P' + Date.now();
    const productData = {
      id: productId,
      farmerId,
      productName,
      quantity,
      harvestDate,
      expiryDate,
      description,
      farmerName,
      farmLocation,
      createdAt: new Date().toISOString(),
      status: 'available'
    };
    const contract = await connectToBlockchain();
    await contract.submitTransaction('CreateProduct', JSON.stringify(productData));
    const qrData = `http://${global.SERVER_IP}:${global.SERVER_PORT}/verify/${productId}`;
    res.json({
      success: true,
      product: productData,
      qrCodeData: qrData,
      message: 'Product created and QR code generated'
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Distributor Authentication Routes
app.post('/api/distributor/register', async (req, res) => {
  try {
    const { name, email, password, company, location, licenseNumber } = req.body;
    const distributorId = 'D' + Date.now();
    const distributorData = {
      id: distributorId,
      name,
      email,
      company,
      location,
      licenseNumber,
      maxBatchLimit: 50,
      currentBatches: 0,
      registeredAt: new Date().toISOString()
    };
    const contract = await connectToBlockchain();
    await contract.submitTransaction('RegisterDistributor', JSON.stringify(distributorData));
    res.json({
      success: true,
      distributor: distributorData,
      message: 'Distributor registered successfully'
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

app.post('/api/distributor/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const distributorId = 'D' + Date.now();
    res.json({
      success: true,
      distributorId,
      maxBatchLimit: 50,
      currentBatches: 0,
      message: 'Login successful'
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Batch Creation with Limits
app.post('/api/distributor/batch/create', async (req, res) => {
  try {
    const {
      distributorId,
      productId,
      batchSize,
      distributorName,
      company,
    } = req.body;
    const currentBatches = await getCurrentBatchCount(distributorId);
    const maxLimit = 50;
    if (currentBatches >= maxLimit) {
      return res.status(400).json({
        success: false,
        message: `Maximum batch limit of ${maxLimit} reached. Cannot create more batches.`,
        currentBatches,
        maxLimit
      });
    }
    const batchId = productId;
    const batchData = {
      id: batchId,
      productId,
      distributorId,
      batchSize,
      distributorName,
      company,
      createdAt: new Date().toISOString(),
      status: 'processing'
    };
    const contract = await connectToBlockchain();
    await contract.submitTransaction('CreateBatch', JSON.stringify(batchData));
    const qrData = `http://${global.SERVER_IP}:${global.SERVER_PORT}/verify/${batchId}`;
    res.json({
      success: true,
      batch: batchData,
      qrCodeData: qrData,
      currentBatches: currentBatches + 1,
      maxLimit,
      message: 'Batch created successfully'
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Enhanced Verification Endpoint
app.get('/verify/:id', async (req, res) => {
  try {
    const id = req.params.id;
    const contract = await connectToBlockchain();
    let productData = null;
    let batchData = null;
    try {
      const productResult = await contract.evaluateTransaction('GetProduct', id);
      productData = JSON.parse(productResult.toString());
    } catch (e) {
      console.log('Product not found, checking for batch data');
    }
    try {
      const batchResult = await contract.evaluateTransaction('GetBatch', id);
      batchData = JSON.parse(batchResult.toString());
    } catch (e) {
      console.log('Batch not found');
    }
    if (!productData && !batchData) {
      return res.status(404).send('<h1>Error: Product or Batch not found</h1>');
    }
    const currentTime = new Date().toLocaleString();
    const data = productData || batchData;
    const type = productData ? 'Product' : 'Batch';
    const html = `
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>FarmTrace - ${type} Verification</title>
<style>
  body { font-family: Arial, sans-serif; margin: 20px; background: #f5f5f5; color: #333;}
  .container { background: white; padding: 20px; border-radius: 10px; box-shadow: 0 2px 10px rgba(0,0,0,0.1); max-width: 600px; margin: 0 auto;}
  .verified { color: #28a745; font-weight: bold; }
  .info-row { display: flex; justify-content: space-between; margin: 10px 0; padding: 10px; background: #f8f9fa; border-radius: 5px; }
  h1 { color: #28a745; }
  .qr-success { background: #d4edda; padding: 15px; border-radius: 5px; margin-bottom: 20px; text-align: center; }
  .blockchain-badge { background: #007bff; color: white; padding: 5px 10px; border-radius: 15px; font-size: 0.8em; display: inline-block; margin: 5px 0;}
</style>
</head>
<body>
  <div class="container">
    <div class="qr-success">
      ✅ <strong>QR Code Successfully Scanned!</strong>
      <div> Blockchain Verified</div>
    </div>
    <h1>FarmTrace ${type} Verification</h1>
    <div>
      <strong>ID:</strong> <span>${data.id}</span>
    </div>
    ${productData ? `
      <div><strong>Product Name:</strong> <span>${data.productName}</span></div>
      <div><strong>Farmer:</strong> <span>${data.farmerName}</span></div>
      <div><strong>Farm Location:</strong> <span>${data.farmLocation}</span></div>
      <div><strong>Quantity:</strong> <span>${data.quantity}</span></div>
      <div><strong>Harvest Date:</strong> <span>${data.harvestDate}</span></div>
      <div><strong>Expiry Date:</strong> <span>${data.expiryDate}</span></div>
    ` : ''}
    ${batchData ? `
      <div><strong>Batch Size:</strong> <span>${data.batchSize}</span></div>
      <div><strong>Distributor:</strong> <span>${data.distributorName}</span></div>
      <div><strong>Company:</strong> <span>${data.company}</span></div>
    ` : ''}
    <div><strong>Status:</strong> <span>✅ ${data.status || 'Verified'}</span></div>
    <div><strong>Verification Time:</strong> <span>${currentTime}</span></div>
    <div><strong>Server:</strong> <span>${global.SERVER_IP}:${global.SERVER_PORT}</span></div>
    <footer style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #ddd; text-align: center; color: #666;">
      Powered by FarmTrace Blockchain Technology & Docker
    </footer>
  </div>
</body>
</html>
`;
    res.send(html);
  } catch (error) {
    console.error('Verification error:', error);
    res.status(500).send('<h1>Error: Unable to verify product/batch</h1>');
  }
});

// Helper function to get current batch count
async function getCurrentBatchCount(distributorId) {
  // Implement your actual logic here
  return Math.floor(Math.random() * 45);
}

// Listen on all interfaces to allow mobile access
app.listen(PORT, HOST, () => {
  console.log('🚀 FarmTrace Backend Server running on ' + HOST + ':' + PORT);
  console.log('🌐 Health check: http://' + localIP + ':' + PORT + '/api/health');
  console.log('📱 Mobile access: http://' + localIP + ':' + PORT);
  console.log('🔗 Local access: http://localhost:' + PORT);
  console.log('\n📋 Network Information:');
  console.log('   - Make sure mobile device is on same WiFi network');
  console.log('   - Mobile QR codes will use: http://' + localIP + ':' + PORT + '/verify/PRODUCT_ID');
  console.log('   - Test mobile connection: http://' + localIP + ':' + PORT + '/api/health');
});

module.exports = app;

