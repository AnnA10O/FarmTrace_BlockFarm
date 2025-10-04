import { useState, useRef } from 'react'
import { generateQRCode, API_BASE_URL } from '../utils/api'

function QRdashboard() {
  const [qrData, setQrData] = useState('example')
  const [isScanning, setIsScanning] = useState(false)
  const [scanResult, setScanResult] = useState(null)
  const videoRef = useRef(null)
  const [productId, setProductId] = useState('PRODUCT_12345')
  const [backendQR, setBackendQR] = useState(null)
  const [backendStatus, setBackendStatus] = useState('idle')

  const handleScan = () => {
    setIsScanning(true)
    // Simulate scanning process
    setTimeout(() => {
      setIsScanning(false)
      setScanResult({
        productName: 'Organic Tomatoes',
        farmer: 'Green Valley Farms',
        harvestDate: '2024-01-15',
        location: 'Pune, Maharashtra',
        distributor: 'Fresh Logistics Co.',
        retailer: 'City Mart',
        status: 'Available in Store'
      })
    }, 2000)
  }

  const generateQR = (data) => {
    return `https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=${encodeURIComponent(data)}`
  }

  const fetchBackendQR = async () => {
    if (!productId) return
    setBackendStatus('loading')
    const res = await generateQRCode(productId)
    if (res.success && res.data && res.data.data && res.data.data.qrCode) {
      setBackendQR(res.data.data.qrCode)
      setBackendStatus('success')
    } else {
      setBackendStatus('error')
    }
  }

  const printImage = (src) => {
    if (!src) return
    const w = window.open('', '_blank')
    if (!w) return
    w.document.write(`<html><head><title>Print QR</title></head><body style="margin:0;display:flex;align-items:center;justify-content:center;">
      <img src="${src}" style="max-width:100%;max-height:100vh;"/>
      <script>window.onload=()=>window.print();</script>
    </body></html>`)
    w.document.close()
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 pt-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            QR Code Scanner
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Scan QR codes to track your produce from farm to table with complete transparency
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* QR Code Generator */}
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
              <svg className="w-6 h-6 mr-3 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm12 0h2a1 1 0 001-1V5a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1zM5 20h2a1 1 0 001-1v-2a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1z" />
              </svg>
              Generate QR Code
            </h2>
            
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Product Information
              </label>
              <textarea
                value={qrData}
                onChange={(e) => setQrData(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                rows={3}
                placeholder="Enter product details..."
              />
            </div>

            <div className="text-center">
              <div className="bg-gray-50 rounded-2xl p-6 mb-4 inline-block">
                <img 
                  src={generateQR(qrData)} 
                  alt="Generated QR Code" 
                  className="qr-code mx-auto"
                />
              </div>
              <p className="text-sm text-gray-600">
                Scan this QR code to view product information
              </p>
            </div>
          </div>

          {/* QR Code Scanner */}
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
              <svg className="w-6 h-6 mr-3 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
              </svg>
              Scan QR Code
            </h2>

            <div className="text-center">
              <div className="bg-gray-100 rounded-2xl p-8 mb-6 min-h-64 flex items-center justify-center">
                {isScanning ? (
                  <div className="text-center">
                    <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-green-600 mx-auto mb-4"></div>
                    <p className="text-gray-600">Scanning QR Code...</p>
                  </div>
                ) : (
                  <div className="text-center">
                    <svg className="w-24 h-24 text-gray-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm12 0h2a1 1 0 001-1V5a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1zM5 20h2a1 1 0 001-1v-2a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1z" />
                    </svg>
                    <p className="text-gray-600 mb-4">Camera will activate when you click scan</p>
                  </div>
                )}
              </div>

              <button
                onClick={handleScan}
                disabled={isScanning}
                className="w-full bg-green-600 text-white py-3 px-6 rounded-lg font-medium hover:bg-green-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-sm hover:shadow-md"
              >
                {isScanning ? 'Scanning...' : 'Start Scanning'}
              </button>
            </div>
          </div>
        </div>

        {/* Backend QR Generator */}
        <div className="mt-8 bg-white rounded-2xl shadow-xl p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Generate Blockchain QR</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Product ID</label>
              <input
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="e.g. PRODUCT_..."
                value={productId}
                onChange={(e) => setProductId(e.target.value)}
              />
              <button
                onClick={fetchBackendQR}
                className="mt-4 bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors"
              >
                Generate QR from Backend
              </button>
              <p className="text-sm text-gray-500 mt-2">Backend: {API_BASE_URL}</p>
            </div>
            <div className="text-center">
              <div className="bg-gray-50 rounded-2xl p-6 inline-block min-h-64 min-w-64">
                {backendStatus === 'idle' && <p className="text-gray-500">Enter a product ID and click generate</p>}
                {backendStatus === 'loading' && <p className="text-gray-600">Generating QR...</p>}
                {backendStatus === 'error' && <p className="text-red-600">Failed to generate QR. Check backend.</p>}
                {backendStatus === 'success' && backendQR && (
                  <>
                    <img src={backendQR} alt="Blockchain QR" className="qr-code mx-auto" />
                    <div className="mt-4 flex gap-3 justify-center">
                      <button onClick={() => printImage(backendQR)} className="bg-gray-800 text-white py-2 px-4 rounded-lg hover:bg-black transition-colors">Print</button>
                      <a href={backendQR} download={`qr_${productId}.png`} className="bg-green-600 text-white py-2 px-4 rounded-lg hover:bg-green-700 transition-colors">Download</a>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Scan Results */}
        {scanResult && (
          <div className="mt-8 bg-white rounded-2xl shadow-xl p-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
              <svg className="w-6 h-6 mr-3 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Product Information
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="bg-green-50 rounded-xl p-4">
                <h4 className="font-semibold text-green-800 mb-2">Product Name</h4>
                <p className="text-green-700">{scanResult.productName}</p>
              </div>
              
              <div className="bg-blue-50 rounded-xl p-4">
                <h4 className="font-semibold text-blue-800 mb-2">Farmer</h4>
                <p className="text-blue-700">{scanResult.farmer}</p>
              </div>
              
              <div className="bg-purple-50 rounded-xl p-4">
                <h4 className="font-semibold text-purple-800 mb-2">Harvest Date</h4>
                <p className="text-purple-700">{scanResult.harvestDate}</p>
              </div>
              
              <div className="bg-orange-50 rounded-xl p-4">
                <h4 className="font-semibold text-orange-800 mb-2">Location</h4>
                <p className="text-orange-700">{scanResult.location}</p>
              </div>
              
              <div className="bg-indigo-50 rounded-xl p-4">
                <h4 className="font-semibold text-indigo-800 mb-2">Distributor</h4>
                <p className="text-indigo-700">{scanResult.distributor}</p>
              </div>
              
              <div className="bg-pink-50 rounded-xl p-4">
                <h4 className="font-semibold text-pink-800 mb-2">Status</h4>
                <p className="text-pink-700">{scanResult.status}</p>
              </div>
            </div>

            <div className="mt-6 p-4 bg-gradient-to-r from-green-100 to-blue-100 rounded-xl">
              <div className="flex items-center">
                <svg className="w-6 h-6 text-green-600 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <p className="text-gray-800 font-medium">
                  This product has been verified through our blockchain network and is authentic.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Features */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-2xl p-6 shadow-lg text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Blockchain Verified</h3>
            <p className="text-gray-600 text-sm">All product information is cryptographically secured and tamper-proof</p>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-lg text-center">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Real-time Updates</h3>
            <p className="text-gray-600 text-sm">Get instant updates on product location and status changes</p>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-lg text-center">
            <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Complete Traceability</h3>
            <p className="text-gray-600 text-sm">Track your food from farm to table with complete transparency</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default QRdashboard