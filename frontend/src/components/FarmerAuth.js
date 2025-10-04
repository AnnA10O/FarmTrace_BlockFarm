import { useState } from 'react';
import { apiCall } from '../utils/api';
export default function FarmerAuth() {
const [isLogin, setIsLogin] = useState(true);
const [formData, setFormData] = useState({
name: '',
email: '',
password: '',
farmLocation: '',
crops: '',
contactNumber: ''
});
const [productData, setProductData] = useState({
productName: '',
quantity: '',
harvestDate: '',
expiryDate: '',
description: ''
});
const [farmerId, setFarmerId] = useState('');
const [qrCode, setQrCode] = useState('');
const [step, setStep] = useState(1); // 1: Auth, 2: Product Entry, 3: QR Display
const handleAuthSubmit = async (e) =&gt; {
e.preventDefault();
try {
const endpoint = isLogin ? '/api/farmer/login' : '/api/farmer/register';
const result = await apiCall(endpoint, {
method: 'POST',
body: JSON.stringify(formData)
});
if (result.success) {
setFarmerId(result.data.farmerId || result.data.farmer?.id);
setStep(2);
Phase 2: Frontend Component Updates
Step 2: Create Enhanced Farmer Login Component
alert(`Farmer ${isLogin ? 'login' : 'registration'} successful!`);
} else {
alert(`Error: ${result.error}`);
}
} catch (error) {
alert(`Authentication failed: ${error.message}`);
}
};
const handleProductSubmit = async (e) =&gt; {
e.preventDefault();
try {
const result = await apiCall('/api/farmer/product/create', {
method: 'POST',
body: JSON.stringify({
...productData,
farmerId,
farmerName: formData.name,
farmLocation: formData.farmLocation
})
});
if (result.success) {
setQrCode(result.data.qrCodeData);
setStep(3);
alert('Product created successfully with QR code!');
} else {
alert(`Error creating product: ${result.error}`);
}
} catch (error) {
alert(`Product creation failed: ${error.message}`);
}
};
const handleInputChange = (e, isProduct = false) =&gt; {
const { name, value } = e.target;
if (isProduct) {
setProductData(prev =&gt; ({ ...prev, [name]: value }));
} else {
setFormData(prev =&gt; ({ ...prev, [name]: value }));
}
};
if (step === 3) {
return (
<div>
<h2> Product QR Code Generated</h2>
<div>
<h3>✅ QR Code Ready!</h3>
<p><strong>Product:</strong> {productData.productName}</p>
<p><strong>Farmer:</strong> {formData.name}</p>
<p><strong>QR URL:</strong> <a href="{qrCode}">{qrCode}</a></p>
<div>
<p><strong> Blockchain Verified</strong></p>
<p><strong> Docker Containerized</strong></p>
</div>
&lt;button
onClick={() =&gt; window.open(qrCode, '_blank')}
style={{
backgroundColor: '#28a745',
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
setStep(1);
setFormData({
name: '',
email: '',
password: '',
farmLocation: '',
crops: '',
contactNumber: ''
});
setProductData({
productName: '',
quantity: '',
harvestDate: '',
expiryDate: '',
description: ''
});
setQrCode('');
setFarmerId('');
}}
style={{
backgroundColor: '#6c757d',
color: 'white',
padding: '10px 20px',
border: 'none',
borderRadius: '5px',
fontSize: '16px',
cursor: 'pointer',
margin: '10px'
}}
&gt;
Create Another Product
&lt;/button&gt;
</div>
</div>
);
}
if (step === 2) {
return (
<div>
<h2> Enter Product Details</h2>
&lt;form onSubmit={handleProductSubmit}&gt;
<div>
&lt;label&gt;Product Name:&lt;/label&gt;
&lt;input
type="text"
name="productName"
value={productData.productName}
onChange={(e) =&gt; handleInputChange(e, true)}
required
style={{ width: '100%', padding: '8px', marginTop: '5px' }}
/&gt;
</div>
<div>
&lt;label&gt;Quantity:&lt;/label&gt;
&lt;input
type="text"
name="quantity"
value={productData.quantity}
onChange={(e) =&gt; handleInputChange(e, true)}
required
style={{ width: '100%', padding: '8px', marginTop: '5px' }}
/&gt;
</div>
<div>
&lt;label&gt;Harvest Date:&lt;/label&gt;
&lt;input
type="date"
name="harvestDate"
value={productData.harvestDate}
onChange={(e) =&gt; handleInputChange(e, true)}
required
style={{ width: '100%', padding: '8px', marginTop: '5px' }}
/&gt;
</div>
<div>
&lt;label&gt;Expiry Date:&lt;/label&gt;
&lt;input
type="date"
name="expiryDate"
value={productData.expiryDate}
onChange={(e) =&gt; handleInputChange(e, true)}
required
style={{ width: '100%', padding: '8px', marginTop: '5px' }}
/&gt;
</div>
<div>
&lt;label&gt;Description:&lt;/label&gt;
&lt;textarea
name="description"
value={productData.description}
onChange={(e) =&gt; handleInputChange(e, true)}
style={{ width: '100%', padding: '8px', marginTop: '5px', minHeight: '100px' }
/&gt;
</div>
&lt;button
type="submit"
style={{
backgroundColor: '#28a745',
color: 'white',
padding: '12px 24px',
border: 'none',
borderRadius: '5px',
fontSize: '16px',
cursor: 'pointer',
width: '100%'
}}
&gt;
Generate QR Code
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
<h2> Farmer {isLogin ? 'Login' : 'Registration'}</h2>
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
&lt;label&gt;Farm Location:&lt;/label&gt;
&lt;input
type="text"
name="farmLocation"
value={formData.farmLocation}
onChange={handleInputChange}
required
style={{ width: '100%', padding: '8px', marginTop: '5px' }}
/&gt;
</div>
<div>
&lt;label&gt;Crops Grown:&lt;/label&gt;
&lt;input
type="text"
name="crops"
value={formData.crops}
onChange={handleInputChange}
required
style={{ width: '100%', padding: '8px', marginTop: '5px' }}
/&gt;
</div>
<div>
&lt;label&gt;Contact Number:&lt;/label&gt;
&lt;input
type="tel"
name="contactNumber"
value={formData.contactNumber}
onChange={handleInputChange}
required
style={{ width: '100%', padding: '8px', marginTop: '5px' }}
/&gt;
</div>
)}
&lt;button
type="submit"
style={{
backgroundColor: '#28a745',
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
