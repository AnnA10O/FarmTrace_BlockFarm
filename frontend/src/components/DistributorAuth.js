import { useState } from 'react';
import { apiCall } from '../utils/api';
export default function DistributorAuth() {
const [isLogin, setIsLogin] = useState(true);
const [formData, setFormData] = useState({
name: '',
email: '',
password: '',
company: '',
location: '',
licenseNumber: ''
});
const [batchData, setBatchData] = useState({
productId: '',
batchSize: '',
distributorName: '',
company: ''
});
const [distributorId, setDistributorId] = useState('');
const [maxLimit, setMaxLimit] = useState(0);
const [currentBatches, setCurrentBatches] = useState(0);
const [qrCode, setQrCode] = useState('');
const [error, setError] = useState('');
const [step, setStep] = useState(1); // 1: Auth, 2: Batch Creation, 3: QR Display
const handleAuthSubmit = async (e) =&gt; {
e.preventDefault();
setError('');
try {
const endpoint = isLogin ? '/api/distributor/login' : '/api/distributor/register';
const result = await apiCall(endpoint, {
method: 'POST',
body: JSON.stringify(formData)
});
if (result.success) {
setDistributorId(result.data.distributorId || result.data.distributor?.id);
setMaxLimit(result.data.maxBatchLimit || result.data.distributor?.maxBatchLimit || 5
setCurrentBatches(result.data.currentBatches || result.data.distributor?.currentBatc
setStep(2);
alert(`Distributor ${isLogin ? 'login' : 'registration'} successful!`);
} else {
setError(result.error);
}
} catch (error) {
setError(`Authentication failed: ${error.message}`);
}
};
const handleBatchSubmit = async (e) =&gt; {
e.preventDefault();
//Step 3: Create Distributor Component with Batch Limits
setError('');
if (currentBatches &gt;= maxLimit) {
setError(`Maximum batch limit of ${maxLimit} reached! Cannot create more batches.`);
return;
}
try {
const result = await apiCall('/api/distributor/batch/create', {
method: 'POST',
body: JSON.stringify({
...batchData,
distributorId,
distributorName: formData.name,
company: formData.company
})
});
if (result.success) {
setQrCode(result.data.qrCodeData);
setCurrentBatches(result.data.currentBatches);
setStep(3);
alert('Batch created successfully with QR code!');
} else {
setError(result.error);
}
} catch (error) {
setError(`Batch creation failed: ${error.message}`);
}
};
const handleInputChange = (e, isBatch = false) =&gt; {
const { name, value } = e.target;
if (isBatch) {
setBatchData(prev =&gt; ({ ...prev, [name]: value }));
} else {
setFormData(prev =&gt; ({ ...prev, [name]: value }));
}
};
if (step === 3) {
return (
<div>
<h2> Batch QR Code Generated</h2>
<div>
<h3>✅ Batch QR Code Ready!</h3>
<p><strong>Batch ID:</strong> {batchData.productId}</p>
<p><strong>Batch Size:</strong> {batchData.batchSize}</p>
<p><strong>Distributor:</strong> {formData.name}</p>
<p><strong>Company:</strong> {formData.company}</p>
<p><strong>QR URL:</strong> <a href="{qrCode}">{qrCode}</a></p>
<div>
<p><strong>Batch Limits:</strong> {currentBatches} / {maxLimit}</p>
{maxLimit - currentBatches &lt;= 5 &amp;&amp; (
<p>
⚠️ Warning: Only {maxLimit - currentBatches} batches remaining!
</p>
)}
</div>
<div>
<p><strong> Blockchain Verified</strong></p>
<p><strong> Docker Containerized</strong></p>
</div>
&lt;button
onClick={() =&gt; window.open(qrCode, '_blank')}
style={{
backgroundColor: '#007bff',
color: 'white',
padding: '10px 20px',
border: 'none',
borderRadius: '5px',
fontSize: '16px',
cursor: 'pointer',
margin: '10px'
}}
&gt;
Test QR Code
&lt;/button&gt;
&lt;button
onClick={() =&gt; {
setStep(2);
setBatchData({
productId: '',
batchSize: '',
distributorName: '',
company: ''
});
setQrCode('');
setError('');
}}
style={{
backgroundColor: currentBatches &gt;= maxLimit ? '#dc3545' : '#28a745',
color: 'white',
padding: '10px 20px',
border: 'none',
borderRadius: '5px',
fontSize: '16px',
cursor: currentBatches &gt;= maxLimit ? 'not-allowed' : 'pointer',
margin: '10px'
}}
disabled={currentBatches &gt;= maxLimit}
&gt;
{currentBatches &gt;= maxLimit ? '❌ Max Limit Reached' : ' Create Another Batch
&lt;/button&gt;
</div>
</div>
);
}
if (step === 2) {
return (
<div>
<h2> Create Distribution Batch</h2>
<div>= maxLimit ? '#ffebee' : '#e8f5e8',
borderRadius: '5px',
marginBottom: '20px',
border: currentBatches &gt;= maxLimit ? '2px solid #f44336' : '2px solid #4caf50'
}}&gt;
<h4>Batch Limits Status:</h4>
<p><strong>Current Batches:</strong> {currentBatches}</p>
<p><strong>Maximum Allowed:</strong> {maxLimit}</p>
<p><strong>Remaining:</strong> {maxLimit - currentBatches}</p>
{currentBatches &gt;= maxLimit &amp;&amp; (
<div>
❌ MAXIMUM BATCH LIMIT REACHED!
<br>
Cannot create more batches.
</div>
)}
</div>
{error &amp;&amp; (
<div>
<strong>Error:</strong> {error}
</div>
)}
&lt;form onSubmit={handleBatchSubmit}&gt;
<div>
&lt;label&gt;Product ID (from Farmer's QR):&lt;/label&gt;
&lt;input
type="text"
name="productId"
value={batchData.productId}
onChange={(e) =&gt; handleInputChange(e, true)}
required
placeholder="Enter Product ID from farmer"
style={{ width: '100%', padding: '8px', marginTop: '5px' }}
disabled={currentBatches &gt;= maxLimit}
/&gt;
&lt;small style={{ color: '#666' }}&gt;
Note: Use the same ID from farmer's product for traceability
&lt;/small&gt;
</div>
<div>
&lt;label&gt;Batch Size:&lt;/label&gt;
&lt;input
type="number"
name="batchSize"
value={batchData.batchSize}
onChange={(e) =&gt; handleInputChange(e, true)}
required
style={{ width: '100%', padding: '8px', marginTop: '5px' }}
disabled={currentBatches &gt;= maxLimit}
/&gt;
</div>
&lt;button
type="submit"
style={{
backgroundColor: currentBatches &gt;= maxLimit ? '#dc3545' : '#007bff',
color: 'white',
padding: '12px 24px',
border: 'none',
borderRadius: '5px',
fontSize: '16px',
cursor: currentBatches &gt;= maxLimit ? 'not-allowed' : 'pointer',
width: '100%'
}}
disabled={currentBatches &gt;= maxLimit}
&gt;
{currentBatches &gt;= maxLimit ? '❌ Cannot Create - Limit Reached' : ' Create B
&lt;/button&gt;
&lt;/form&gt;
</div>
);
}
return (
<div>
<div>
&lt;button
onClick={() =&gt; setIsLogin(true)}
style={{
backgroundColor: isLogin ? '#007bff' : '#6c757d',
color: 'white',
padding: '10px 20px',
border: 'none',
borderRadius: '5px',
margin: '0 10px',
cursor: 'pointer'
}}
&gt;
Login
&lt;/button&gt;
&lt;button
onClick={() =&gt; setIsLogin(false)}
style={{
backgroundColor: !isLogin ? '#007bff' : '#6c757d',
color: 'white',
padding: '10px 20px',
border: 'none',
borderRadius: '5px',
margin: '0 10px',
cursor: 'pointer'
}}
&gt;
Sign Up
&lt;/button&gt;
</div>
<h2> Distributor {isLogin ? 'Login' : 'Registration'}</h2>
{error &amp;&amp; (
<div>
{error}
</div>
)}
&lt;form onSubmit={handleAuthSubmit}&gt;
{!isLogin &amp;&amp; (
<div>
&lt;label&gt;Full Name:&lt;/label&gt;
&lt;input
type="text"
name="name"
value={formData.name}
onChange={handleInputChange}
required
style={{ width: '100%', padding: '8px', marginTop: '5px' }}
/&gt;
</div>
)}
<div>
&lt;label&gt;Email:&lt;/label&gt;
&lt;input
type="email"
name="email"
value={formData.email}
onChange={handleInputChange}
required
style={{ width: '100%', padding: '8px', marginTop: '5px' }}
/&gt;
</div>
<div>
&lt;label&gt;Password:&lt;/label&gt;
&lt;input
type="password"
name="password"
value={formData.password}
onChange={handleInputChange}
required
style={{ width: '100%', padding: '8px', marginTop: '5px' }}
/&gt;
</div>
{!isLogin &amp;&amp; (
&lt;&gt;
<div>
&lt;label&gt;Company Name:&lt;/label&gt;
&lt;input
type="text"
name="company"
value={formData.company}
onChange={handleInputChange}
required
style={{ width: '100%', padding: '8px', marginTop: '5px' }}
/&gt;
</div>
<div>
&lt;label&gt;Location:&lt;/label&gt;
&lt;input
type="text"
name="location"
value={formData.location}
onChange={handleInputChange}
required
style={{ width: '100%', padding: '8px', marginTop: '5px' }}
/&gt;
</div>
<div>
&lt;label&gt;License Number:&lt;/label&gt;
&lt;input
type="text"
name="licenseNumber"
value={formData.licenseNumber}
onChange={handleInputChange}
required
style={{ width: '100%', padding: '8px', marginTop: '5px' }}
/&gt;
</div>
)}
&lt;button
type="submit"
style={{
backgroundColor: '#007bff',
color: 'white',
padding: '12px 24px',
border: 'none',
borderRadius: '5px',
fontSize: '16px',
cursor: 'pointer',
width: '100%'
}}
&gt;
{isLogin ? ' Login' : ' Register'}
&lt;/button&gt;
&lt;/form&gt;
</div>
);
}
